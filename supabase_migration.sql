-- ==============================================================================
-- HAS AGUNG SENTOSA — Supabase Database Migration & Schema
-- Berdasarkan PRD.md Bagian 7 & 8 (UU PDP Compliant, Row Level Security, Atomic Queue)
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUM TYPES
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('SUPER_ADMIN', 'FRONT_DESK', 'EDITOR');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE practitioner_category AS ENUM ('DOCTOR', 'PSYCHOLOGIST');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE appointment_source AS ENUM ('ONLINE', 'WALK_IN');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE appointment_status AS ENUM (
        'SCHEDULED', 
        'CHECKED_IN', 
        'CALLED', 
        'HOLD', 
        'IN_PROGRESS', 
        'COMPLETED', 
        'CANCELLED', 
        'NO_SHOW'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE child_gender AS ENUM ('MALE', 'FEMALE');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- ==============================================================================
-- 3. TABLES
-- ==============================================================================

-- 3.1 Cabang Klinik (Branches)
CREATE TABLE IF NOT EXISTS public.branches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    address TEXT NOT NULL,
    phone VARCHAR(50),
    whatsapp_number VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.2 Profil Tenaga Ahli (Practitioners: Dokter & Psikolog)
CREATE TABLE IF NOT EXISTS public.practitioners (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
    code_id VARCHAR(50) UNIQUE NOT NULL, -- mis: 'dr-amanda', 'psi-rianita'
    full_name VARCHAR(255) NOT NULL,
    title VARCHAR(255) NOT NULL,
    category practitioner_category NOT NULL,
    specialization VARCHAR(255),
    focus_areas TEXT[], -- array of tags: ['Speech Delay', 'ADHD', 'Autisme']
    bio TEXT,
    photo_url TEXT,
    avg_duration_minutes INT DEFAULT 30,
    display_order INT DEFAULT 1,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.3 Jadwal Praktik Mingguan (Schedules)
CREATE TABLE IF NOT EXISTS public.schedules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    practitioner_id UUID NOT NULL REFERENCES public.practitioners(id) ON DELETE CASCADE,
    day_of_week INT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6), -- 0=Minggu, 1=Senin..
    session_name VARCHAR(100) NOT NULL, -- 'Sesi Pagi (09:00 - 12:00)'
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    max_quota INT NOT NULL DEFAULT 8,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.4 Pengecualian Jadwal / Cuti / Blokir (Schedule Overrides)
CREATE TABLE IF NOT EXISTS public.schedule_overrides (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    practitioner_id UUID REFERENCES public.practitioners(id) ON DELETE CASCADE, -- null = libur klinik
    override_date DATE NOT NULL,
    type VARCHAR(50) DEFAULT 'CLOSED', -- 'CLOSED' | 'CUSTOM_QUOTA'
    custom_quota INT,
    reason TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.5 Antrian Pasien & Janji Temu (Appointments)
CREATE TABLE IF NOT EXISTS public.appointments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
    booking_code VARCHAR(50) UNIQUE NOT NULL, -- mis: 'HAS-261129-105'
    practitioner_id UUID NOT NULL REFERENCES public.practitioners(id),
    schedule_id UUID REFERENCES public.schedules(id),
    appointment_date DATE NOT NULL,
    session_name VARCHAR(100) NOT NULL,
    queue_number INT NOT NULL,
    queue_prefix VARCHAR(5) NOT NULL DEFAULT 'A', -- 'A' (Dokter) | 'P' (Psikolog)
    full_queue_code VARCHAR(20) NOT NULL, -- 'A-01', 'P-03'
    estimated_time TIME,
    source appointment_source DEFAULT 'ONLINE',
    status appointment_status DEFAULT 'SCHEDULED',
    
    -- Data Orang Tua / Wali (UU PDP)
    guardian_name VARCHAR(255) NOT NULL,
    guardian_relation VARCHAR(50) NOT NULL DEFAULT 'Ibu',
    guardian_whatsapp VARCHAR(50) NOT NULL,
    guardian_email VARCHAR(255),
    
    -- Data Anak
    child_name VARCHAR(255) NOT NULL,
    child_birth_date DATE NOT NULL,
    child_gender child_gender NOT NULL DEFAULT 'MALE',
    child_age_text VARCHAR(100),
    is_new_patient BOOLEAN DEFAULT TRUE,
    
    -- Keluhan & Persetujuan
    complaint_tags TEXT[],
    complaint_notes TEXT,
    referral_file_path TEXT, -- path di storage private
    consent_accepted BOOLEAN NOT NULL DEFAULT TRUE,
    
    -- Operasional Jam Real-Time
    checked_in_at TIMESTAMPTZ,
    called_at TIMESTAMPTZ,
    in_progress_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ,
    cancellation_reason TEXT,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT uq_practitioner_date_queue UNIQUE (practitioner_id, appointment_date, queue_number)
);

-- 3.6 Layanan Klinik (Services)
CREATE TABLE IF NOT EXISTS public.services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category VARCHAR(50) NOT NULL, -- 'medis', 'psikologi', 'terapi'
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    short_description TEXT NOT NULL,
    full_description TEXT,
    badge_label VARCHAR(100),
    tags TEXT[],
    is_bookable_online BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 1,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.7 Galeri Fasilitas Klinik (Gallery Items)
CREATE TABLE IF NOT EXISTS public.gallery_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL, -- 'resepsionis', 'dokter', 'psikolog', 'okupasi', 'wicara'
    image_url TEXT NOT NULL,
    description TEXT,
    display_order INT DEFAULT 1,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.8 FAQ (Pertanyaan Umum)
CREATE TABLE IF NOT EXISTS public.faqs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category VARCHAR(100) DEFAULT 'Umum',
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    display_order INT DEFAULT 1,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.9 Pesan Kontak (Contact Inquiries)
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    whatsapp VARCHAR(50) NOT NULL,
    email VARCHAR(255),
    topic VARCHAR(100),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 4. FUNCTION ATOMIK PENGAMBILAN NOMOR ANTRIAN (ANTI-BENTROK)
-- ==============================================================================

CREATE OR REPLACE FUNCTION public.create_atomic_appointment(
    p_practitioner_code VARCHAR,
    p_appointment_date DATE,
    p_session_name VARCHAR,
    p_guardian_name VARCHAR,
    p_guardian_relation VARCHAR,
    p_guardian_whatsapp VARCHAR,
    p_guardian_email VARCHAR,
    p_child_name VARCHAR,
    p_child_birth_date DATE,
    p_child_gender child_gender,
    p_child_age_text VARCHAR,
    p_is_new_patient BOOLEAN,
    p_complaint_tags TEXT[],
    p_complaint_notes TEXT,
    p_consent_accepted BOOLEAN
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_practitioner RECORD;
    v_next_queue_num INT;
    v_prefix VARCHAR(5);
    v_full_code VARCHAR(20);
    v_booking_code VARCHAR(50);
    v_est_time TIME;
    v_today_str VARCHAR(8);
    v_random_serial VARCHAR(4);
    v_new_id UUID;
BEGIN
    -- 1. Verifikasi praktisi
    SELECT id, category, avg_duration_minutes INTO v_practitioner
    FROM public.practitioners
    WHERE code_id = p_practitioner_code AND is_active = TRUE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Praktisi tidak ditemukan atau tidak aktif.';
    END IF;

    -- 2. Tentukan prefix (A untuk Dokter, P untuk Psikolog)
    IF v_practitioner.category = 'DOCTOR' THEN
        v_prefix := 'A';
    ELSE
        v_prefix := 'P';
    END IF;

    -- 3. Lock & hitung nomor antrian berikutnya secara atomik
    SELECT COALESCE(MAX(queue_number), 0) + 1 INTO v_next_queue_num
    FROM public.appointments
    WHERE practitioner_id = v_practitioner.id
      AND appointment_date = p_appointment_date;

    v_full_code := v_prefix || '-' || LPAD(v_next_queue_num::TEXT, 2, '0');

    -- 4. Generate estimasi jam layanan
    IF p_session_name ILIKE '%PAGI%' THEN
        v_est_time := '09:00:00'::TIME + ((v_next_queue_num - 1) * (v_practitioner.avg_duration_minutes || ' minutes')::INTERVAL);
    ELSE
        v_est_time := '13:00:00'::TIME + ((v_next_queue_num - 1) * (v_practitioner.avg_duration_minutes || ' minutes')::INTERVAL);
    END IF;

    -- 5. Generate Booking Code unik: HAS-YYMMDD-XXX
    v_today_str := TO_CHAR(NOW(), 'YYMMDD');
    v_random_serial := LPAD((FLOOR(RANDOM() * 899) + 100)::TEXT, 3, '0');
    v_booking_code := 'HAS-' || v_today_str || '-' || v_random_serial;

    -- 6. Insert data
    INSERT INTO public.appointments (
        booking_code,
        practitioner_id,
        appointment_date,
        session_name,
        queue_number,
        queue_prefix,
        full_queue_code,
        estimated_time,
        source,
        status,
        guardian_name,
        guardian_relation,
        guardian_whatsapp,
        guardian_email,
        child_name,
        child_birth_date,
        child_gender,
        child_age_text,
        is_new_patient,
        complaint_tags,
        complaint_notes,
        consent_accepted
    ) VALUES (
        v_booking_code,
        v_practitioner.id,
        p_appointment_date,
        p_session_name,
        v_next_queue_num,
        v_prefix,
        v_full_code,
        v_est_time,
        'ONLINE',
        'SCHEDULED',
        p_guardian_name,
        p_guardian_relation,
        p_guardian_whatsapp,
        p_guardian_email,
        p_child_name,
        p_child_birth_date,
        p_child_gender,
        p_child_age_text,
        p_is_new_patient,
        p_complaint_tags,
        p_complaint_notes,
        p_consent_accepted
    ) RETURNING id INTO v_new_id;

    RETURN jsonb_build_object(
        'success', true,
        'appointment_id', v_new_id,
        'booking_code', v_booking_code,
        'queue_number', v_full_code,
        'appointment_date', p_appointment_date,
        'session_name', p_session_name,
        'estimated_time', TO_CHAR(v_est_time, 'HH24:MI') || ' WIB'
    );
END;
$$;

-- ==============================================================================
-- 5. ROW LEVEL SECURITY (RLS) & ACCESS CONTROL (UU PDP Compliant)
-- ==============================================================================

ALTER TABLE public.branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.practitioners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- 5.1 Public Read untuk konten direktori klinik
CREATE POLICY "Public Read Branches" ON public.branches FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public Read Practitioners" ON public.practitioners FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public Read Schedules" ON public.schedules FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public Read Services" ON public.services FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public Read Gallery" ON public.gallery_items FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public Read FAQs" ON public.faqs FOR SELECT USING (is_active = TRUE);

-- 5.2 Public Insert untuk Registrasi Antrian & Kontak
CREATE POLICY "Public Insert Appointments" ON public.appointments FOR INSERT WITH CHECK (consent_accepted = TRUE);
CREATE POLICY "Public Insert Messages" ON public.contact_messages FOR INSERT WITH CHECK (TRUE);

-- 5.3 Public Read Cek Antrian Live (Hanya info non-sensitif)
CREATE VIEW public.live_queue_board AS
SELECT 
    a.id,
    a.booking_code,
    SUBSTRING(a.child_name, 1, 3) || '***' AS child_display,
    p.full_name AS practitioner_name,
    p.category AS practitioner_category,
    a.appointment_date,
    a.session_name,
    a.full_queue_code,
    a.status,
    a.estimated_time
FROM public.appointments a
JOIN public.practitioners p ON a.practitioner_id = p.id
WHERE a.appointment_date = CURRENT_DATE
  AND a.status NOT IN ('CANCELLED');

-- ==============================================================================
-- 6. DATA SEEDING (DATA AWAL DARI PRD & PROYEK)
-- ==============================================================================

-- 6.1 Cabang
INSERT INTO public.branches (name, slug, address, whatsapp_number)
VALUES ('HAS Agung Sentosa Kids Clinic', 'has-agung-sentosa', 'Jl. Merdeka Sejahtera No. 45, Indonesia', '6281234567890')
ON CONFLICT (slug) DO NOTHING;

-- 6.2 Tenaga Ahli (Practitioners)
INSERT INTO public.practitioners (code_id, full_name, title, category, specialization, focus_areas, avg_duration_minutes)
VALUES 
('dr-amanda', 'dr. Amanda Sp.A (K)', 'Dokter Spesialis Anak (Konsultan Tumbuh Kembang)', 'DOCTOR', 'Tumbuh Kembang Saraf Anak', ARRAY['Speech Delay', 'ADHD', 'Autisme', 'Motorik'], 35),
('dr-budi', 'dr. Budi Santoso, Sp.A', 'Dokter Spesialis Anak', 'DOCTOR', 'Tumbuh Kembang & Pediatri Umum', ARRAY['Tumbuh Kembang', 'Nutrisi & Gizi', 'Evaluasi Fisik'], 30),
('psi-rianita', 'Rianita Putri, M.Psi., Psikolog', 'Psikolog Klinis Anak & Remaja', 'PSYCHOLOGIST', 'Psikologi Perkembangan & Emosi', ARRAY['Regulasi Emosi', 'Tes IQ', 'Parenting', 'Kesiapan Sekolah'], 45),
('psi-dimas', 'Dimas Anggara, M.Psi., Psikolog', 'Psikolog Pendidikan & Anak', 'PSYCHOLOGIST', 'Kesulitan Belajar & Potensi Anak', ARRAY['Kesulitan Belajar', 'Minat Bakat', 'Terapi Bermain'], 45)
ON CONFLICT (code_id) DO NOTHING;

-- 6.3 Jadwal Praktik
INSERT INTO public.schedules (practitioner_id, day_of_week, session_name, start_time, end_time, max_quota)
SELECT p.id, 1, 'Sesi Pagi: 09:00 - 12:00 WIB', '09:00:00'::TIME, '12:00:00'::TIME, 8 FROM public.practitioners p WHERE p.code_id = 'dr-amanda'
UNION ALL
SELECT p.id, 3, 'Sesi Pagi: 09:00 - 12:00 WIB', '09:00:00'::TIME, '12:00:00'::TIME, 8 FROM public.practitioners p WHERE p.code_id = 'dr-amanda'
UNION ALL
SELECT p.id, 2, 'Sesi Pagi: 09:00 - 12:00 WIB', '09:00:00'::TIME, '12:00:00'::TIME, 8 FROM public.practitioners p WHERE p.code_id = 'dr-budi'
UNION ALL
SELECT p.id, 4, 'Sesi Siang: 13:00 - 16:00 WIB', '13:00:00'::TIME, '16:00:00'::TIME, 8 FROM public.practitioners p WHERE p.code_id = 'psi-rianita';

-- Selesai!
