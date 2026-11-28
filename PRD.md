# Product Requirements Document (PRD)
# Website & Sistem Antrian Digital — HAS Agung Sentosa (Klinik Tumbuh Kembang Anak)

- **Versi Dokumen:** 1.0
- **Tanggal:** 27 November 2026
- **Nama Klinik / Brand Publik:** HAS Agung Sentosa *(Klinik Tumbuh Kembang Anak)*
- **Referensi Produk:** [klinikpela9.com](https://klinikpela9.com/) (model layanan multidisiplin tumbuh kembang anak, asesmen terpadu sebelum terapi rutin, konten edukatif)
- **Aset Visual Awal:** Folder lokal [`GAMBAR/`](file:///e:/002%20ALL%20JOBDESK/APLIKASI%20AI/KLINIK%20HAS/GAMBAR) (11 foto interior resmi Klinik Tumbuh Kembang Anak HAS Agung Sentosa)

---

## 1. Ringkasan Eksekutif & Visi Produk

### 1.1 Latar Belakang
Klinik Tumbuh Kembang Anak **HAS Agung Sentosa** membutuhkan platform website resmi sekaligus sistem registrasi antrian online. Orang tua yang mencari layanan deteksi dini, kontrol dokter spesialis, maupun konsultasi psikolog anak memerlukan akses informasi yang kredibel, menenangkan, mudah dipahami lewat ponsel, serta alur pendaftaran antrian yang transparan tanpa harus menunggu balasan chat manual untuk mendapatkan slot.

Di sisi operasional internal, tim administrasi/resepsionis klinik memerlukan panel admin berbasis login untuk memantau pendaftaran masuk, mengelola kedatangan pasien (*check-in* hingga selesai), menyelaraskan antrian online dengan pasien datang langsung (*walk-in*), serta memperbarui konten website (artikel, galeri, FAQ, layanan, dan jadwal praktik) secara mandiri.

### 1.2 Tujuan Produk
1. **Membangun Kepercayaan Orang Tua:** Menghadirkan profil klinik multidisiplin, layanan & fasilitas aktual, artikel edukasi parenting, serta FAQ yang jelas (mengadopsi standar informasi terpadu seperti Klinik Pela 9).
2. **Digitalisasi Registrasi & Antrian:** Memungkinkan orang tua memilih layanan **Kontrol/Asesmen Dokter** atau **Konsultasi/Asesmen Psikolog**, memilih tenaga ahli dan sesi praktik yang tersedia, dan langsung menerima **Kode Booking & Nomor Antrian**.
3. **Efisiensi Operasional Front-Desk:** Memberikan dashboard admin yang terstruktur (*Role-Based Access Control*) untuk mengecek antrian harian, memanggil pasien, menangani pasien terlambat (*hold*), mengelola jadwal cuti praktisi, dan mengelola konten website.
4. **Fondasi Skala Masa Depan:** Dirancang untuk **1 lokasi klinik utama** pada tahap awal (MVP), dengan skema data yang siap diperluas untuk multi-cabang dan otomasi WhatsApp Gateway pada Fase 2.

### 1.3 Target Metrik Keberhasilan (KPI Awal)
- **Konversi Registrasi Online:** Minimal 60% pendaftaran kontrol dokter & konsultasi psikolog dilakukan melalui form website dalam 3 bulan pertama pasca-rilis.
- **Kecepatan Pengisian Form:** Orang tua dapat menyelesaikan pendaftaran antrian dari pilih layanan hingga dapat kode booking dalam waktu **< 3 menit** di perangkat mobile.
- **Akurasi Kuota & Antrian:** **0 kejadian** nomor antrian ganda (*double-booking*) pada sesi yang sama antara pendaftar online dan *walk-in*.
- **Waktu Tunggu Terprediksi:** Penurunan pertanyaan manual terkait *"antrian nomor berapa sekarang?"* melalui fitur **Pantau Antrian Live** di website.

---

## 2. Identitas Brand & Panduan Visual (Berdasarkan Aset `GAMBAR/`)

Berdasarkan observasi langsung pada 11 foto di folder `GAMBAR/`, klinik telah memiliki identitas visual interior yang sangat kuat dan konsisten:
- **Nama Publik:** **HAS Agung Sentosa** (Klinik Tumbuh Kembang Anak).
- **Palet Warna Utama:**
  - *Primary Sage Green* (`#5F806B` / `#6E8F79`) — dominan pada dinding resepsionis, ruang psikolog, dan ruang terapi.
  - *Warm Oak / Wood Accent* (`#C89D6C`) — nuansa hangat dan ramah anak.
  - *Soft Cream / Off-White* (`#FAF7F2`) — latar belakang bersih, nyaman dibaca orang tua.
  - *Warm Yellow / Terracotta Accent* — aksen ceria terbatas untuk elemen anak-anak (badge, ilustrasi).
- **Tone & Copywriting:** Hangat, empatik, suportif, dan profesional medis (selaras dengan kutipan dinding di ruang klinik: *"Small Steps, Big Progress"*, *"Sehat, Ceria, Tumbuh Bahagia"*, *"Kamu berharga, kamu didengar, kamu penting"*).

---

## 3. Pengguna, Persona & Hak Akses (RBAC)

### 3.1 Persona Pengguna Publik (Tanpa Login)
- **Orang Tua / Wali Anak (Bunda/Ayah):** Mengakses lewat smartphone, mencari kejelasan gejala/layanan, ingin memilih dokter atau psikolog yang cocok untuk keluhan anaknya, ingin kepastian nomor antrian dan estimasi jam kedatangan tanpa perlu membuat akun/password baru.

### 3.2 Role Panel Admin (Wajib Login)

| Fitur / Modul | Super Admin (Manajemen Klinik) | Admin Resepsionis (Front-Desk) | Content Editor (Opsional / Marketing) |
| :--- | :---: | :---: | :---: |
| Lihat Dashboard Ringkasan & Live Queue | ✅ | ✅ | ❌ |
| Cek Daftar Antrian, Filter & Pencarian | ✅ | ✅ | ❌ |
| Update Status Antrian (Check-In, Panggil, Hold, Selesai, Batal) | ✅ | ✅ | ❌ |
| Input Pasien Walk-In / Telepon ke Antrian | ✅ | ✅ | ❌ |
| Lihat & Unduh Lampiran Surat Rujukan Pasien | ✅ | ✅ | ❌ |
| Kirim Notifikasi 1-Click WhatsApp | ✅ | ✅ | ❌ |
| Ekspor Laporan Antrian (CSV/Excel) | ✅ | ✅ (Harian) | ❌ |
| Kelola Master Dokter & Psikolog | ✅ | ❌ | ❌ |
| Kelola Jadwal Praktik & Blokir Cuti (*Override*) | ✅ | ✅ (Ajukan/View) / ✅ | ❌ |
| Kelola CMS: Artikel, Galeri, FAQs | ✅ | ❌ | ✅ |
| Kelola CMS: Layanan, Fasilitas, Tentang Kami, Kontak | ✅ | ❌ | ✅ (Terbatas) |
| Kelola Inbox Pesan Kontak & Inquiry Terapi | ✅ | ✅ | ❌ |
| Kelola Akun Admin & Lihat Audit Log | ✅ | ❌ | ❌ |

> **Catatan:** Pada implementasi MVP, jika tim klinik masih ramping, akun *Content Editor* dapat diaktifkan sebagai role terpisah atau dikelola langsung oleh *Super Admin*.

---

## 4. Arsitektur Informasi & Spesifikasi Halaman Publik

### 4.1 Sitemap Navigasi Utama (Header & Footer)
- **Header Navigasi:**
  1. Beranda (`/`)
  2. Tentang Kami (`/tentang-kami`)
  3. Layanan & Fasilitas (`/layanan-fasilitas`)
  4. Galeri (`/galeri`)
  5. Artikel (`/artikel`)
  6. FAQs (`/faq`)
  7. Kontak (`/kontak`)
  8. **Cek Antrian** (`/cek-antrian`) — *secondary link/button*
  9. **Daftar Antrian** (`/registrasi`) — *Primary CTA Button*
- **Floating Action (Mobile/Desktop):** Tombol cepat WhatsApp Konsultasi Admin (untuk pertanyaan umum / jadwal terapi rutin pasca-asesmen).

### 4.2 Spesifikasi Detail Setiap Halaman Publik

#### A. Beranda (`/`)
1. **Hero Section:** Headline empatik (mis. *"Mendampingi Setiap Langkah Kecil Tumbuh Kembang Buah Hati"*), subheadline *Klinik Tumbuh Kembang Anak HAS Agung Sentosa*, foto interior resepsionis (`8.22.58 AM.jpeg`), serta dua CTA utama: **"Daftar Antrian Sekarang"** (`/registrasi`) dan **"Lihat Layanan Kami"** (`/layanan-fasilitas`).
2. **Keunggulan Pendekatan Terpadu:** 3–4 kartu nilai inti (Tim Multidisiplin, Ruang Terapi Nyaman & Ramah Anak, Penanganan Terindividualisasi, Deteksi Dini Terpadu).
3. **Ringkasan Layanan Utama:** Kartu untuk Layanan Dokter Spesialis, Layanan Psikologi Anak & Remaja, dan Layanan Terapi Khusus (dengan tautan ke detail & form registrasi).
4. **Tim Dokter & Psikolog Pilihan:** Carousel/grid profil singkat tenaga ahli lengkap dengan spesialisasi dan tombol *"Buat Janji"*.
5. **Pratinjau Fasilitas & Galeri:** Grid visual ruangan aktual dari `GAMBAR/` dengan tautan *"Lihat Semua Galeri"*.
6. **Artikel Parenting Terbaru:** 3 kartu artikel edukasi terkini.
7. **Mini-FAQ & Lokasi Kontak:** 4 pertanyaan teratas + alamat singkat, jam operasional, dan peta lokasi.

#### B. Tentang Kami (`/tentang-kami`)
1. **Profil & Sejarah Singkat:** Penjelasan visi pendirian **Klinik Tumbuh Kembang Anak HAS Agung Sentosa** dalam membantu anak dan remaja yang memiliki tantangan maupun kebutuhan optimalisasi tumbuh kembang.
2. **Visi & Misi Klinik:** Dikelola via CMS Admin.
3. **Pendekatan Multidisiplin (Terinspirasi Model Klinik Pela 9):** Diagram/penjelasan alur kolaborasi antara Dokter Spesialis Anak/Tumbuh Kembang, Psikolog Klinis Anak & Remaja, serta Terapis (Wicara, Okupasi, Perilaku, Sensori Integrasi, Fisioterapi) mulai dari tahap **Asesmen Awal → Rencana Program → Intervensi Terapi → Evaluasi Berkala**.
4. **Direktori Tim Ahli:** Daftar lengkap Dokter, Psikolog, dan Terapis dengan filter kategori profesi, foto, gelar, spesialisasi, fokus penanganan, dan tombol langsung *"Daftar dengan Praktisi Ini"* (mengarahkan ke `/registrasi?practitioner=<id>`).

#### C. Layanan & Fasilitas (`/layanan-fasilitas`)
Mengacu pada struktur komprehensif Klinik Pela 9 yang disesuaikan dengan fasilitas aktual klinik:
1. **Tab / Kategori Layanan:**
   - **Layanan Dokter & Medis:**
     - Konsultasi Dokter Spesialis Anak / Konsultan Tumbuh Kembang
     - Asesmen Tumbuh Kembang Terpadu (deteksi dini keterlambatan bicara, motorik, sosial, belajar)
     - Konsultasi Kesehatan Jiwa / Psikiatri Anak & Remaja *(opsional sesuai ketersediaan praktisi di CMS)*
   - **Layanan Psikologi:**
     - Konsultasi & Konseling Psikologi Anak, Remaja, dan *Parenting*
     - Tes Psikologi (Tes IQ, Kesiapan Masuk Sekolah, Minat & Bakat)
     - *Play Therapy* (Terapi Bermain)
     - *Social Skills Group Therapy* (Terapi Kelompok Keterampilan Sosial)
   - **Layanan Terapi Khusus (Penjadwalan Pasca-Asesmen):**
     - Terapi Wicara (*Speech Therapy*) & Oromotor
     - Terapi Okupasi (*Occupational Therapy*)
     - Terapi Sensori Integrasi (*Sensory Integration*)
     - Terapi Perilaku (*Behavior Therapy*)
     - Fisioterapi Anak
     - *Catatan Alur:* Setiap kartu terapi menampilkan penjelasan indikasi, usia target, durasi sesi, dan keterangan jelas bahwa **program terapi rutin dijadwalkan oleh klinik setelah asesmen awal oleh Dokter/Psikolog**, disertai tombol **"Daftar Asesmen Awal"** (`/registrasi`) atau **"Tanya Admin via WhatsApp"** (jika anak sudah punya rujukan luar).
2. **Seksi Fasilitas Ruangan:**
   Menampilkan deskripsi fasilitas dan foto ruangan (dari `GAMBAR/`):
   - Area Resepsionis & Ruang Tunggu Ramah Anak
   - Ruang Konsultasi & Pemeriksaan Dokter
   - Ruang Konsultasi Psikolog
   - Ruang Terapi Okupasi & Sensori Integrasi (dilengkapi panjat dinding, ayunan terapi, trampolin mini, alat latih motorik)
   - Ruang Terapi Wicara (cermin terapi, jadwal visual, alat peraga artikulasi & bermain peran)
   - Area Bermain Anak

#### D. Galeri (`/galeri`)
- **Filter Kategori:** *Semua*, *Resepsionis & Ruang Tunggu*, *Ruang Dokter*, *Ruang Psikolog*, *Ruang Terapi Okupasi*, *Ruang Terapi Wicara*, *Kegiatan & Seminar Parenting*.
- **Tampilan:** Grid responsif dengan *lazy-loading*, caption deskriptif, dan **Lightbox Modal** (zoom, next/prev, info ruangan).
- **Data Awal (*Seed* dari `GAMBAR/`):**

| File Sumber di `GAMBAR/` | Kategori Galeri Awal | Keterangan Ruangan |
| :--- | :--- | :--- |
| `WhatsApp Image 2026-11-27 at 8.22.58 AM.jpeg` | Resepsionis & Ruang Tunggu | Ruang tunggu & meja resepsionis HAS Agung Sentosa |
| `WhatsApp Image 2026-11-27 at 8.22.58 AM (1).jpeg` | Resepsionis & Ruang Tunggu | Sudut tunggu ramah anak & area resepsionis |
| `WhatsApp Image 2026-11-27 at 8.22.57 AM (2).jpeg` | Ruang Dokter | Ruang konsultasi & pemeriksaan dokter |
| `WhatsApp Image 2026-11-27 at 8.22.57 AM.jpeg` | Ruang Psikolog | Ruang konsultasi psikolog dengan sudut bermain |
| `WhatsApp Image 2026-11-27 at 8.22.57 AM (1).jpeg` | Ruang Psikolog | Ruang konseling psikolog *"kamu berharga, kamu didengar, kamu penting"* |
| `WhatsApp Image 2026-11-27 at 8.22.55 AM.jpeg` | Ruang Terapi Okupasi | Ruang terapi okupasi (panjat dinding, ayunan, trampolin) |
| `WhatsApp Image 2026-11-27 at 8.22.55 AM (1).jpeg` | Ruang Terapi Okupasi | Area belajar & bermain motorik ruang terapi okupasi |
| `WhatsApp Image 2026-11-27 at 8.22.56 AM.jpeg` | Ruang Terapi Wicara | Ruang terapi wicara dengan set bermain peran & cermin |
| `WhatsApp Image 2026-11-27 at 8.22.56 AM (1).jpeg` | Ruang Terapi Wicara | Ruang terapi wicara dengan cermin besar & jadwal visual |
| `WhatsApp Image 2026-11-27 at 8.22.56 AM (2).jpeg` | Ruang Terapi Wicara | Area meja terapi wicara & alat bantu edukasi |
| `WhatsApp Image 2026-11-27 at 8.22.55 AM (2).jpeg` | Ruang Terapi Wicara | Ruang terapi wicara dengan media papan tulis & tablet |

#### E. Artikel (`/artikel` dan `/artikel/[slug]`)
- **Halaman Indeks Artikel:** Kolom pencarian kata kunci, filter kategori (*Tumbuh Kembang Anak*, *Psikologi & Parenting*, *Terapi & Stimulasi*, *Kabar Klinik*), kartu artikel (thumbnail, kategori, tanggal terbit, estimasi waktu baca, ringkasan), serta pagination.
- **Halaman Detail Artikel:** Judul, penulis (bisa dikaitkan ke profil Dokter/Psikolog klinik), tanggal update, isi artikel *rich text*, tombol bagikan (WhatsApp/Copy Link), artikel terkait, serta **banner CTA di bagian bawah**: *"Khawatir dengan perkembangan si kecil? Jadwalkan konsultasi dengan Dokter atau Psikolog kami"* → tombol ke `/registrasi`.
- **SEO:** Server-Side Rendering / Static Generation dengan *Open Graph*, meta title/description per artikel, dan *JSON-LD Article Schema*.

#### F. FAQs (`/faq`)
- **Kategori Accordion:**
  1. *Pendaftaran & Sistem Antrian* (cara daftar, pembatalan, cara cek status antrian)
  2. *Asesmen, Konsultasi Dokter & Psikolog* (apa yang disiapkan saat kunjungan pertama, apakah boleh membawa hasil diagnosis/rujukan dari tempat lain)
  3. *Layanan Terapi* (mengapa harus asesmen dulu sebelum terapi, durasi sesi terapi)
  4. *Biaya, Jam Operasional & Administrasi* (metode pembayaran di klinik, jam buka)
- **Fitur:** Pencarian kata kunci instan (*live client filter*) dan tombol *"Masih punya pertanyaan? Hubungi kami"* menuju `/kontak` atau WhatsApp.

#### G. Kontak (`/kontak`)
- **Informasi Klinik:** Alamat lengkap, nomor telepon, WhatsApp resmi (tombol *1-click chat*), email, jam operasional per hari, dan tautan media sosial.
- **Peta Interaktif:** Embed Google Maps + tombol *"Petunjuk Arah (Google Maps)"*.
- **Form Kirim Pesan / Pertanyaan:** Nama, No. WhatsApp, Email (opsional), Topik (Pertanyaan Umum / Jadwal Terapi / Kerjasama), Pesan, dan proteksi anti-spam (honeypot / Turnstile). Pesan tersimpan ke tabel `contact_messages` di Panel Admin.

---

## 5. Spesifikasi Fitur Inti: Registrasi Antrian & Pantau Status

### 5.1 Alur Registrasi Antrian (`/registrasi`) — Multi-Step Form

```mermaid
flowchart LR
    S1["Step 1: Pilih Kategori Layanan\n(Kontrol Dokter / Konsultasi Psikolog)"] --> S2["Step 2: Pilih Dokter atau Psikolog\n(atau Opsi Rekomendasi Terdekat)"]
    S2 --> S3["Step 3: Pilih Tanggal & Sesi Praktik\n(H-30 s.d. Hari-H, cek kuota real-time)"]
    S3 --> S4["Step 4: Data Wali, Data Anak & Keluhan\n(+ Upload Rujukan Opsional & Consent)"]
    S4 --> S5["Step 5: Konfirmasi & Bukti Antrian\n(Kode Booking + Nomor Antrian + Estimasi Jam)"]
```

#### Detail Setiap Langkah:
1. **Step 1 — Pilih Jenis Layanan Kunjungan:**
   - Pilihan A: **Kontrol / Konsultasi Dokter** (Dokter Spesialis Anak / Konsultan Tumbuh Kembang)
   - Pilihan B: **Konsultasi / Asesmen Psikolog** (Psikolog Klinis Anak & Remaja)
   - *(Menampilkan info ringkas bahwa untuk pendaftaran terapi rutin lanjutan dapat menghubungi admin pasca-asesmen atau lewat tombol WhatsApp).*
2. **Step 2 — Pilih Dokter atau Psikolog:**
   - Menampilkan daftar tenaga ahli aktif sesuai kategori Step 1 dalam bentuk kartu profil: Foto, Nama & Gelar, Spesialisasi, Area Fokus (tag seperti *Speech Delay*, *ADHD*, *Autisme*, *Kesulitan Belajar*, *Parenting*), serta ringkasan hari praktik.
   - Tersedia **Opsi "Pilihkan Jadwal Terdekat / Sesuai Keluhan"**: sistem otomatis menampilkan sesi praktik terdekat yang masih memiliki kuota tersedia pada kategori profesi tersebut.
   - Mendukung *deep-link* dari halaman Tentang Kami/Layanan (mis. `/registrasi?practitioner=dr-andi` langsung melompat ke Step 3 dengan praktisi terpilih).
3. **Step 3 — Pilih Tanggal & Sesi Praktik:**
   - Kalender interaktif dari **Hari Ini (H-0) s.d. H+30**.
   - Tanggal tanpa jadwal praktik atau tanggal yang diblokir admin (*Schedule Override* / Cuti / Hari Libur) dinonaktifkan (*disabled*) dengan label keterangan.
   - Saat tanggal diklik, tampil daftar **Sesi Praktik** (mis. *Sesi Pagi 09:00–12:00*, *Sesi Siang 13:00–16:00*), lengkap dengan **Sisa Kuota** (mis. `Tersisa 4 dari 10 kuota`) dan estimasi nomor antrian berikutnya.
   - Aturan hari-H: Sesi tetap bisa dipilih selama kuota > 0 dan waktu sekarang belum melewati batas cutoff sesi (mis. minimal 60 menit sebelum sesi berakhir).
4. **Step 4 — Data Orang Tua, Data Anak & Keluhan:**
   - **Data Orang Tua / Wali:**
     - Nama Lengkap Wali *(wajib)*
     - Hubungan dengan Anak: Ibu / Ayah / Wali *(wajib)*
     - Nomor WhatsApp aktif *(wajib, validasi format Indonesia `08xx` / `628xx`)*
     - Email *(opsional)*
   - **Data Anak:**
     - Nama Lengkap Anak *(wajib)*
     - Tanggal Lahir *(wajib — otomatis menghitung usia tahun & bulan)*
     - Jenis Kelamin *(wajib)*
     - Status Kunjungan: **Pasien Baru** / **Pasien Kontrol Lama** *(wajib)*
   - **Informasi Keluhan & Rujukan:**
     - Checklist Fokus Keluhan (multi-pilih): *Keterlambatan Bicara*, *Perilaku / Emosi / Hiperaktif*, *Motorik Kasar/Halus*, *Kesulitan Belajar / Kesiapan Sekolah*, *Masalah Makan / Sensorik*, *Konseling Remaja / Parenting*, *Kontrol Rutin / Evaluasi*.
     - Catatan Tambahan Orang Tua *(opsional, textarea maks. 500 karakter)*.
     - Upload Surat Rujukan / Hasil Pemeriksaan Sebelumnya *(opsional, PDF/JPG/PNG maks. 5 MB, disimpan di private storage)*.
   - **Persetujuan (*Consent*):**
     - Checkbox wajib: *"Saya menyatakan data yang diisi benar dan menyetujui Kebijakan Privasi Klinik Tumbuh Kembang Anak HAS Agung Sentosa terkait pemrosesan data anak dan keluhan konsultasi."*
5. **Step 5 — Ringkasan & Bukti Booking:**
   - Sebelum submit final: tampilkan preview ringkasan pilihan praktisi, tanggal, sesi, dan data pasien.
   - Setelah submit berhasil (transaksi atomik di server):
     - Generate **Kode Booking Unik** (format contoh: `HAS-261127-004`).
     - Berikan **Nomor Antrian Sesi** (mis. `A-04` untuk Dokter atau `P-04` untuk Psikolog) serta **Estimasi Jam Layanan** (dihitung dari `jam_mulai_sesi + (urutan - 1) * rata_rata_durasi_per_pasien`).
     - Informasi jelas bahwa **pembayaran dilakukan langsung di klinik** (tanpa biaya pendaftaran online).
     - Tombol **"Simpan / Cetak Bukti PDF"**, **"Pantau Status Antrian"**, dan tautan konfirmasi ke WhatsApp Klinik jika dibutuhkan.

### 5.2 Halaman Cek Status & Pantau Antrian Live (`/cek-antrian`)
1. **Pencarian Status Pribadi:**
   - Input: **Kode Booking** + **4 Digit Terakhir / Nomor WhatsApp Lengkap** (untuk verifikasi ringan agar data tidak bisa ditebak sembarangan).
   - Output aman (hanya menampilkan: Kode Booking, Inisial/Nama Depan Anak, Nama Dokter/Psikolog, Tanggal & Jam Sesi, Nomor Antrian Pasien, Status Saat Ini, Nomor Antrian yang Sedang Dilayani sekarang, dan estimasi sisa antrian di depan). *Catatan keluhan & file rujukan TIDAK ditampilkan di halaman publik.*
2. **Aksi Mandiri Pasien:**
   - Tombol **"Batalkan Antrian"** atau **"Ajukan Reschedule"**: aktif hanya jika status masih `Terjadwal` dan waktu sekarang masih **≥ 3 jam sebelum jam mulai sesi**. Setelah melewati batas 3 jam, tombol dinonaktifkan dengan petunjuk tombol **"Hubungi Admin via WhatsApp"**.
3. **Panel Pantau Antrian Live Hari Ini:**
   - Menampilkan ringkasan status antrian per dokter/psikolog yang sedang praktik hari ini (Nomor yang sedang dipanggil/dilayani + total menunggu) yang memperbarui otomatis (*polling* 15–30 detik atau *real-time subscription*).

### 5.3 Siklus Status Antrian (*State Machine*) & Aturan Operasional

```mermaid
stateDiagram-v2
    [*] --> Terjadwal: Daftar Online / Walk-In
    Terjadwal --> CheckIn: Pasien tiba & verifikasi resepsionis
    Terjadwal --> Dibatalkan: Batal mandiri (>= H-3 jam) / Batal Admin
    Terjadwal --> NoShow: Sesi berakhir & pasien tidak hadir
    CheckIn --> Dipanggil: Admin panggil nomor antrian
    Dipanggil --> SedangDilayani: Pasien masuk ruang dokter/psikolog
    Dipanggil --> Hold: Pasien belum merespons / terlambat sebentar
    Hold --> Dipanggil: Admin panggil ulang saat pasien siap
    Hold --> NoShow: Tidak kembali hingga akhir sesi
    SedangDilayani --> Selesai: Konsultasi selesai
```

#### Aturan Kritis Anti-Bentrok & Integritas Kuota:
- **Transaksi Atomik Pengambilan Nomor:** Pengalokasian `queue_number` pada kombinasi `(schedule_id, appointment_date)` wajib menggunakan database transaction (`SERIALIZABLE` atau row-level locking pada counter sesi) agar dua pendaftaran bersamaan tidak pernah mendapat nomor urut yang sama.
- **Unified Queue Pool (Online + Walk-In):** Pasien *walk-in* yang didaftarkan resepsionis mengambil nomor urut dari pool kuota sesi yang sama (`source = 'WALK_IN'`), dengan flag fleksibel untuk admin apabila kuota darurat perlu ditambah.
- **Penanganan Pembatalan:** Jika pasien berstatus `Terjadwal` membatalkan sebelum sesi dimulai, slot kuota yang terisi (`booked_count`) berkurang 1 sehingga pasien baru bisa mengisi kuota kosong, namun nomor antrian pasien lain yang sudah terbit **tidak berubah-ubah** (tetap berurutan menggunakan nomor urut berikutnya).

---

## 6. Spesifikasi Panel Admin (`/admin`)

### 6.1 Autentikasi & Keamanan Admin (`/admin/login`)
- Login menggunakan **Email & Password** (hash Argon2/bcrypt).
- Session aman menggunakan HTTP-only secure cookie / JWT dengan masa berlaku terkontrol dan tombol Logout.
- Proteksi brute-force (*rate-limiting* gagal login maks. 5 kali dalam 15 menit).

### 6.2 Dashboard Utama & Monitor Antrian Hari Ini (`/admin`)
- **KPI Cards Hari Ini:** Total Pendaftar Hari Ini, Menunggu Check-In, Sedang Dilayani, Selesai, serta Sisa Kuota per Dokter/Psikolog yang praktik hari ini.
- **Quick Live Queue Board:** Kartu per praktisi yang sedang praktik hari ini dengan tombol aksi langsung: **"Panggil Berikutnya"**, **"Masuk Ruang"**, **"Hold (Lewati)"**, **"Selesai"**.

### 6.3 Manajemen & Pemeriksaan Antrian (`/admin/antrian`)
- **Filter & Pencarian Cepat:**
  - Rentang Tanggal (default: Hari Ini, bisa pilih tanggal mendatang/lampau)
  - Kategori Layanan (`Semua` / `Kontrol Dokter` / `Konsultasi Psikolog`)
  - Praktisi (Dokter/Psikolog spesifik)
  - Status (`Terjadwal`, `Check-In`, `Dipanggil`, `Hold`, `Sedang Dilayani`, `Selesai`, `Dibatalkan`, `No-Show`)
  - Sumber (`Online` / `Walk-In`)
  - Search Box: Kode Booking, Nama Anak, Nama Wali, atau No. WhatsApp.
- **Tabel & Detail Drawer/Modal:**
  - Klik baris antrian untuk membuka **Detail Pasien**: data lengkap wali & anak, usia otomatis, status baru/lama, checklist keluhan, catatan orang tua, **preview/download Surat Rujukan** (via *signed URL*), catatan internal admin, dan riwayat perubahan status.
- **Aksi Operasional Admin:**
  - **Ubah Status Antrian** sesuai state machine.
  - **Tambah Antrian Walk-In / Telepon:** Form cepat admin untuk mendaftarkan pasien yang datang langsung atau daftar via telepon/WA ke sesi hari ini/mendatang.
  - **Reschedule oleh Admin:** Memindahkan pasien ke tanggal/sesi lain dan menerbitkan nomor antrian baru di sesi tujuan.
  - **Tombol 1-Click WhatsApp:** Membuka `https://wa.me/628xxx?text=...` dengan template pesan siap kirim sesuai konteks:
    - *Konfirmasi Booking* (berisi Kode Booking, Nomor Antrian, Jam Sesi, Lokasi)
    - *Pengingat H-1*
    - *Pemberitahuan Perubahan Jadwal / Praktisi Cuti*
    - *Panggilan Giliran / Konfirmasi Keterlambatan*
  - **Ekspor Data:** Tombol **Export CSV / Excel (.xlsx)** sesuai filter aktif untuk rekap harian atau laporan bulanan klinik.

### 6.4 Manajemen Praktisi, Jadwal & Schedule Override (`/admin/praktisi` & `/admin/jadwal`)
- **CRUD Dokter & Psikolog:** Nama lengkap & gelar, kategori (`Dokter` / `Psikolog`), spesialisasi, bio singkat, fokus penanganan (tags), foto profil, estimasi durasi konsultasi per pasien (menit), status aktif/nonaktif.
- **Jadwal Praktik Rutin Mingguan:** Mengatur hari (Senin–Minggu), nama sesi (Pagi/Siang/Sore), jam mulai–selesai, dan **kuota maksimal per sesi**.
- **Schedule Override (Blokir Tanggal / Cuti / Libur Klinik):**
  - Admin dapat memilih tanggal tertentu untuk menutup sesi seorang praktisi (atau seluruh klinik saat hari libur).
  - Jika pada tanggal yang akan diblokir **sudah terdapat pasien terdaftar**, sistem menampilkan peringatan + **daftar pasien terdampak** lengkap dengan tombol *1-Click WhatsApp* / Reschedule massal agar tidak ada pasien yang datang sia-sia.

### 6.5 Modul CMS Website Publik (`/admin/layanan-fasilitas`, `/admin/artikel`, `/admin/galeri`, `/admin/faq`, `/admin/pesan-kontak`)
- **Layanan & Fasilitas:** CRUD layanan (kategori Medis / Psikologi / Terapi, deskripsi, indikasi, flag *"Dapat didaftar langsung di form antrian"* vs *"Dijadwalkan pasca-asesmen"*) serta CRUD daftar fasilitas & foto ruangan.
- **Artikel:** Editor *Rich Text* (judul, slug otomatis, kategori, penulis/praktisi terkait, gambar cover, ringkasan, status `Draft` / `Published`, tanggal terbit, meta SEO).
- **Galeri:** Upload foto / embed link video, judul, deskripsi, kategori ruangan/kegiatan, urutan tampil.
- **FAQs:** Tambah/edit/hapus pertanyaan & jawaban, kategori, urutan tampil.
- **Pesan Kontak:** Melihat pesan masuk dari halaman `/kontak`, menandai `Belum Dibaca` / `Sudah Ditindaklanjuti`, dan tombol balas via WhatsApp.

### 6.6 Pengaturan Klinik & Audit Log (`/admin/pengaturan`)
- **Profil & Kontak Klinik:** Nama brand, sub-nama resmi, alamat, link/koordinat Google Maps, nomor telepon, nomor WhatsApp resmi, email, jam operasional, teks Tentang Kami, Visi & Misi.
- **Template Pesan WhatsApp:** Admin dapat mengedit template pesan konfirmasi, reminder H-1, dan notifikasi reschedule.
- **Manajemen User Admin:** Tambah/nonaktifkan akun staff admin dan atur role (khusus Super Admin).
- **Audit Log:** Mencatat aktivitas penting (login, perubahan status antrian, input walk-in, pembatalan, blokir jadwal, perubahan user) lengkap dengan `user_id`, `timestamp`, `action`, dan `target_id`.

---

## 7. Model Data & Arsitektur Database

```mermaid
erDiagram
    branches ||--o{ practitioners : has
    branches ||--o{ appointments : hosts
    practitioners ||--o{ schedules : defines
    practitioners ||--o{ schedule_overrides : has
    schedules ||--o{ appointments : allocates
    practitioners ||--o{ appointments : serves
    users ||--o{ articles : authors
    users ||--o{ audit_logs : performs

    branches {
        uuid id PK
        string name
        string slug
        string address
        string phone
        string whatsapp_number
        boolean is_active
    }
    users {
        uuid id PK
        string name
        string email
        string password_hash
        enum role "SUPER_ADMIN|FRONT_DESK|EDITOR"
        boolean is_active
    }
    practitioners {
        uuid id PK
        uuid branch_id FK
        string full_name
        string title
        enum category "DOCTOR|PSYCHOLOGIST"
        string specialization
        text focus_areas
        text bio
        string photo_url
        int avg_duration_minutes
        boolean is_active
    }
    schedules {
        uuid id PK
        uuid practitioner_id FK
        int day_of_week "0-6"
        string session_name
        time start_time
        time end_time
        int max_quota
        boolean is_active
    }
    schedule_overrides {
        uuid id PK
        uuid practitioner_id FK "nullable untuk libur klinik"
        date override_date
        enum type "CLOSED|CUSTOM_QUOTA"
        int custom_quota "nullable"
        string reason
    }
    appointments {
        uuid id PK
        uuid branch_id FK
        string booking_code UK
        uuid practitioner_id FK
        uuid schedule_id FK
        date appointment_date
        int queue_number
        string queue_prefix "A / P"
        time estimated_time
        enum visit_type "DOCTOR_CONSULT|PSYCHOLOGIST_CONSULT"
        enum source "ONLINE|WALK_IN"
        enum status "SCHEDULED|CHECKED_IN|CALLED|HOLD|IN_PROGRESS|COMPLETED|CANCELLED|NO_SHOW"
        string guardian_name
        string guardian_relation
        string guardian_whatsapp
        string guardian_email
        string child_name
        date child_birth_date
        enum child_gender "MALE|FEMALE"
        boolean is_new_patient
        jsonb complaint_tags
        text complaint_notes
        string referral_file_path "private bucket key"
        boolean consent_accepted
        datetime checked_in_at
        datetime completed_at
        datetime created_at
    }
    articles {
        uuid id PK
        string title
        string slug UK
        string category
        text excerpt
        text content
        string cover_image_url
        uuid author_id FK
        enum status "DRAFT|PUBLISHED"
        datetime published_at
    }
```

### Entitas Pendukung Lainnya:
- **`services`**: `id`, `category` (`MEDICAL` | `PSYCHOLOGY` | `THERAPY`), `name`, `slug`, `short_description`, `full_description`, `is_bookable_online` (boolean), `display_order`, `is_active`.
- **`facilities` & `gallery_items`**: `id`, `title`, `category`, `description`, `media_type` (`IMAGE` | `VIDEO`), `media_url`, `is_featured_facility`, `display_order`, `is_active`.
- **`faqs`**: `id`, `category`, `question`, `answer`, `display_order`, `is_active`.
- **`contact_messages`**: `id`, `name`, `whatsapp`, `email`, `topic`, `message`, `status` (`UNREAD` | `RESOLVED`), `created_at`.
- **`clinic_settings`**: `key`, `value_json` (menyimpan profil Tentang Kami, Visi/Misi, jam operasional, koordinat peta, template pesan WA).
- **`audit_logs`**: `id`, `user_id`, `action`, `entity_type`, `entity_id`, `metadata_json`, `ip_address`, `created_at`.

---

## 8. Non-Functional Requirements, Keamanan & Kepatuhan Privasi (UU PDP)

1. **Privasi Data Medis & Anak (Prinsip UU PDP Indonesia):**
   - Wajib memiliki persetujuan eksplisit (*explicit consent*) pada langkah pendaftaran antrian dengan tautan ke halaman Kebijakan Privasi.
   - **Private Storage untuk Surat Rujukan:** File yang diunggah orang tua disimpan di bucket privat (tidak boleh diakses melalui URL publik). Admin hanya mengaksesnya melalui *Signed URL* berdurasi singkat (mis. 60 detik) setelah validasi sesi & role server-side.
   - **Minimal Exposure pada `/cek-antrian`:** Halaman pengecekan publik mewajibkan kombinasi Kode Booking + Nomor WhatsApp dan tidak pernah mengembalikan `complaint_notes`, `referral_file_path`, maupun nama lengkap wali/alamat ke klien publik.
2. **Keamanan Aplikasi:**
   - Seluruh trafik wajib melalui **HTTPS/TLS**.
   - *Rate-limiting* pada endpoint `POST /api/appointments`, `GET /api/appointments/status`, `POST /api/contact`, dan `POST /api/admin/login`.
   - Validasi input ketat di frontend & backend (schema validation seperti Zod) serta proteksi XSS pada editor artikel (sanitasi HTML output).
3. **Performa & SEO:**
   - Target waktu muat halaman publik (*LCP*) **< 2.5 detik** pada koneksi mobile 4G.
   - Optimasi gambar otomatis (format WebP/AVIF, responsive sizing) untuk seluruh foto galeri dan profil.
   - Sitemap XML dinamis (`/sitemap.xml`), `robots.txt`, dan metadata dinamis per halaman & artikel.
4. **Aksesibilitas & Mobile-First:**
   - Minimal 75% pengunjung orang tua diproyeksikan memakai smartphone; form registrasi dan tombol CTA wajib nyaman disentuh jari (*touch target* ≥ 44px) dengan kontras teks WCAG AA.

---

## 9. Rekomendasi Arsitektur Teknis & Tech Stack

| Lapisan | Rekomendasi Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Framework Fullstack** | **Next.js (App Router, TypeScript)** | Mendukung SSR/ISR untuk SEO halaman Artikel & Layanan, sekaligus API Routes / Server Actions untuk sistem antrian & panel admin dalam 1 codebase. |
| **Styling & UI** | **Tailwind CSS + shadcn/ui** | Cepat membangun desain hangat *sage green* & responsif mobile-first dengan komponen aksesibel (kalender, modal, accordion, tabel admin). |
| **Database & ORM** | **PostgreSQL + Prisma ORM** *(atau Supabase Postgres)* | Mendukung transaksi atomik (`SERIALIZABLE` / row-locking) untuk mencegah nomor antrian bentrok serta relasi kuat antar jadwal, praktisi, dan booking. |
| **Autentikasi Admin** | **Auth.js / Supabase Auth / Session Cookie JWT** | Mendukung RBAC (`SUPER_ADMIN`, `FRONT_DESK`, `EDITOR`) dan proteksi middleware `/admin/*`. |
| **File Storage** | **Supabase Storage / S3-Compatible (Public + Private Bucket)** | Bucket publik untuk foto Galeri/Artikel/Praktisi (via CDN), bucket privat untuk lampiran Surat Rujukan dengan *Signed URL*. |
| **Real-Time Live Queue** | **Polling teroptimasi (15 detik) atau Supabase Realtime** | Memastikan layar `/cek-antrian` dan `/admin` selalu sinkron menampilkan nomor yang sedang dilayani. |
| **Anti-Spam & Validasi** | **Zod + Cloudflare Turnstile (opsional) + Rate Limiter** | Mencegah bot spam mengisi kuota antrian atau form kontak. |

---

## 10. Roadmap Implementasi & Acceptance Criteria

### 10.1 Fase 1 — MVP Siap Operasional Klinik (Prioritas Rilis Awal)
1. **Fondasi & Desain System:** Setup project, skema database PostgreSQL, seed data awal (profil klinik, layanan/fasilitas referensi Klinik Pela 9, dan 11 foto dari folder `GAMBAR/`).
2. **Halaman Publik Lengkap:** Beranda, Tentang Kami (+ Tim Ahli), Layanan & Fasilitas, Galeri (filter + lightbox), Artikel (list + detail SEO), FAQs (kategori + accordion + search), dan Kontak (peta + form pesan).
3. **Sistem Registrasi & Cek Antrian:** Wizard `/registrasi` 5 langkah (Kontrol Dokter & Pilih Psikolog, opsi Rekomendasi Terdekat, kuota real-time H-30 s.d. Hari-H, upload rujukan privat, bukti kode booking + nomor antrian) dan `/cek-antrian` (pantau antrian live + batal mandiri H-3 jam).
4. **Panel Admin Operasional:** Login RBAC, Dashboard Ringkasan Hari Ini, Manajemen Antrian lengkap (`Terjadwal` s.d. `Selesai`/`Hold`/`No-Show`, input Walk-In, 1-Click WhatsApp, Export CSV/Excel), Manajemen Praktisi & Jadwal + *Schedule Override* (Cuti/Libur), CMS Konten (Artikel, Galeri, FAQ, Layanan, Profil), Inbox Kontak, dan Audit Log.

### 10.2 Fase 2 — Otomasi & Ekspansi (Pasca-Go-Live)
1. **Integrasi WhatsApp Gateway API Otomatis:** Pengiriman otomatis pesan konfirmasi setelah daftar, pengingat H-1 pagi, dan notifikasi saat antrian tinggal 2 nomor lagi.
2. **TV / Kiosk Queue Display (`/display-antrian`):** Tampilan layar penuh khusus monitor ruang tunggu klinik untuk memanggil nomor antrian secara visual + suara.
3. **Analitik & Laporan Lanjutan:** Grafik tren keluhan terbanyak, tingkat kehadiran (*show-up rate*), dan utilisasi jadwal per dokter/psikolog.
4. **Dukungan Multi-Cabang:** Aktivasi selector cabang pada halaman registrasi dan isolasi data admin per cabang menggunakan `branch_id` yang sudah disiapkan sejak Fase 1.

### 10.3 Kriteria Penerimaan Utama (*Definition of Done* MVP)
- [ ] Seluruh halaman publik (*Beranda, Tentang Kami, Layanan & Fasilitas, Galeri, Artikel, FAQs, Kontak, Registrasi, Cek Antrian*) dapat diakses responsif di desktop & mobile tanpa *broken layout*.
- [ ] Uji konkurensi: 2 pendaftaran simultan pada sesi terakhir yang tersisa 1 kuota hanya meloloskan 1 pendaftar dan menolak yang kedua dengan pesan jelas.
- [ ] Pasien dapat membatalkan antrian mandiri ≥ 3 jam sebelum sesi dan kuota sesi otomatis kembali tersedia; < 3 jam tombol batal terkunci dengan instruksi WhatsApp admin.
- [ ] Admin Resepsionis hanya bisa mengakses operasional antrian & pesan kontak, tidak bisa mengubah user/pengaturan Super Admin.
- [ ] Surat rujukan yang diunggah saat registrasi tidak bisa diakses lewat URL publik tanpa login Admin.
- [ ] Admin dapat menambah/mengubah Artikel, Galeri, FAQ, dan Jadwal Praktisi, dan perubahan langsung tampil di website publik.
