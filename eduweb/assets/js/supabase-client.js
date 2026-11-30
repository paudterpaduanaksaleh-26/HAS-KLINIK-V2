/**
 * HAS Kids Clinic — Supabase Client Connector & Unified Data Synchronizer
 * 
 * Modul ini menghubungkan antarmuka web pasien dan Admin Portal
 * secara real-time dengan Supabase Database (PostgreSQL).
 * 
 * Sinkronisasi mencakup:
 * 1. Pendaftaran Antrian & Berkas Medis Pasien (Foto / PDF)
 * 2. Foto & Profil Tenaga Ahli (Dokter & Psikolog)
 * 3. Foto Slide Beranda (Hero Banner)
 * 4. Pengaturan Identitas & Kontak Klinik (Nama, Logo, WA, Alamat)
 */

const SUPABASE_CONFIG = {
  url: window.HAS_SUPABASE_URL || "https://byvsvejhepbhaeshxvqt.supabase.co",
  anonKey: window.HAS_SUPABASE_ANON_KEY || "sb_publishable_bQgDWg8jPyGt-upmTnz4AA_sbg5Dxvi"
};

class SupabaseService {
  constructor() {
    this.isConfigured = !SUPABASE_CONFIG.url.includes("YOUR_SUPABASE_PROJECT_REF");
    this.client = null;

    if (this.isConfigured && window.supabase) {
      try {
        this.client = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
        console.log("✅ Supabase terhubung untuk HAS Kids Clinic:", SUPABASE_CONFIG.url);
      } catch (err) {
        console.warn("⚠️ Gagal inisialisasi Supabase client:", err);
      }
    } else {
      console.info("ℹ️ Supabase running in Local Fallback mode.");
    }
  }

  /**
   * Tes Konektivitas Supabase
   */
  async testConnection() {
    if (!this.client) return { connected: false, message: "Client tidak terinisialisasi" };
    try {
      const { data, error } = await this.client.rpc("test_supabase_connection");
      if (!error && data) return { connected: true, data };

      // Fallback probe
      const { status } = await this.client.from("branches").select("id").limit(1);
      return { connected: status === 200 || status === 401, status };
    } catch (e) {
      return { connected: false, error: e.message };
    }
  }

  /* ==========================================================================
     1. PENDAFTARAN ANTRIAN & BERKAS RUJUKAN PASIEN
     ========================================================================== */

  /**
   * Pendaftaran Antrian Atomik & Penyimpanan Berkas Medis Pasien
   */
  async submitAppointment(data) {
    if (!this.client) {
      console.log("Pendaftaran disimpan ke local fallback:", data);
      return {
        success: true,
        is_fallback: true,
        booking_code: data.bookingCode,
        queue_number: data.queueNumber,
        estimated_time: data.estimatedTime
      };
    }

    try {
      // 1. Panggil Stored Procedure atomic di Supabase PostgreSQL
      const { data: res, error } = await this.client.rpc("create_atomic_appointment", {
        p_practitioner_code: data.practitionerId,
        p_appointment_date: data.date,
        p_session_name: data.session,
        p_guardian_name: data.guardianName,
        p_guardian_relation: data.guardianRelation || "Ibu",
        p_guardian_whatsapp: data.guardianWhatsapp,
        p_guardian_email: data.guardianEmail || "-",
        p_child_name: data.childName,
        p_child_birth_date: data.childBirthDate || "2022-01-01",
        p_child_gender: data.childGender === "Perempuan" ? "FEMALE" : "MALE",
        p_child_age_text: data.childAge || "Anak",
        p_is_new_patient: data.patientStatus === "Pasien Baru",
        p_complaint_tags: data.complaints || [],
        p_complaint_notes: data.notes || "-",
        p_consent_accepted: true
      });

      if (error) {
        console.warn("create_atomic_appointment RPC error:", error);
      }

      const bookingCode = (res && res.booking_code) ? res.booking_code : data.bookingCode;

      // 2. Simpan detail antrian lengkap termasuk berkas rujukan (file) ke Supabase
      await this.syncAppointment({
        code: bookingCode,
        queue: (res && res.queue_number) ? res.queue_number : data.queueNumber,
        practitionerId: data.practitionerId,
        doctor: data.practitionerName,
        child: data.childName,
        childAge: data.childAge,
        guardian: data.guardianName,
        phone: data.guardianWhatsapp,
        relation: data.guardianRelation,
        email: data.guardianEmail,
        date: data.date,
        session: data.session,
        complaints: data.complaints,
        notes: data.notes,
        file: data.referralFile || null,
        status: "SCHEDULED"
      });

      return res || {
        success: true,
        booking_code: bookingCode,
        queue_number: data.queueNumber,
        estimated_time: data.estimatedTime
      };
    } catch (err) {
      console.error("Gagal menyimpan janji temu ke Supabase:", err);
      // Fallback gracefully so user registration is not blocked
      return {
        success: true,
        is_fallback: true,
        booking_code: data.bookingCode,
        queue_number: data.queueNumber,
        estimated_time: data.estimatedTime
      };
    }
  }

  /**
   * Sinkronisasi Record Antrian Tunggal (dengan File & Status)
   */
  async syncAppointment(app) {
    if (!this.client || !app) return;
    try {
      // Coba lewat RPC sync_appointment_record
      const { data, error } = await this.client.rpc("sync_appointment_record", {
        p_app: app
      });

      if (error) {
        // Fallback: direct table update/insert
        const updatePayload = {
          booking_code: app.code,
          full_queue_code: app.queue,
          child_name: app.child,
          child_age_text: app.childAge,
          guardian_name: app.guardian,
          guardian_whatsapp: app.phone,
          session_name: app.session,
          status: app.status || "SCHEDULED",
          complaint_notes: app.notes || "",
          referral_file_name: app.file ? app.file.name : null,
          referral_file_data: app.file || null
        };
        await this.client.from("appointments").upsert(updatePayload, { onConflict: "booking_code" });
      }
    } catch (e) {
      console.warn("Sync appointment warning:", e);
    }
  }

  /**
   * Sinkronisasi Seluruh Antrian (Bulk)
   */
  async syncAllAppointments(appointments) {
    if (!this.client || !Array.isArray(appointments)) return;
    for (const app of appointments.slice(0, 20)) {
      await this.syncAppointment(app);
    }
  }

  /**
   * Ambil Seluruh Data Antrian (termasuk Berkas Pasien)
   */
  async getAllAppointments() {
    if (!this.client) return null;
    try {
      // Coba lewat RPC
      const { data, error } = await this.client.rpc("get_all_appointments_with_files");
      if (!error && Array.isArray(data) && data.length > 0) {
        return data;
      }

      // Fallback: select dari tabel appointments
      const { data: rows, error: tblErr } = await this.client
        .from("appointments")
        .select("booking_code, full_queue_code, child_name, child_age_text, guardian_name, guardian_whatsapp, session_name, appointment_date, complaint_tags, complaint_notes, referral_file_data, status")
        .order("created_at", { ascending: false });

      if (tblErr || !rows) return null;

      return rows.map(r => ({
        code: r.booking_code,
        queue: r.full_queue_code || "A-01",
        child: r.child_name,
        childAge: r.child_age_text || "Anak",
        guardian: r.guardian_name,
        phone: r.guardian_whatsapp,
        session: r.session_name,
        date: r.appointment_date,
        complaints: r.complaint_tags || [],
        notes: r.complaint_notes || "",
        file: r.referral_file_data || null,
        status: r.status
      }));
    } catch (err) {
      console.warn("Gagal mengambil data antrian dari Supabase:", err);
      return null;
    }
  }

  /**
   * Perbarui Status Antrian Pasien
   */
  async updateAppointmentStatus(code, status) {
    if (!this.client) return;
    try {
      const { error } = await this.client.rpc("update_appointment_status", {
        p_code: code,
        p_status: status
      });

      if (error) {
        await this.client.from("appointments").update({ status }).eq("booking_code", code);
      }
    } catch (err) {
      console.warn("Gagal update status di Supabase:", err);
    }
  }

  /* ==========================================================================
     2. FOTO & PROFIL TENAGA AHLI (DOKTER & PSIKOLOG)
     ========================================================================== */

  /**
   * Simpan / Perbarui Tenaga Ahli (termasuk Foto Terkompresi)
   */
  async saveDoctor(doc) {
    if (!this.client || !doc) return;
    try {
      const { data, error } = await this.client.rpc("save_practitioner", {
        p_data: doc
      });

      if (error) {
        // Fallback: direct table upsert
        await this.client.from("practitioners").upsert({
          code_id: doc.id,
          full_name: doc.name,
          title: doc.title,
          category: doc.category === "PSYCHOLOGIST" ? "PSYCHOLOGIST" : "DOCTOR",
          photo_url: doc.photo,
          focus_areas: doc.focus || [],
          bio: doc.days || ""
        }, { onConflict: "code_id" });
      }
      console.log(`✅ Dokter ${doc.name} tersimpan di Supabase`);
    } catch (err) {
      console.warn("Gagal simpan dokter ke Supabase:", err);
    }
  }

  /**
   * Simpan Banyak Dokter Sekaligus
   */
  async saveDoctors(doctors) {
    if (!Array.isArray(doctors)) return;
    for (const d of doctors) {
      await this.saveDoctor(d);
    }
  }

  /**
   * Ambil Seluruh Tenaga Ahli Beserta Foto
   */
  async getDoctors() {
    if (!this.client) return null;
    try {
      const { data, error } = await this.client.rpc("get_all_practitioners");
      if (!error && Array.isArray(data) && data.length > 0) {
        return data;
      }

      // Fallback
      const { data: rows, error: tblErr } = await this.client
        .from("practitioners")
        .select("code_id, full_name, title, category, photo_url, focus_areas, bio")
        .eq("is_active", true);

      if (tblErr || !rows || rows.length === 0) return null;

      return rows.map(r => ({
        id: r.code_id,
        name: r.full_name,
        title: r.title,
        category: r.category,
        photo: r.photo_url || "./assets/images/clinic/ruang-dokter.jpg",
        focus: r.focus_areas || [],
        days: r.bio || "Senin, Rabu, Jumat (09:00 - 15:00)"
      }));
    } catch (err) {
      console.warn("Gagal ambil daftar dokter dari Supabase:", err);
      return null;
    }
  }

  /**
   * Hapus / Nonaktifkan Dokter
   */
  async deleteDoctor(codeId) {
    if (!this.client) return;
    try {
      const { error } = await this.client.rpc("delete_practitioner", {
        p_code_id: codeId
      });
      if (error) {
        await this.client.from("practitioners").update({ is_active: false }).eq("code_id", codeId);
      }
    } catch (err) {
      console.warn("Gagal hapus dokter di Supabase:", err);
    }
  }

  /* ==========================================================================
     3. FOTO SLIDE BERANDA (HERO SLIDESHOW)
     ========================================================================== */

  /**
   * Simpan Array Foto Slide Beranda
   */
  async saveHeroSlides(slides) {
    if (!this.client || !Array.isArray(slides)) return;
    try {
      const { data, error } = await this.client.rpc("save_hero_slides", {
        p_slides: slides
      });

      if (error) {
        // Fallback: direct table or meta
        await this.client.from("clinic_meta").upsert({
          key: "hero_slides",
          value: slides
        });
      }
      console.log("✅ Foto slide tersimpan di Supabase:", slides.length);
    } catch (err) {
      console.warn("Gagal simpan hero slides ke Supabase:", err);
    }
  }

  /**
   * Ambil Foto Slide Beranda dari Supabase
   */
  async getHeroSlides() {
    if (!this.client) return null;
    try {
      const { data, error } = await this.client.rpc("get_hero_slides");
      if (!error && Array.isArray(data) && data.length > 0) {
        return data;
      }

      // Fallback
      const { data: meta } = await this.client
        .from("clinic_meta")
        .select("value")
        .eq("key", "hero_slides")
        .single();

      if (meta && Array.isArray(meta.value)) return meta.value;

      return null;
    } catch (err) {
      console.warn("Gagal ambil slide dari Supabase:", err);
      return null;
    }
  }

  /* ==========================================================================
     4. PENGATURAN IDENTITAS KLINIK (NAMA, LOGO, WA, ALAMAT)
     ========================================================================== */

  /**
   * Simpan Pengaturan Identitas Klinik
   */
  async saveClinicSettings(settings) {
    if (!this.client || !settings) return;
    try {
      const { data, error } = await this.client.rpc("save_clinic_settings", {
        p_settings: settings
      });

      if (error) {
        // Fallback
        await this.client.from("clinic_settings").upsert({
          id: "default",
          ...settings
        });
        await this.client.from("clinic_meta").upsert({
          key: "clinic_settings",
          value: settings
        });
      }
      console.log("✅ Pengaturan klinik tersimpan di Supabase:", settings.name);
    } catch (err) {
      console.warn("Gagal simpan clinic settings ke Supabase:", err);
    }
  }

  /**
   * Ambil Pengaturan Identitas Klinik dari Supabase
   */
  async getClinicSettings() {
    if (!this.client) return null;
    try {
      const { data, error } = await this.client.rpc("get_clinic_settings");
      if (!error && data && data.name) {
        return data;
      }

      // Fallback
      const { data: row } = await this.client
        .from("clinic_settings")
        .select("name, whatsapp, phone, address, hours, email, logo")
        .eq("id", "default")
        .single();

      if (row && row.name) return row;

      const { data: meta } = await this.client
        .from("clinic_meta")
        .select("value")
        .eq("key", "clinic_settings")
        .single();

      if (meta && meta.value) return meta.value;

      return null;
    } catch (err) {
      console.warn("Gagal ambil clinic settings dari Supabase:", err);
      return null;
    }
  }

  /* ==========================================================================
     5. PANTAU ANTRIAN LIVE & CEK STATUS
     ========================================================================== */

  async getLiveQueueBoard() {
    if (!this.client) return null;
    try {
      const { data, error } = await this.client
        .from("live_queue_board")
        .select("*");

      if (error) throw error;
      return data;
    } catch (err) {
      console.warn("Gagal mengambil data live queue:", err);
      return null;
    }
  }

  async checkAppointmentStatus(bookingCode, phoneLastDigits) {
    if (!this.client) return null;
    try {
      const { data, error } = await this.client
        .from("appointments")
        .select("booking_code, child_name, session_name, full_queue_code, status, estimated_time, guardian_whatsapp")
        .eq("booking_code", bookingCode.toUpperCase().trim())
        .single();

      if (error || !data) return null;

      if (!data.guardian_whatsapp.endsWith(phoneLastDigits.trim())) {
        return { error: "Nomor WhatsApp tidak cocok dengan Kode Booking." };
      }

      return data;
    } catch (err) {
      console.error("Error cek status antrian:", err);
      return null;
    }
  }
}

// Inisialisasi global
window.hasSupabase = new SupabaseService();
