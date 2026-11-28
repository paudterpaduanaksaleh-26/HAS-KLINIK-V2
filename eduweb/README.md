# HAS Agung Sentosa — Website & Sistem Antrian Digital
### Klinik Tumbuh Kembang Anak

Website profil resmi sekaligus sistem registrasi antrian digital untuk **Klinik Tumbuh Kembang Anak HAS Agung Sentosa**, diadaptasi dari template EduWeb dengan mematuhi spesifikasi [PRD.md](../PRD.md) dan dipoles menggunakan panduan [Impeccable](../DESIGN.md).

---

## 🌿 Identitas Visual & Palet Warna
Sesuai dengan observasi interior klinik (`GAMBAR/`):
- **Primary Sage Green (`#5F806B` / `#435E4E`):** Warna utama penyembuhan yang sejuk dan menenangkan bagi anak dan orang tua.
- **Warm Oak Wood Accent (`#C89D6C` / `#A57947`):** Nuansa kayu hangat dan ramah anak.
- **Soft Cream Background (`#FAF7F2`):** Latar belakang bersih, ramah mata, dan nyaman dibaca di smartphone.
- **Warm Terracotta / Coral (`#E07A5F`):** Aksen ceria untuk badge dan penanda penting.
- **High Contrast Slate (`#243329` / `#4A5B50`):** Tipografi dengan kontras tinggi sesuai standar WCAG AA.

---

## 🚀 Fitur Unggulan

1. **Header & Navigasi Responsif:** Navigasi cepat dengan menu drawer mobile dan tombol aksi Cek Antrian & Daftar Antrian.
2. **Hero Section Informatif:** Menampilkan filosofi *"Small Steps, Big Progress"*, *"Sehat, Ceria, Tumbuh Bahagia"*, serta foto interior resepsionis resmi.
3. **4 Pilar Nilai Inti:** Tim Multidisiplin, Ruang Ramah Anak, Terindividualisasi, dan Deteksi Dini.
4. **Tentang Kami & Alur Layanan Terpadu:** Model alur klinis bertahap (Asesmen Awal → Rencana Program → Terapi Khusus → Evaluasi Berkala).
5. **Katalog Layanan & Filter Kategori:** Konsultasi Dokter Spesialis Anak, Psikologi Anak, Tes Kesiapan Sekolah, Terapi Wicara, dan Terapi Okupasi/Sensori Integrasi.
6. **Tim Dokter & Psikolog:** Profil lengkap dengan spesialisasi, tag fokus, hari praktik, dan tombol janji temu langsung.
7. **Galeri 11 Ruangan Aktual:** Foto beresolusi tinggi dari interior resmi klinik dengan filter kategori dan Lightbox Modal interaktif.
8. **Multi-Step Registration Wizard (`#registrasi`):**
   - Langkah 1: Kategori Layanan (Dokter vs Psikolog)
   - Langkah 2: Pilihan Tenaga Ahli & Sisa Kuota
   - Langkah 3: Kalender Kunjungan (H-0 s.d H+30) & Sesi Waktu
   - Langkah 4: Data Orang Tua, Data Anak (auto hitung usia), Checklist Keluhan, Upload Rujukan Opsional, dan Persetujuan Privasi (UU PDP)
   - Langkah 5: Penerbitan Bukti Booking instan dengan Kode Unik (`HAS-YYMMDD-XXX`), Nomor Antrian, tombol Cetak/PDF, dan konfirmasi WhatsApp.
9. **Pantau Antrian Live & Cek Status (`#antrian-live`):** Menampilkan monitor nomor antrian yang sedang dilayani saat ini secara real-time dan form pencarian status pribadi.
10. **Pojok Edukasi & Artikel:** Wawasan parenting dan deteksi dini tumbuh kembang.
11. **FAQ Interaktif:** Accordion tanya jawab dengan pencarian kata kunci instan.
12. **Kontak, Jam Buka & Peta Lokasi:** Informasi lengkap klinik, formulir pesan cepat, dan tombol Floating WhatsApp.

---

## 💻 Cara Menjalankan Secara Lokal

Buka file `index.html` langsung di browser, atau jalankan menggunakan local development server:

```bash
# Menggunakan Python
cd eduweb
python -m http.server 3000

# Atau menggunakan Node / npx serve
npx serve .
```

Akses website melalui browser di `http://localhost:3000`.
