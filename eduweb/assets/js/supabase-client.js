/**
 * HAS AGUNG SENTOSA — Supabase Client Connector & Migration Helper
 * 
 * Modul ini menghubungkan form pendaftaran antrian dan live monitor
 * secara real-time dengan Supabase Database (PostgreSQL).
 */

const SUPABASE_CONFIG = {
  // Ganti dengan URL dan Anon Public Key dari Dashboard Supabase Anda:
  // Dashboard -> Project Settings -> API
  url: window.HAS_SUPABASE_URL || "https://YOUR_SUPABASE_PROJECT_REF.supabase.co",
  anonKey: window.HAS_SUPABASE_ANON_KEY || "YOUR_SUPABASE_ANON_KEY"
};

class SupabaseService {
  constructor() {
    this.isConfigured = !SUPABASE_CONFIG.url.includes("YOUR_SUPABASE_PROJECT_REF");
    this.client = null;

    if (this.isConfigured && window.supabase) {
      try {
        this.client = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
        console.log("✅ Supabase terhubung untuk Klinik HAS Agung Sentosa");
      } catch (err) {
        console.warn("⚠️ Gagal inisialisasi Supabase client:", err);
      }
    } else {
      console.info("ℹ️ Supabase running in Local Fallback mode. Masukkan Supabase URL & Anon Key di SUPABASE_CONFIG untuk aktivasi penuh.");
    }
  }

  /**
   * Pendaftaran Antrian Atomik
   */
  async submitAppointment(data) {
    if (!this.client) {
      // Fallback ke penyimpanan lokal jika kredensial belum diisi
      console.log("Pendaftaran disimpan ke local state:", data);
      return {
        success: true,
        is_fallback: true,
        booking_code: data.bookingCode,
        queue_number: data.queueNumber,
        estimated_time: data.estimatedTime
      };
    }

    try {
      // Panggil Stored Procedure atomic di Supabase PostgreSQL
      const { data: res, error } = await this.client.rpc("create_atomic_appointment", {
        p_practitioner_code: data.practitionerId,
        p_appointment_date: data.date,
        p_session_name: data.session,
        p_guardian_name: data.guardianName,
        p_guardian_relation: data.guardianRelation,
        p_guardian_whatsapp: data.guardianWhatsapp,
        p_guardian_email: data.guardianEmail,
        p_child_name: data.childName,
        p_child_birth_date: data.childBirthDate,
        p_child_gender: data.childGender === "Perempuan" ? "FEMALE" : "MALE",
        p_child_age_text: data.childAge,
        p_is_new_patient: data.patientStatus === "Pasien Baru",
        p_complaint_tags: data.complaints,
        p_complaint_notes: data.notes,
        p_consent_accepted: true
      });

      if (error) throw error;
      return res;
    } catch (err) {
      console.error("Gagal menyimpan janji temu ke Supabase:", err);
      throw err;
    }
  }

  /**
   * Pantau Antrian Live Real-Time
   */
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

  /**
   * Cek Status Antrian Pasien
   */
  async checkAppointmentStatus(bookingCode, phoneLastDigits) {
    if (!this.client) return null;

    try {
      const { data, error } = await this.client
        .from("appointments")
        .select("booking_code, child_name, session_name, full_queue_code, status, estimated_time, guardian_whatsapp")
        .eq("booking_code", bookingCode.toUpperCase().trim())
        .single();

      if (error || !data) return null;

      // Verifikasi 4 digit terakhir nomor telepon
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
