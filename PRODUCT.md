# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

HTML5, Modern CSS (Custom Properties, Flexbox & CSS Grid, Mobile-First Responsive), Vanilla JavaScript (ES6+), IonIcons, Google Fonts (Plus Jakarta Sans & Outfit)

## Users

- **Orang Tua / Wali Anak (Bunda & Ayah):** Mengakses terutama via ponsel cerdas (mobile-first 75%+), mencari pemahaman keterlambatan atau tantangan tumbuh kembang anak, profil dokter spesialis dan psikolog anak, alur asesmen terpadu, serta sistem pendaftaran antrian mandiri yang jelas tanpa perlu menunggu balasan chat manual.
- **Resepsionis & Tim Front-Desk Klinik:** Mengelola registrasi pasien, memanggil antrian, dan memvalidasi kedatangan pasien.

## Product Purpose

Platform website profil resmi dan sistem antrian digital terpadu untuk **Klinik Tumbuh Kembang Anak HAS Agung Sentosa**. Memberikan edukasi kredibel dan menenangkan bagi orang tua, memfasilitasi registrasi konsultasi dokter dan psikolog secara online dengan nomor antrian instan, serta pemantauan antrian live hari ini.

## Positioning

Klinik Tumbuh Kembang Anak multidisiplin terpadu dengan lingkungan yang hangat, sejuk (*sage green interior*), ramah anak, dan penuh empati. Mengusung nilai: *"Small Steps, Big Progress"*, *"Sehat, Ceria, Tumbuh Bahagia"*, serta *"Kamu berharga, kamu didengar, kamu penting"*.

## Operating Context

- Digunakan oleh orang tua di rumah pada smartphone untuk mencari info dan mendaftar sesi konsultasi.
- Digunakan saat dalam perjalanan dan di ruang tunggu klinik untuk memantau pergerakan antrian live.

## Capabilities and Constraints

- **Halaman & Modul Publik:**
  1. Header Navigasi responsif dengan Mobile Drawer
  2. Hero Section dengan headline empatik, badge keunggulan, dan foto interior klinik asli
  3. 4 Pilar Keunggulan Pendekatan Terpadu (Multidisiplin, Ruang Terapi Nyaman, Terindividualisasi, Deteksi Dini)
  4. Layanan & Fasilitas Terpadu (Layanan Medis Dokter Spesialis Anak, Psikologi Anak & Remaja, Terapi Khusus Wicara/Okupasi/Sensori Integrasi/Perilaku)
  5. Tim Dokter, Psikolog & Terapis Lengkap dengan Jadwal Praktik
  6. Galeri Fasilitas Aktual 11 Ruangan dengan Filter Kategori & Lightbox Modal Interaktif
  7. Form Registrasi Antrian Multi-Step (Pilih Kategori, Pilih Praktisi, Kalender & Sesi Kuota Realtime, Data Wali & Anak, Bukti Kode Booking Unik)
  8. Cek Status & Pantau Antrian Live (Verifikasi Kode Booking + WA, Estimasi Giliran, Live Queue Monitor)
  9. Artikel Edukatif Parenting & Tumbuh Kembang
  10. FAQ Interaktif Accordion & Form Kontak + Peta Lokasi + WhatsApp Floating CTA
- **Kepatuhan Privasi (UU PDP):** Bukti antrian publik hanya menampilkan data non-sensitif (inisial anak, nomor antrian, status, dokter); catatan keluhan anak dilindungi.

## Brand Commitments

- **Nama Resmi:** HAS Agung Sentosa (Klinik Tumbuh Kembang Anak)
- **Palet Warna Interior Asli (dari `GAMBAR/`):**
  - *Primary Sage Green:* `#5F806B` / `#486753` / `#E8F0EB`
  - *Warm Oak / Wood Accent:* `#C89D6C` / `#B88954`
  - *Soft Cream / Off-White:* `#FAF7F2`
  - *Text Slate / Charcoal:* `#2D3748` / `#1A202C`
  - *Warm Coral / Terracotta Accent:* `#E07A5F`
- **Aset Visual Nyata:** 11 foto interior ruang tunggu, ruang konsultasi dokter, ruang psikolog, ruang terapi okupasi, dan ruang terapi wicara.

## Evidence on Hand

- `PRD.md` versi 1.0 (Website & Sistem Antrian Digital HAS Agung Sentosa)
- 11 foto interior resmi di folder `GAMBAR/` (telah disinkronkan ke `eduweb/assets/images/clinic/`)

## Product Principles

1. **Menenangkan & Penuh Empati:** Mengurangi stres orang tua dengan visual sage green yang teduh, bahasa yang santun, dan desain yang rapi tanpa kekacauan.
2. **Kejelasan & Kepastian:** Informasi dokter, jadwal praktik, sisa kuota, dan estimasi waktu giliran tersaji transparan.
3. **Mobile-First Ergonomis:** Tombol dan elemen interaktif dirancang nyaman untuk jempol tangan (touch target ≥ 44px) dengan kontras teks tinggi WCAG AA.
4. **Terpadu & Bertahap:** Mengedukasi orang tua bahwa penanganan anak dimulai dari asesmen dokter/psikolog sebelum masuk ke terapi spesifik.

## Accessibility & Inclusion

- Rasio kontras teks minimum 4.5:1 untuk teks normal dan 3:1 untuk teks besar sesuai standar WCAG AA.
- Form inputs memiliki label jelas, focus rings yang kontras, dan touch target luas.
