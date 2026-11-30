-- ==============================================================================
-- HAS KIDS CLINIC — SUPABASE DATABASE PERMISSIONS & SYNC HELPER
-- Jalankan skrip SQL ini di Supabase SQL Editor (Dashboard > SQL Editor > Run)
-- Skrip ini mengaktifkan izin penuh (GRANT), menambahkan kolom berkas pasien,
-- tabel pengaturan & slide, serta fungsi RPC atomik dengan SECURITY DEFINER.
-- ==============================================================================

-- 1. BERIKAN HAK AKSES SCHEMA & TABEL KE ROLE anon & authenticated
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON ROUTINES TO anon, authenticated, service_role;

-- 2. DUKUNGAN BERKAS RUJUKAN & DATA PASIEN PADA TABEL APPOINTMENTS
ALTER TABLE public.appointments ADD COLUMN IF NOT EXISTS referral_file_data JSONB;
ALTER TABLE public.appointments ADD COLUMN IF NOT EXISTS referral_file_name TEXT;

-- 3. TABEL PENGATURAN IDENTITAS & KONTAK KLINIK (CLINIC SETTINGS)
CREATE TABLE IF NOT EXISTS public.clinic_settings (
    id VARCHAR(50) PRIMARY KEY DEFAULT 'default',
    name VARCHAR(255) NOT NULL DEFAULT 'HAS Kids Clinic',
    whatsapp VARCHAR(50) NOT NULL DEFAULT '081234567890',
    phone VARCHAR(50) DEFAULT '(021) 12345678',
    address TEXT DEFAULT 'Jl. Merdeka Sejahtera No. 45, Jakarta',
    hours VARCHAR(255) DEFAULT 'Senin – Sabtu: 08:00 – 18:00 WIB',
    email VARCHAR(255) DEFAULT 'kontak@haskidsclinic.com',
    logo TEXT DEFAULT './assets/images/logo.svg',
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. TABEL FOTO SLIDE BERANDA (HERO SLIDES)
CREATE TABLE IF NOT EXISTS public.hero_slides (
    id VARCHAR(100) PRIMARY KEY,
    image TEXT NOT NULL,
    display_order INT DEFAULT 1,
    is_active BOOLEAN DEFAULT TRUE,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. TABEL METADATA GLOBAL (KEY-VALUE JSONB) SEBAGAI CADANGAN FLEKSIBEL
CREATE TABLE IF NOT EXISTS public.clinic_meta (
    key VARCHAR(100) PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. AKTIFKAN RLS & KEBIJAKAN AKSES
ALTER TABLE public.clinic_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clinic_meta ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public Full Access Settings" ON public.clinic_settings;
CREATE POLICY "Public Full Access Settings" ON public.clinic_settings FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Full Access Slides" ON public.hero_slides;
CREATE POLICY "Public Full Access Slides" ON public.hero_slides FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Full Access Meta" ON public.clinic_meta;
CREATE POLICY "Public Full Access Meta" ON public.clinic_meta FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Full Access Practitioners" ON public.practitioners;
CREATE POLICY "Public Full Access Practitioners" ON public.practitioners FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Full Access Appointments" ON public.appointments;
CREATE POLICY "Public Full Access Appointments" ON public.appointments FOR ALL USING (true) WITH CHECK (true);

-- 7. FUNGSI ATOMIK RPC BERBASIS SECURITY DEFINER (BYPASS ISU PRIVILEGE)

-- 7.1 Tes Koneksi Database
CREATE OR REPLACE FUNCTION public.test_supabase_connection()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN jsonb_build_object(
        'connected', true,
        'timestamp', NOW(),
        'database', current_database(),
        'schema_version', 'HAS-2.4'
    );
END;
$$;

-- 7.2 Simpan / Dapatkan Pengaturan Klinik
CREATE OR REPLACE FUNCTION public.save_clinic_settings(p_settings JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    INSERT INTO public.clinic_settings (
        id, name, whatsapp, phone, address, hours, email, logo, updated_at
    ) VALUES (
        'default',
        COALESCE(p_settings->>'name', 'HAS Kids Clinic'),
        COALESCE(p_settings->>'whatsapp', '081234567890'),
        COALESCE(p_settings->>'phone', '(021) 12345678'),
        COALESCE(p_settings->>'address', 'Jl. Merdeka Sejahtera No. 45, Jakarta'),
        COALESCE(p_settings->>'hours', 'Senin – Sabtu: 08:00 – 18:00 WIB'),
        COALESCE(p_settings->>'email', 'kontak@haskidsclinic.com'),
        COALESCE(p_settings->>'logo', './assets/images/logo.svg'),
        NOW()
    )
    ON CONFLICT (id) DO UPDATE SET
        name = EXCLUDED.name,
        whatsapp = EXCLUDED.whatsapp,
        phone = EXCLUDED.phone,
        address = EXCLUDED.address,
        hours = EXCLUDED.hours,
        email = EXCLUDED.email,
        logo = EXCLUDED.logo,
        updated_at = NOW();

    INSERT INTO public.clinic_meta (key, value, updated_at)
    VALUES ('clinic_settings', p_settings, NOW())
    ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW();

    RETURN jsonb_build_object('success', true, 'data', p_settings);
END;
$$;

CREATE OR REPLACE FUNCTION public.get_clinic_settings()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_rec RECORD;
BEGIN
    SELECT * INTO v_rec FROM public.clinic_settings WHERE id = 'default' LIMIT 1;
    IF FOUND THEN
        RETURN jsonb_build_object(
            'name', v_rec.name,
            'whatsapp', v_rec.whatsapp,
            'phone', v_rec.phone,
            'address', v_rec.address,
            'hours', v_rec.hours,
            'email', v_rec.email,
            'logo', v_rec.logo
        );
    ELSE
        RETURN NULL;
    END IF;
END;
$$;

-- 7.3 Simpan / Dapatkan Foto Slide Beranda
CREATE OR REPLACE FUNCTION public.save_hero_slides(p_slides JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_slide JSONB;
    v_idx INT := 1;
BEGIN
    DELETE FROM public.hero_slides;
    
    FOR v_slide IN SELECT * FROM jsonb_array_elements(p_slides)
    LOOP
        INSERT INTO public.hero_slides (id, image, display_order, is_active, updated_at)
        VALUES (
            COALESCE(v_slide->>'id', 'slide-' || v_idx),
            v_slide->>'image',
            v_idx,
            true,
            NOW()
        );
        v_idx := v_idx + 1;
    END LOOP;

    INSERT INTO public.clinic_meta (key, value, updated_at)
    VALUES ('hero_slides', p_slides, NOW())
    ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW();

    RETURN jsonb_build_object('success', true, 'count', jsonb_array_length(p_slides));
END;
$$;

CREATE OR REPLACE FUNCTION public.get_hero_slides()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_meta JSONB;
BEGIN
    SELECT value INTO v_meta FROM public.clinic_meta WHERE key = 'hero_slides';
    IF v_meta IS NOT NULL THEN
        RETURN v_meta;
    END IF;

    RETURN (
        SELECT jsonb_agg(
            jsonb_build_object('id', id, 'image', image)
            ORDER BY display_order ASC
        )
        FROM public.hero_slides
        WHERE is_active = TRUE
    );
END;
$$;

-- 7.4 Simpan / Dapatkan / Hapus Profil Dokter & Foto
CREATE OR REPLACE FUNCTION public.save_practitioner(p_data JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_code VARCHAR := p_data->>'id';
    v_cat practitioner_category := CASE WHEN p_data->>'category' = 'PSYCHOLOGIST' THEN 'PSYCHOLOGIST'::practitioner_category ELSE 'DOCTOR'::practitioner_category END;
    v_tags TEXT[];
BEGIN
    SELECT ARRAY(SELECT jsonb_array_elements_text(COALESCE(p_data->'focus', '[]'::jsonb))) INTO v_tags;

    INSERT INTO public.practitioners (
        code_id, full_name, title, category, photo_url, focus_areas, is_active, updated_at
    ) VALUES (
        v_code,
        p_data->>'name',
        p_data->>'title',
        v_cat,
        p_data->>'photo',
        v_tags,
        true,
        NOW()
    )
    ON CONFLICT (code_id) DO UPDATE SET
        full_name = EXCLUDED.full_name,
        title = EXCLUDED.title,
        category = EXCLUDED.category,
        photo_url = EXCLUDED.photo_url,
        focus_areas = EXCLUDED.focus_areas,
        is_active = true,
        updated_at = NOW();

    RETURN jsonb_build_object('success', true, 'code_id', v_code);
END;
$$;

CREATE OR REPLACE FUNCTION public.get_all_practitioners()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN (
        SELECT jsonb_agg(
            jsonb_build_object(
                'id', code_id,
                'name', full_name,
                'title', title,
                'category', category::TEXT,
                'photo', photo_url,
                'focus', focus_areas,
                'days', COALESCE(bio, 'Senin, Rabu, Jumat (09:00 - 15:00)')
            )
            ORDER BY display_order ASC, full_name ASC
        )
        FROM public.practitioners
        WHERE is_active = TRUE
    );
END;
$$;

CREATE OR REPLACE FUNCTION public.delete_practitioner(p_code_id VARCHAR)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    UPDATE public.practitioners
    SET is_active = FALSE, updated_at = NOW()
    WHERE code_id = p_code_id;
    RETURN jsonb_build_object('success', true);
END;
$$;

-- 7.5 Simpan Antrian dengan Berkas / Lampiran Pasien
CREATE OR REPLACE FUNCTION public.sync_appointment_record(p_app JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_practitioner RECORD;
    v_date DATE := COALESCE((p_app->>'date')::DATE, CURRENT_DATE);
    v_stat appointment_status := CASE 
        WHEN p_app->>'status' = 'CHECKED_IN' THEN 'CHECKED_IN'::appointment_status
        WHEN p_app->>'status' = 'CALLED' THEN 'CALLED'::appointment_status
        WHEN p_app->>'status' = 'IN_PROGRESS' THEN 'IN_PROGRESS'::appointment_status
        WHEN p_app->>'status' = 'COMPLETED' THEN 'COMPLETED'::appointment_status
        WHEN p_app->>'status' = 'CANCELLED' THEN 'CANCELLED'::appointment_status
        ELSE 'SCHEDULED'::appointment_status
    END;
    v_complaints TEXT[];
BEGIN
    -- Cari praktisi ID
    SELECT id INTO v_practitioner FROM public.practitioners 
    WHERE code_id = (p_app->>'practitionerId') LIMIT 1;

    IF NOT FOUND THEN
        SELECT id INTO v_practitioner FROM public.practitioners LIMIT 1;
    END IF;

    SELECT ARRAY(SELECT jsonb_array_elements_text(COALESCE(p_app->'complaints', '[]'::jsonb))) INTO v_complaints;

    INSERT INTO public.appointments (
        booking_code,
        practitioner_id,
        appointment_date,
        session_name,
        queue_number,
        queue_prefix,
        full_queue_code,
        status,
        guardian_name,
        guardian_relation,
        guardian_whatsapp,
        guardian_email,
        child_name,
        child_birth_date,
        child_gender,
        child_age_text,
        complaint_tags,
        complaint_notes,
        referral_file_name,
        referral_file_data,
        consent_accepted
    ) VALUES (
        p_app->>'code',
        v_practitioner.id,
        v_date,
        COALESCE(p_app->>'session', 'Sesi Pagi (09:00 - 12:00)'),
        COALESCE(NULLIF(regexp_replace(COALESCE(p_app->>'queue', '1'), '\D', '', 'g'), '')::INT, 1),
        COALESCE(SUBSTRING(p_app->>'queue', 1, 1), 'A'),
        COALESCE(p_app->>'queue', 'A-01'),
        v_stat,
        COALESCE(p_app->>'guardian', 'Wali Pasien'),
        COALESCE(p_app->>'relation', 'Ibu'),
        COALESCE(p_app->>'phone', '081234567890'),
        COALESCE(p_app->>'email', '-'),
        COALESCE(p_app->>'child', 'Pasien Anak'),
        CURRENT_DATE - INTERVAL '3 years',
        'MALE',
        COALESCE(p_app->>'childAge', 'Anak'),
        v_complaints,
        COALESCE(p_app->>'notes', '-'),
        p_app->'file'->>'name',
        p_app->'file',
        true
    )
    ON CONFLICT (booking_code) DO UPDATE SET
        status = EXCLUDED.status,
        referral_file_name = COALESCE(EXCLUDED.referral_file_name, appointments.referral_file_name),
        referral_file_data = COALESCE(EXCLUDED.referral_file_data, appointments.referral_file_data),
        updated_at = NOW();

    RETURN jsonb_build_object('success', true, 'code', p_app->>'code');
END;
$$;

-- 7.6 Ambil Seluruh Data Antrian Beserta Berkas Pasien
CREATE OR REPLACE FUNCTION public.get_all_appointments_with_files()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN (
        SELECT jsonb_agg(
            jsonb_build_object(
                'code', a.booking_code,
                'queue', a.full_queue_code,
                'practitionerId', p.code_id,
                'doctor', p.full_name,
                'child', a.child_name,
                'childAge', a.child_age_text,
                'guardian', a.guardian_name,
                'phone', a.guardian_whatsapp,
                'relation', a.guardian_relation,
                'email', a.guardian_email,
                'session', a.session_name,
                'date', a.appointment_date::TEXT,
                'complaints', a.complaint_tags,
                'notes', a.complaint_notes,
                'file', a.referral_file_data,
                'status', a.status::TEXT
            )
            ORDER BY a.created_at DESC
        )
        FROM public.appointments a
        LEFT JOIN public.practitioners p ON a.practitioner_id = p.id
    );
END;
$$;

-- 7.7 Update Status Antrian
CREATE OR REPLACE FUNCTION public.update_appointment_status(p_code VARCHAR, p_status VARCHAR)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_stat appointment_status := CASE 
        WHEN p_status = 'CHECKED_IN' THEN 'CHECKED_IN'::appointment_status
        WHEN p_status = 'CALLED' THEN 'CALLED'::appointment_status
        WHEN p_status = 'IN_PROGRESS' THEN 'IN_PROGRESS'::appointment_status
        WHEN p_status = 'COMPLETED' THEN 'COMPLETED'::appointment_status
        WHEN p_status = 'CANCELLED' THEN 'CANCELLED'::appointment_status
        ELSE 'SCHEDULED'::appointment_status
    END;
BEGIN
    UPDATE public.appointments
    SET status = v_stat, updated_at = NOW()
    WHERE booking_code = p_code;

    RETURN jsonb_build_object('success', true, 'code', p_code, 'status', p_status);
END;
$$;

-- 8. SEED DATA AWAL DEFAULT CLINIC SETTINGS JIKA BELUM ADA
INSERT INTO public.clinic_settings (id, name, whatsapp, phone, address, hours, email, logo)
VALUES ('default', 'HAS Kids Clinic', '081234567890', '(021) 12345678', 'Jl. Merdeka Sejahtera No. 45, Jakarta', 'Senin – Sabtu: 08:00 – 18:00 WIB', 'kontak@haskidsclinic.com', './assets/images/logo.svg')
ON CONFLICT (id) DO NOTHING;
