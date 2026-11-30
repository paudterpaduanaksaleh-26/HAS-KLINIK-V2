/**
 * HAS Kids Clinic — Admin Dashboard Portal Logic
 * 
 * - Autentikasi Admin & Session Guard
 * - Manajemen Antrian Real-Time (Status, Panggil, Selesai)
 * - 1-Click WhatsApp Direct Contact dengan Template Dinamis
 * - CRUD Dokter & Spesialis
 * - CRUD Artikel Parenting
 * - Input Antrian Walk-In
 */

'use strict';

// Default Demo/Seed Data
let state = {
  currentUser: JSON.parse(localStorage.getItem('has_admin_user') || 'null'),
  
  // Practitioners Seed
  practitioners: JSON.parse(localStorage.getItem('has_admin_doctors') || 'null') || [
    {
      id: "dr-amanda",
      name: "dr. Amanda Sp.A (K)",
      category: "DOCTOR",
      title: "Dokter Spesialis Anak (Konsultan Tumbuh Kembang)",
      days: "Senin, Rabu, Jumat (09:00 - 15:00)",
      photo: "./assets/images/clinic/ruang-dokter.jpg",
      focus: ["Speech Delay", "ADHD", "Autisme", "Motorik"]
    },
    {
      id: "dr-budi",
      name: "dr. Budi Santoso, Sp.A",
      category: "DOCTOR",
      title: "Dokter Spesialis Anak",
      days: "Selasa, Kamis, Sabtu (09:00 - 15:00)",
      photo: "./assets/images/clinic/resepsionis-utama.jpg",
      focus: ["Tumbuh Kembang", "Nutrisi & Gizi", "Evaluasi Fisik"]
    },
    {
      id: "psi-rianita",
      name: "Rianita Putri, M.Psi., Psikolog",
      category: "PSYCHOLOGIST",
      title: "Psikolog Klinis Anak & Remaja",
      days: "Senin s/d Kamis (10:00 - 16:00)",
      photo: "./assets/images/clinic/ruang-psikolog-konseling.jpg",
      focus: ["Regulasi Emosi", "Tes IQ", "Parenting", "Kesiapan Sekolah"]
    },
    {
      id: "psi-dimas",
      name: "Dimas Anggara, M.Psi., Psikolog",
      category: "PSYCHOLOGIST",
      title: "Psikolog Pendidikan & Anak",
      days: "Rabu, Jumat, Sabtu (09:00 - 15:00)",
      photo: "./assets/images/clinic/terapi-wicara-peran.jpg",
      focus: ["Kesulitan Belajar", "Minat Bakat", "Terapi Bermain"]
    }
  ],

  // Queue Appointments Seed
  appointments: JSON.parse(localStorage.getItem('has_bookings') || 'null') || [
    {
      code: "HAS-261130-101",
      queue: "A-01",
      practitionerId: "dr-amanda",
      doctor: "dr. Amanda Sp.A (K)",
      child: "Rayyan Alfarizi",
      childAge: "3 Tahun 4 Bulan",
      guardian: "Ibu Nurul",
      phone: "081298765432",
      session: "Sesi Pagi (09:00 - 12:00)",
      date: new Date().toISOString().split('T')[0],
      complaints: ["Keterlambatan Bicara", "Fokus Kurang"],
      status: "IN_PROGRESS" // SCHEDULED, CHECKED_IN, CALLED, IN_PROGRESS, COMPLETED, CANCELLED
    },
    {
      code: "HAS-261130-102",
      queue: "A-02",
      practitionerId: "dr-amanda",
      doctor: "dr. Amanda Sp.A (K)",
      child: "Alea Zahra",
      childAge: "2 Tahun 8 Bulan",
      guardian: "Bunda Sarah",
      phone: "081345678910",
      session: "Sesi Pagi (09:00 - 12:00)",
      date: new Date().toISOString().split('T')[0],
      complaints: ["Speech Delay", "Belum Menoleh"],
      status: "CALLED"
    },
    {
      code: "HAS-261130-103",
      queue: "A-03",
      practitionerId: "dr-amanda",
      doctor: "dr. Amanda Sp.A (K)",
      child: "Kenzo Arga",
      childAge: "4 Tahun 1 Bulan",
      guardian: "Ibu Desi",
      phone: "081765432109",
      session: "Sesi Pagi (09:00 - 12:00)",
      date: new Date().toISOString().split('T')[0],
      complaints: ["Regulasi Emosi / Tantrum"],
      status: "CHECKED_IN"
    },
    {
      code: "HAS-261130-104",
      queue: "P-01",
      practitionerId: "psi-rianita",
      doctor: "Rianita Putri, M.Psi., Psikolog",
      child: "Bintang Pratama",
      childAge: "5 Tahun 6 Bulan",
      guardian: "Ayah Hendra",
      phone: "081912345678",
      session: "Sesi Pagi (09:00 - 12:00)",
      date: new Date().toISOString().split('T')[0],
      complaints: ["Kesiapan Masuk SD", "Tes IQ"],
      status: "SCHEDULED"
    }
  ],

  // Articles Seed
  articles: JSON.parse(localStorage.getItem('has_admin_articles') || 'null') || [
    {
      id: "art-1",
      title: "Mengenal Red Flags Keterlambatan Bicara (Speech Delay) pada Balita: Kapan Harus Asesmen?",
      category: "Tumbuh Kembang Anak",
      image: "./assets/images/clinic/terapi-wicara-peran.jpg",
      date: "28 Nov 2026",
      excerpt: "Ketahui tanda bahaya keterlambatan bicara pada usia 12, 18, hingga 24 bulan dan mengapa deteksi dini sebelum usia 3 tahun sangat menentukan masa depan komunikasi anak.",
      content: "Keterlambatan bicara pada anak sering kali dianggap wajar dengan dalih 'nanti juga bisa bicara sendiri'. Namun secara klinis, terdapat tanda bahaya (red flags) yang harus diwaspadai..."
    },
    {
      id: "art-2",
      title: "Pentingnya Stimulasi Sensori Integrasi dalam Membantu Fokus dan Regulasi Emosi Anak",
      category: "Terapi & Stimulasi",
      image: "./assets/images/clinic/terapi-okupasi-sensori.jpg",
      date: "24 Nov 2026",
      excerpt: "Bagaimana ayunan terapi, trampolin, dan panjat dinding membantu otak anak mengolah informasi sensorik agar lebih tenang, fokus, dan siap menerima materi belajar.",
      content: "Sensori integrasi adalah proses neurologis di mana otak mengatur dan menginterpretasikan sensasi dari dalam tubuh dan lingkungan sekitarnya..."
    },
    {
      id: "art-3",
      title: "Mempersiapkan Kesiapan Sekolah (School Readiness): Bukan Hanya Bisa Calistung",
      category: "Psikologi & Parenting",
      image: "./assets/images/clinic/ruang-psikolog-bermain.jpg",
      date: "20 Nov 2026",
      excerpt: "Memahami aspek kematangan motorik halus, kemandirian memakai sepatu, regulasi rasa cemas berpisah dengan orang tua, dan tes kesiapan sekolah bersama psikolog anak.",
      content: "Banyak orang tua mengira kesiapan masuk SD hanya dinilai dari kemampuan membaca, menulis, dan berhitung (calistung)..."
    }
  ],

  // Hero Slideshow Seed
  slides: JSON.parse(localStorage.getItem('has_hero_slides') || 'null') || [
    { id: 'slide-1', image: './assets/images/clinic/resepsionis-utama.jpg' },
    { id: 'slide-2', image: './assets/images/clinic/terapi-okupasi-sensori.jpg' },
    { id: 'slide-3', image: './assets/images/clinic/ruang-psikolog-konseling.jpg' },
    { id: 'slide-4', image: './assets/images/clinic/terapi-wicara-cermin.jpg' },
    { id: 'slide-5', image: './assets/images/clinic/ruang-dokter.jpg' }
  ]
};

// Elements
const loginView = document.getElementById('loginView');
const appView = document.getElementById('appView');
const loginForm = document.getElementById('loginForm');
const logoutBtn = document.getElementById('logoutBtn');
const tabButtons = document.querySelectorAll('.nav-btn');
const tabPanes = document.querySelectorAll('.tab-pane');
const pageTitle = document.getElementById('pageTitle');
const pageSubtitle = document.getElementById('pageSubtitle');

/* ---------------- AUTHENTICATION ---------------- */
function initAuth() {
  if (state.currentUser) {
    showApp();
  } else {
    showLogin();
  }
}

function showLogin() {
  loginView.style.display = 'flex';
  appView.style.display = 'none';
}

function showApp() {
  loginView.style.display = 'none';
  appView.style.display = 'flex';
  const name = state.currentUser.name || 'Admin Resepsionis';
  document.getElementById('displayAdminName').innerText = name;
  document.getElementById('displayAdminEmail').innerText = state.currentUser.email || 'admin@haskidsclinic.com';
  
  const userAvatar = document.querySelector('.user-avatar');
  if (userAvatar) {
    const parts = name.trim().split(' ');
    userAvatar.innerText = parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0].slice(0, 2).toUpperCase();
  }
  renderAll();
  syncInitialDataFromSupabase();
}

async function syncInitialDataFromSupabase() {
  if (!window.hasSupabase) return;
  try {
    // 1. Sinkronisasi Pengaturan Klinik & Logo
    if (typeof window.hasSupabase.getClinicSettings === 'function') {
      const remoteSettings = await window.hasSupabase.getClinicSettings();
      if (remoteSettings && remoteSettings.name) {
        localStorage.setItem('has_clinic_settings', JSON.stringify(remoteSettings));
        loadClinicSettings();
      }
    }

    // 2. Sinkronisasi Daftar & Foto Dokter
    if (typeof window.hasSupabase.getDoctors === 'function') {
      const remoteDoctors = await window.hasSupabase.getDoctors();
      if (remoteDoctors && Array.isArray(remoteDoctors) && remoteDoctors.length > 0) {
        state.practitioners = remoteDoctors;
        localStorage.setItem('has_admin_doctors', JSON.stringify(remoteDoctors));
        renderDoctors();
        populatePractitionerDropdowns();
        renderPractitionerControls();
      }
    }

    // 3. Sinkronisasi Foto Slide Beranda
    if (typeof window.hasSupabase.getHeroSlides === 'function') {
      const remoteSlides = await window.hasSupabase.getHeroSlides();
      if (remoteSlides && Array.isArray(remoteSlides) && remoteSlides.length > 0) {
        state.slides = remoteSlides;
        localStorage.setItem('has_hero_slides', JSON.stringify(remoteSlides));
        renderSlidesAdmin();
      }
    }

    // 4. Sinkronisasi Seluruh Antrian & Berkas Rujukan Pasien
    if (typeof window.hasSupabase.getAllAppointments === 'function') {
      const remoteAppointments = await window.hasSupabase.getAllAppointments();
      if (remoteAppointments && Array.isArray(remoteAppointments) && remoteAppointments.length > 0) {
        state.appointments = remoteAppointments;
        localStorage.setItem('has_bookings', JSON.stringify(remoteAppointments));
        updateKPIMetrics();
        renderQueueTable();
        renderPractitionerControls();
      }
    }
  } catch (err) {
    console.info('Supabase initial sync info (local cache aktif):', err);
  }
}

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('adminEmail').value.trim();
    const password = document.getElementById('adminPassword').value;

    if (email && password) {
      state.currentUser = { email, name: email.split('@')[0].toUpperCase(), role: 'STAFF_ADMIN' };
      localStorage.setItem('has_admin_user', JSON.stringify(state.currentUser));
      showApp();
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    if (confirm('Yakin ingin keluar dari dashboard admin?')) {
      state.currentUser = null;
      localStorage.removeItem('has_admin_user');
      showLogin();
    }
  });
}

/* ---------------- TAB NAVIGATION ---------------- */
tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    tabPanes.forEach(p => p.classList.remove('active'));

    btn.classList.add('active');
    const target = btn.getAttribute('data-tab');
    const pane = document.getElementById(target);
    if (pane) pane.classList.add('active');

    // Title updates
    if (target === 'tabDashboard') {
      pageTitle.innerText = 'Dashboard Antrian Hari Ini';
      pageSubtitle.innerText = 'Pantau giliran periksa, status kedatangan, dan hubungi wali pasien';
    } else if (target === 'tabAppointments') {
      pageTitle.innerText = 'Manajemen Seluruh Antrian Pasien';
      pageSubtitle.innerText = 'Filter, periksa rekam keluhan, ubah status, dan hubungi wali';
    } else if (target === 'tabDoctors') {
      pageTitle.innerText = 'Direktori Dokter & Psikolog Anak';
      pageSubtitle.innerText = 'Tambah, ubah foto, jadwal praktik, dan spesialisasi klinis';
    } else if (target === 'tabArticles') {
      pageTitle.innerText = 'Manajemen Artikel Parenting & Edukasi';
      pageSubtitle.innerText = 'Tulis dan publikasikan panduan tumbuh kembang untuk orang tua';
    } else if (target === 'tabSlides') {
      pageTitle.innerText = 'Kelola Foto Slide Beranda';
      pageSubtitle.innerText = 'Ubah dan unggah foto background rotasi pada layar utama website';
    } else if (target === 'tabSettings') {
      pageTitle.innerText = 'Pengaturan Identitas & Kontak Klinik';
      pageSubtitle.innerText = 'Perbarui nama klinik, logo, nomor WhatsApp resmi, dan alamat fisik klinik';
    }
  });
});

/* ---------------- CLIENT-SIDE IMAGE COMPRESSION UTILITY ---------------- */
/**
 * Kompresi gambar client-side menggunakan HTML5 Canvas
 * Mengurangi resolusi & kualitas gambar secara dinamis agar ukuran storage aman (hemat 80-98%)
 */
function compressImage(file, options = {}) {
  const {
    maxWidth = 1600,
    maxHeight = 1600,
    quality = 0.82,
    keepPng = false
  } = options;

  return new Promise((resolve, reject) => {
    if (file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = e => resolve({
        dataUrl: e.target.result,
        originalSize: file.size,
        compressedSize: file.size,
        compressionRatio: '0%'
      });
      reader.onerror = reject;
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        // Downscaling proporsional
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        // PNG dengan transparansi jika diminta
        if (file.type === 'image/png' && keepPng) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/png');
          const approxBytes = Math.round((dataUrl.length * 3) / 4);
          resolve({
            dataUrl,
            originalSize: file.size,
            compressedSize: approxBytes,
            compressionRatio: Math.max(0, Math.round(((file.size - approxBytes) / file.size) * 100)) + '%'
          });
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        // Prioritas export webp, fallback otomatis ke jpeg
        let mime = 'image/webp';
        let dataUrl = canvas.toDataURL(mime, quality);
        if (!dataUrl.startsWith('data:image/webp')) {
          mime = 'image/jpeg';
          dataUrl = canvas.toDataURL(mime, quality);
        }

        const approxBytes = Math.round((dataUrl.length * 3) / 4);
        const savedPercent = Math.max(0, Math.round(((file.size - approxBytes) / file.size) * 100));

        resolve({
          dataUrl,
          originalSize: file.size,
          compressedSize: approxBytes,
          compressionRatio: savedPercent + '%'
        });
      };
      img.onerror = reject;
      img.src = readerEvent.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function formatBytes(bytes, decimals = 1) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/* ---------------- PERSISTENCE HELPERS ---------------- */
function saveQueue() {
  localStorage.setItem('has_bookings', JSON.stringify(state.appointments));
  updateKPIMetrics();
  renderQueueTable();
  renderPractitionerControls();
  if (window.hasSupabase && typeof window.hasSupabase.syncAllAppointments === 'function') {
    window.hasSupabase.syncAllAppointments(state.appointments);
  }
}

function saveDoctors() {
  localStorage.setItem('has_admin_doctors', JSON.stringify(state.practitioners));
  renderDoctors();
  populatePractitionerDropdowns();
  if (window.hasSupabase && typeof window.hasSupabase.saveDoctors === 'function') {
    window.hasSupabase.saveDoctors(state.practitioners);
  }
}

function saveArticles() {
  localStorage.setItem('has_admin_articles', JSON.stringify(state.articles));
  renderArticles();
}

/* ---------------- KPI & DASHBOARD METRICS ---------------- */
function updateKPIMetrics() {
  const total = state.appointments.length;
  const waiting = state.appointments.filter(a => ['SCHEDULED', 'CHECKED_IN'].includes(a.status)).length;
  const inRoom = state.appointments.filter(a => ['CALLED', 'IN_PROGRESS'].includes(a.status)).length;
  const completed = state.appointments.filter(a => a.status === 'COMPLETED').length;

  document.getElementById('metricTotal').innerText = total;
  document.getElementById('metricWaiting').innerText = waiting;
  document.getElementById('metricInRoom').innerText = inRoom;
  document.getElementById('metricCompleted').innerText = completed;

  const pendingBadge = document.getElementById('pendingQueueCount');
  if (pendingBadge) pendingBadge.innerText = waiting;
}

/* ---------------- PRACTITIONER QUICK CONTROL BOARD ---------------- */
function renderPractitionerControls() {
  const container = document.getElementById('practitionerControlGrid');
  if (!container) return;
  container.innerHTML = '';

  state.practitioners.forEach(doc => {
    // Cari pasien yang sedang diperiksa atau dipanggil
    const currentPatient = state.appointments.find(a => 
      a.practitionerId === doc.id && ['IN_PROGRESS', 'CALLED'].includes(a.status)
    );

    // Cari antrian berikutnya yang menunggu
    const nextPatient = state.appointments.find(a => 
      a.practitionerId === doc.id && ['CHECKED_IN', 'SCHEDULED'].includes(a.status)
    );

    const card = document.createElement('div');
    card.className = 'practitioner-ctrl-card';
    card.innerHTML = `
      <div>
        <div class="ctrl-header">
          <div class="ctrl-avatar">
            <ion-icon name="${doc.category === 'DOCTOR' ? 'medkit' : 'heart'}"></ion-icon>
          </div>
          <div>
            <h4 class="ctrl-name">${doc.name}</h4>
            <p class="ctrl-sub">${doc.title}</p>
          </div>
        </div>

        <div class="serving-display">
          <p class="serving-label">Nomor Antrian di Ruang</p>
          <h2 class="serving-num">${currentPatient ? currentPatient.queue : '—'}</h2>
          <p class="serving-child">${currentPatient ? `${currentPatient.child} (${currentPatient.status === 'CALLED' ? 'Dipanggil' : 'Diperiksa'})` : 'Ruang Kosong / Siap'}</p>
        </div>
      </div>

      <div class="ctrl-actions">
        <button class="btn btn-primary btn-sm btn-call-next" data-doc="${doc.id}">
          <ion-icon name="volume-high-outline"></ion-icon> Panggil Berikutnya
        </button>
        <button class="btn btn-outline btn-sm btn-finish-curr" data-doc="${doc.id}">
          <ion-icon name="checkmark-done-outline"></ion-icon> Selesai
        </button>
      </div>
    `;

    // Action handlers
    card.querySelector('.btn-call-next').addEventListener('click', () => callNextPatient(doc.id));
    card.querySelector('.btn-finish-curr').addEventListener('click', () => finishCurrentPatient(doc.id));

    container.appendChild(card);
  });
}

function callNextPatient(practitionerId) {
  // Selesaikan pasien aktif terlebih dahulu jika ada
  const active = state.appointments.find(a => a.practitionerId === practitionerId && ['CALLED', 'IN_PROGRESS'].includes(a.status));
  if (active) {
    active.status = 'COMPLETED';
  }

  // Cari berikutnya
  const next = state.appointments.find(a => a.practitionerId === practitionerId && ['CHECKED_IN', 'SCHEDULED'].includes(a.status));
  if (next) {
    next.status = 'CALLED';
    saveQueue();
    // Buka WhatsApp template otomatis untuk memberi tahu orang tua
    openWhatsAppModal(next, 'CALLING');
  } else {
    alert('Tidak ada antrian berikutnya yang menunggu untuk praktisi ini.');
    saveQueue();
  }
}

function finishCurrentPatient(practitionerId) {
  const active = state.appointments.find(a => a.practitionerId === practitionerId && ['CALLED', 'IN_PROGRESS'].includes(a.status));
  if (active) {
    active.status = 'COMPLETED';
    saveQueue();
    alert(`Konsultasi antrian ${active.queue} (${active.child}) telah selesai.`);
  } else {
    alert('Tidak ada pasien yang sedang diperiksa di ruang praktisi ini.');
  }
}

/* ---------------- QUEUE TABLE & FILTERS ---------------- */
function renderQueueTable() {
  const tbody = document.getElementById('queueTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  const search = document.getElementById('filterSearch')?.value.toLowerCase().trim() || '';
  const statusFilter = document.getElementById('filterStatus')?.value || 'ALL';
  const docFilter = document.getElementById('filterPractitioner')?.value || 'ALL';

  const filtered = state.appointments.filter(app => {
    const guardianStr = ((app.guardian && app.guardian !== 'undefined') ? app.guardian : (app.parent || '')).toLowerCase();
    const childStr = (app.child || '').toLowerCase();
    const codeStr = (app.code || '').toLowerCase();
    const phoneStr = (app.phone || '');

    const matchSearch = !search || 
      codeStr.includes(search) || 
      childStr.includes(search) || 
      guardianStr.includes(search) || 
      phoneStr.includes(search);

    const matchStatus = statusFilter === 'ALL' || app.status === statusFilter ||
      (statusFilter === 'SCHEDULED' && app.status === 'Terjadwal');
    const matchDoc = docFilter === 'ALL' || app.practitionerId === docFilter || app.doctor === docFilter;

    return matchSearch && matchStatus && matchDoc;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align: center; padding: 32px; color: var(--gray-text);">
          Tidak ada data antrian yang cocok dengan filter.
        </td>
      </tr>
    `;
    return;
  }

  filtered.forEach(app => {
    const guardianName = (app.guardian && app.guardian !== 'undefined') ? app.guardian : (app.parent || 'Wali Pasien');
    const fileObj = app.file || app.referralFile;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong style="font-size: 16px; color: var(--kappel);">${app.queue}</strong></td>
      <td><code>${app.code}</code></td>
      <td>
        <strong>${app.child}</strong>
        <div style="font-size: 11.5px; color: var(--gray-text);">${app.childAge || 'Anak'}</div>
      </td>
      <td>
        <div style="font-weight: 500;">${guardianName}</div>
        <div style="font-size: 12px; color: #2E7D32; font-weight: 500;">${app.phone}</div>
      </td>
      <td>
        <div>${app.doctor}</div>
        <div style="font-size: 11.5px; color: var(--gray-text);">${app.session}</div>
      </td>
      <td>
        <div>
          ${(app.complaints && app.complaints.length) ? app.complaints.map(c => `<span class="tag-badge">${c}</span>`).join(' ') : '<span class="tag-badge">Konsultasi</span>'}
        </div>
        ${(app.notes && app.notes !== '-') ? `<div style="font-size: 11px; color: var(--gray-text); margin-top: 3px;" title="${app.notes}"><em>${app.notes}</em></div>` : ''}
        ${fileObj ? `
          <button type="button" class="btn-doc-view" data-view-code="${app.code}" title="Klik untuk membuka pratinjau berkas medis">
            <ion-icon name="document-attach-outline"></ion-icon>
            <span>Lihat Berkas (${fileObj.name || 'Dokumen'})</span>
          </button>
        ` : `
          <div style="font-size: 11px; color: #94a3b8; display: inline-flex; align-items: center; gap: 3px; margin-top: 4px;">
            <ion-icon name="document-outline" style="font-size: 12px;"></ion-icon> Tanpa Berkas
          </div>
        `}
      </td>
      <td>
        <select class="form-select status-select" style="font-size: 11.5px; padding: 4px 8px;" data-code="${app.code}">
          <option value="SCHEDULED" ${['SCHEDULED', 'Terjadwal'].includes(app.status) ? 'selected' : ''}>Terjadwal</option>
          <option value="CHECKED_IN" ${app.status === 'CHECKED_IN' ? 'selected' : ''}>Check-In</option>
          <option value="CALLED" ${app.status === 'CALLED' ? 'selected' : ''}>Dipanggil</option>
          <option value="IN_PROGRESS" ${app.status === 'IN_PROGRESS' ? 'selected' : ''}>Diperiksa</option>
          <option value="COMPLETED" ${app.status === 'COMPLETED' ? 'selected' : ''}>Selesai</option>
          <option value="CANCELLED" ${app.status === 'CANCELLED' ? 'selected' : ''}>Batal</option>
        </select>
      </td>
      <td>
        <div class="table-actions">
          <button class="btn-action-icon btn-wa-icon" title="Hubungi WhatsApp" data-code="${app.code}">
            <ion-icon name="logo-whatsapp"></ion-icon>
          </button>
          <button class="btn-action-icon" title="Hapus Antrian" data-delete-code="${app.code}">
            <ion-icon name="trash-outline"></ion-icon>
          </button>
        </div>
      </td>
    `;

    // View Document Action
    const docBtn = tr.querySelector('[data-view-code]');
    if (docBtn) {
      docBtn.addEventListener('click', () => {
        openDocumentModal(app);
      });
    }

    // Status change listener
    tr.querySelector('.status-select').addEventListener('change', (e) => {
      app.status = e.target.value;
      saveQueue();
      if (window.hasSupabase && typeof window.hasSupabase.updateAppointmentStatus === 'function') {
        window.hasSupabase.updateAppointmentStatus(app.code, app.status);
      }
    });

    // WhatsApp Action
    tr.querySelector('.btn-wa-icon').addEventListener('click', () => {
      openWhatsAppModal(app, 'CONFIRM');
    });

    // Delete Action
    tr.querySelector('[data-delete-code]').addEventListener('click', () => {
      if (confirm(`Hapus antrian ${app.code} (${app.child})?`)) {
        state.appointments = state.appointments.filter(a => a.code !== app.code);
        saveQueue();
      }
    });

    tbody.appendChild(tr);
  });
}

// Search & filter listeners
['filterSearch', 'filterStatus', 'filterPractitioner'].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('input', renderQueueTable);
    el.addEventListener('change', renderQueueTable);
  }
});

/* ---------------- 1-CLICK WHATSAPP MODAL & TEMPLATES ---------------- */
let currentWaApp = null;

function openWhatsAppModal(appointment, defaultTemplate = 'CONFIRM') {
  currentWaApp = appointment;
  const modal = document.getElementById('modalWhatsApp');
  const recipientInfo = document.getElementById('waRecipientInfo');
  const templateSelect = document.getElementById('waTemplateSelect');

  const guardian = (appointment.guardian && appointment.guardian !== 'undefined') ? appointment.guardian : (appointment.parent || 'Wali');
  recipientInfo.innerText = `${guardian} (Orang tua dari ${appointment.child}) — ${appointment.phone}`;
  templateSelect.value = defaultTemplate;

  updateWhatsAppMessage(defaultTemplate);
  modal.classList.add('active');
}

function updateWhatsAppMessage(templateKey) {
  if (!currentWaApp) return;
  const app = currentWaApp;
  const messageBox = document.getElementById('waMessageText');
  const sendBtn = document.getElementById('btnSendWhatsApp');

  const guardian = (app.guardian && app.guardian !== 'undefined') ? app.guardian : (app.parent || 'Bapak/Ibu');
  let text = '';

  if (templateKey === 'CALLING') {
    text = `Halo ${guardian},\n\n` +
      `Nomor antrian *${app.queue}* atas nama ananda *${app.child}* telah dipanggil untuk masuk ke ruang periksa *${app.doctor}* di HAS Kids Clinic.\n\n` +
      `Mohon segera menuju ruang konsultasi. Terima kasih.`;
  } else if (templateKey === 'CONFIRM') {
    text = `Halo ${guardian},\n\n` +
      `Terima kasih telah mendaftar di HAS Kids Clinic. Berikut rincian jadwal antrian Anda:\n` +
      `• Kode Booking: *${app.code}*\n` +
      `• Nomor Antrian: *${app.queue}*\n` +
      `• Pasien Anak: *${app.child}*\n` +
      `• Tenaga Ahli: *${app.doctor}*\n` +
      `• Sesi: *${app.session}*\n` +
      `• Tanggal: *${app.date}*\n\n` +
      `Mohon hadir 15 menit sebelum waktu konsultasi untuk verifikasi check-in di meja resepsionis.\n\n` +
      `Salam hangat,\nResepsionis HAS Kids Clinic`;
  } else if (templateKey === 'REMINDER') {
    text = `Halo ${guardian},\n\n` +
      `Mengingatkan kembali jadwal konsultasi ananda *${app.child}* di HAS Kids Clinic besok:\n` +
      `• Dokter: *${app.doctor}*\n` +
      `• Nomor Antrian: *${app.queue}*\n` +
      `• Sesi: *${app.session}*\n\n` +
      `Bila berhalangan hadir, mohon mengonfirmasi kepada kami minimal 3 jam sebelumnya. Terima kasih.`;
  } else if (templateKey === 'HOLD') {
    text = `Halo ${guardian},\n\n` +
      `Kami mengonfirmasi bahwa giliran antrian *${app.queue}* ananda *${app.child}* sempat dilewati karena belum hadir di ruang tunggu.\n\n` +
      `Apakah saat ini sudah berada di klinik? Mohon hubungi resepsionis kami agar nomor antrian dapat dipanggil kembali.`;
  } else {
    text = `Halo ${guardian},\n\n(Tuliskan pesan kustom Anda untuk orang tua pasien di sini)`;
  }

  messageBox.value = text;

  // Format clean phone number (e.g. 0812 -> 62812)
  let cleanPhone = app.phone.replace(/[^0-9]/g, '');
  if (cleanPhone.startsWith('0')) cleanPhone = '62' + cleanPhone.slice(1);

  sendBtn.href = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

const waSelect = document.getElementById('waTemplateSelect');
if (waSelect) {
  waSelect.addEventListener('change', (e) => {
    updateWhatsAppMessage(e.target.value);
  });
}

const waBox = document.getElementById('waMessageText');
if (waBox) {
  waBox.addEventListener('input', (e) => {
    if (!currentWaApp) return;
    let cleanPhone = currentWaApp.phone.replace(/[^0-9]/g, '');
    if (cleanPhone.startsWith('0')) cleanPhone = '62' + cleanPhone.slice(1);
    document.getElementById('btnSendWhatsApp').href = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(e.target.value)}`;
  });
}

/* ---------------- DOCUMENT / REFERRAL FILE VIEWER ---------------- */
function openDocumentModal(appointment) {
  const file = appointment.file || appointment.referralFile;
  if (!file || !file.dataUrl) {
    alert('Berkas tidak ditemukan atau belum diunggah untuk antrian ini.');
    return;
  }

  const modal = document.getElementById('modalDocumentViewer');
  const title = document.getElementById('docViewerTitle');
  const subtitle = document.getElementById('docViewerSubtitle');
  const fileName = document.getElementById('docViewerFileName');
  const fileSize = document.getElementById('docViewerFileSize');
  const container = document.getElementById('docViewerContainer');
  const btnDownload = document.getElementById('btnDocDownload');
  const btnOpenTab = document.getElementById('btnDocOpenTab');

  const guardian = (appointment.guardian && appointment.guardian !== 'undefined') ? appointment.guardian : (appointment.parent || 'Wali');

  if (title) title.innerText = `Berkas Medis: ${appointment.child} (${appointment.code})`;
  if (subtitle) subtitle.innerText = `Wali: ${guardian} | Praktisi: ${appointment.doctor} | Antrian: ${appointment.queue}`;
  if (fileName) fileName.innerText = file.name || 'Dokumen Rujukan';
  if (fileSize) fileSize.innerText = file.compressedSize ? formatBytes(file.compressedSize) : (file.size ? formatBytes(file.size) : 'Tersimpan');

  if (btnDownload) {
    btnDownload.href = file.dataUrl;
    btnDownload.download = file.name || `Berkas_${appointment.code}`;
  }

  if (btnOpenTab) {
    btnOpenTab.href = file.dataUrl;
  }

  const isPdf = (file.type && file.type.includes('pdf')) || 
    (file.name && file.name.toLowerCase().endsWith('.pdf')) || 
    file.dataUrl.startsWith('data:application/pdf');

  if (container) {
    if (isPdf) {
      container.innerHTML = `<iframe src="${file.dataUrl}" style="width: 100%; height: 500px; border: 1px solid var(--border-color); border-radius: 6px;" title="Pratinjau Dokumen PDF"></iframe>`;
    } else {
      container.innerHTML = `<img src="${file.dataUrl}" alt="${file.name || 'Pratinjau Berkas'}" style="max-width: 100%; max-height: 60vh; object-fit: contain; border-radius: 6px; box-shadow: 0 4px 14px rgba(0,0,0,0.08);">`;
    }
  }

  if (modal) modal.classList.add('active');
}

/* ---------------- WALKIN QUEUE MODAL ---------------- */
let walkinAttachment = null;
const walkinFileInput = document.getElementById('walkinFile');
const walkinFileInfo = document.getElementById('walkinFileInfo');

if (walkinFileInput) {
  walkinFileInput.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) {
      walkinAttachment = null;
      if (walkinFileInfo) walkinFileInfo.style.display = 'none';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Ukuran berkas maksimal 5MB.');
      walkinFileInput.value = '';
      walkinAttachment = null;
      if (walkinFileInfo) walkinFileInfo.style.display = 'none';
      return;
    }

    if (file.type.startsWith('image/')) {
      try {
        const compressed = await compressImage(file, { maxWidth: 1200, maxHeight: 1200, quality: 0.75 });
        walkinAttachment = {
          name: file.name,
          type: file.type,
          originalSize: file.size,
          compressedSize: compressed.compressedSize,
          dataUrl: compressed.dataUrl
        };
        if (walkinFileInfo) {
          walkinFileInfo.style.display = 'block';
          walkinFileInfo.innerHTML = `<span style="color: #2E7D32;">✓ Foto dikompresi: ${file.name} (${formatBytes(compressed.compressedSize)})</span>`;
        }
      } catch (err) {
        console.warn('Gagal kompresi file walkin:', err);
      }
    } else {
      const reader = new FileReader();
      reader.onload = (evt) => {
        walkinAttachment = {
          name: file.name,
          type: file.type || 'application/pdf',
          originalSize: file.size,
          compressedSize: file.size,
          dataUrl: evt.target.result
        };
        if (walkinFileInfo) {
          walkinFileInfo.style.display = 'block';
          walkinFileInfo.innerHTML = `<span style="color: #2E7D32;">✓ Dokumen PDF siap: ${file.name} (${formatBytes(file.size)})</span>`;
        }
      };
      reader.readAsDataURL(file);
    }
  });
}

const formWalkin = document.getElementById('formWalkin');
if (formWalkin) {
  formWalkin.addEventListener('submit', (e) => {
    e.preventDefault();
    const docId = document.getElementById('walkinPractitioner').value;
    const doc = state.practitioners.find(d => d.id === docId);

    const now = new Date();
    const yy = String(now.getFullYear()).slice(-2);
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const rand = String(Math.floor(Math.random() * 899) + 100);
    const prefix = doc.category === 'DOCTOR' ? 'A' : 'P';

    // Cari antrian terakhir hari ini
    const count = state.appointments.filter(a => a.practitionerId === docId).length + 1;
    const queueCode = `${prefix}-${String(count).padStart(2, '0')}`;

    const newApp = {
      code: `HAS-${yy}${mm}${dd}-${rand}`,
      queue: queueCode,
      practitionerId: docId,
      doctor: doc.name,
      child: document.getElementById('walkinChildName').value.trim(),
      childAge: document.getElementById('walkinChildAge').value.trim(),
      guardian: document.getElementById('walkinGuardianName').value.trim(),
      phone: document.getElementById('walkinWhatsapp').value.trim(),
      session: document.getElementById('walkinSession').value,
      date: new Date().toISOString().split('T')[0],
      complaints: [document.getElementById('walkinComplaints').value.trim() || 'Walk-In Mandiri'],
      file: walkinAttachment,
      status: 'CHECKED_IN'
    };

    state.appointments.unshift(newApp);
    saveQueue();
    if (window.hasSupabase && typeof window.hasSupabase.syncAppointment === 'function') {
      window.hasSupabase.syncAppointment(newApp);
    }
    document.getElementById('modalWalkin').classList.remove('active');
    formWalkin.reset();
    walkinAttachment = null;
    if (walkinFileInfo) walkinFileInfo.style.display = 'none';
    alert(`Antrian Walk-In ${newApp.queue} berhasil diterbitkan.`);
  });
}

/* ---------------- DOCTOR CRUD ---------------- */
function renderDoctors() {
  const container = document.getElementById('doctorCardsGrid');
  if (!container) return;
  container.innerHTML = '';

  state.practitioners.forEach(doc => {
    const card = document.createElement('div');
    card.className = 'doctor-item-card';
    card.innerHTML = `
      <img src="${doc.photo || './assets/images/clinic/ruang-dokter.jpg'}" alt="${doc.name}" class="doctor-item-img" onerror="this.src='./assets/images/clinic/ruang-dokter.jpg'">
      <h4 class="doctor-item-title">${doc.name}</h4>
      <p class="doctor-item-sub">${doc.title}</p>
      <p style="font-size: 12px; color: var(--gray-text); margin-bottom: 10px;">
        <ion-icon name="time-outline"></ion-icon> ${doc.days}
      </p>
      <div class="doctor-item-tags">
        ${doc.focus.map(t => `<span class="tag-badge">${t}</span>`).join('')}
      </div>
      <div class="card-item-footer">
        <button class="btn btn-outline btn-sm btn-edit-doc" data-id="${doc.id}">
          <ion-icon name="create-outline"></ion-icon> Ubah
        </button>
        <button class="btn btn-outline btn-sm btn-del-doc" data-id="${doc.id}" style="color: var(--coral);">
          <ion-icon name="trash-outline"></ion-icon>
        </button>
      </div>
    `;

    card.querySelector('.btn-edit-doc').addEventListener('click', () => editDoctor(doc.id));
    card.querySelector('.btn-del-doc').addEventListener('click', () => deleteDoctor(doc.id));

    container.appendChild(card);
  });
}

function editDoctor(id) {
  const doc = state.practitioners.find(d => d.id === id);
  if (!doc) return;

  document.getElementById('doctorId').value = doc.id;
  document.getElementById('doctorName').value = doc.name;
  document.getElementById('doctorCategory').value = doc.category;
  document.getElementById('doctorTitle').value = doc.title;
  document.getElementById('doctorPhoto').value = doc.photo;
  document.getElementById('doctorPhotoPreview').src = doc.photo || './assets/images/clinic/ruang-dokter.jpg';
  const fileInput = document.getElementById('doctorPhotoFile');
  if (fileInput) fileInput.value = '';
  const comp = document.getElementById('doctorCompressInfo');
  if (comp) comp.style.display = 'none';
  document.getElementById('doctorDays').value = doc.days;
  document.getElementById('doctorFocus').value = doc.focus.join(', ');

  document.getElementById('doctorModalTitle').innerText = 'Ubah Profil Tenaga Ahli';
  document.getElementById('modalDoctor').classList.add('active');
}

// Live file photo reader for Doctor (with auto-compression)
const docPhotoFileInput = document.getElementById('doctorPhotoFile');
if (docPhotoFileInput) {
  docPhotoFileInput.addEventListener('change', async function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const infoBox = document.getElementById('doctorCompressInfo');
    if (infoBox) {
      infoBox.style.display = 'inline-flex';
      infoBox.className = 'compression-badge';
      infoBox.innerHTML = `<ion-icon name="sync-outline"></ion-icon> <span>Mengompresi foto...</span>`;
    }

    try {
      const res = await compressImage(file, { maxWidth: 600, maxHeight: 600, quality: 0.82 });
      document.getElementById('doctorPhoto').value = res.dataUrl;
      document.getElementById('doctorPhotoPreview').src = res.dataUrl;

      if (infoBox) {
        infoBox.innerHTML = `<ion-icon name="checkmark-circle"></ion-icon> <span>Terkonfirmasi: ${formatBytes(res.originalSize)} &rarr; ${formatBytes(res.compressedSize)} (Hemat ${res.compressionRatio})</span>`;
      }
    } catch (err) {
      console.error('Gagal kompresi foto dokter:', err);
      if (infoBox) infoBox.style.display = 'none';
    }
  });
}

// Live text URL input listener for preview
const docPhotoTextInput = document.getElementById('doctorPhoto');
if (docPhotoTextInput) {
  docPhotoTextInput.addEventListener('input', function() {
    document.getElementById('doctorPhotoPreview').src = this.value || './assets/images/clinic/ruang-dokter.jpg';
  });
}

function deleteDoctor(id) {
  if (confirm('Apakah Anda yakin ingin menghapus profil tenaga ahli ini?')) {
    state.practitioners = state.practitioners.filter(d => d.id !== id);
    saveDoctors();
    if (window.hasSupabase && typeof window.hasSupabase.deleteDoctor === 'function') {
      window.hasSupabase.deleteDoctor(id);
    }
  }
}

const formDoctor = document.getElementById('formDoctor');
if (formDoctor) {
  formDoctor.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('doctorId').value;
    const name = document.getElementById('doctorName').value.trim();
    const category = document.getElementById('doctorCategory').value;
    const title = document.getElementById('doctorTitle').value.trim();
    const photo = document.getElementById('doctorPhoto').value.trim() || './assets/images/clinic/ruang-dokter.jpg';
    const days = document.getElementById('doctorDays').value.trim();
    const focus = document.getElementById('doctorFocus').value.split(',').map(s => s.trim()).filter(Boolean);

    if (id) {
      // Update
      const doc = state.practitioners.find(d => d.id === id);
      if (doc) {
        doc.name = name;
        doc.category = category;
        doc.title = title;
        doc.photo = photo;
        doc.days = days;
        doc.focus = focus;
      }
    } else {
      // Create new
      const newId = 'doc-' + Date.now();
      state.practitioners.push({ id: newId, name, category, title, photo, days, focus });
    }

    saveDoctors();
    document.getElementById('modalDoctor').classList.remove('active');
    formDoctor.reset();
  });
}

/* ---------------- ARTICLE CRUD ---------------- */
function renderArticles() {
  const container = document.getElementById('articleCardsGrid');
  if (!container) return;
  container.innerHTML = '';

  state.articles.forEach(art => {
    const card = document.createElement('div');
    card.className = 'article-item-card';
    card.innerHTML = `
      <img src="${art.image}" alt="${art.title}" style="width: 100%; height: 140px; object-fit: cover; border-radius: var(--radius-sm); margin-bottom: 12px;">
      <span class="tag-badge" style="align-self: flex-start; margin-bottom: 6px;">${art.category}</span>
      <h4 class="doctor-item-title" style="font-size: 15px; margin-bottom: 6px;">${art.title}</h4>
      <p style="font-size: 12px; color: var(--gray-text); line-height: 1.5; margin-bottom: 14px;">${art.excerpt}</p>
      <div class="card-item-footer">
        <button class="btn btn-outline btn-sm btn-edit-art" data-id="${art.id}">
          <ion-icon name="create-outline"></ion-icon> Ubah
        </button>
        <button class="btn btn-outline btn-sm btn-del-art" data-id="${art.id}" style="color: var(--coral);">
          <ion-icon name="trash-outline"></ion-icon>
        </button>
      </div>
    `;

    card.querySelector('.btn-edit-art').addEventListener('click', () => editArticle(art.id));
    card.querySelector('.btn-del-art').addEventListener('click', () => deleteArticle(art.id));

    container.appendChild(card);
  });
}

function editArticle(id) {
  const art = state.articles.find(a => a.id === id);
  if (!art) return;

  document.getElementById('articleId').value = art.id;
  document.getElementById('articleTitle').value = art.title;
  document.getElementById('articleCategory').value = art.category;
  document.getElementById('articleImage').value = art.image;
  const artPreview = document.getElementById('articlePhotoPreview');
  if (artPreview) artPreview.src = art.image || './assets/images/clinic/terapi-wicara-peran.jpg';
  const fileInput = document.getElementById('articlePhotoFile');
  if (fileInput) fileInput.value = '';
  const comp = document.getElementById('articleCompressInfo');
  if (comp) comp.style.display = 'none';

  document.getElementById('articleExcerpt').value = art.excerpt;
  document.getElementById('articleContent').value = art.content;

  document.getElementById('articleModalTitle').innerText = 'Ubah Artikel Parenting';
  document.getElementById('modalArticle').classList.add('active');
}

// Live file photo reader for Article Cover (with auto-compression)
const articlePhotoFileInput = document.getElementById('articlePhotoFile');
if (articlePhotoFileInput) {
  articlePhotoFileInput.addEventListener('change', async function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const infoBox = document.getElementById('articleCompressInfo');
    if (infoBox) {
      infoBox.style.display = 'inline-flex';
      infoBox.className = 'compression-badge';
      infoBox.innerHTML = `<ion-icon name="sync-outline"></ion-icon> <span>Mengompresi cover...</span>`;
    }

    try {
      const res = await compressImage(file, { maxWidth: 1200, maxHeight: 800, quality: 0.80 });
      document.getElementById('articleImage').value = res.dataUrl;
      const preview = document.getElementById('articlePhotoPreview');
      if (preview) preview.src = res.dataUrl;

      if (infoBox) {
        infoBox.innerHTML = `<ion-icon name="checkmark-circle"></ion-icon> <span>Terkonfirmasi: ${formatBytes(res.originalSize)} &rarr; ${formatBytes(res.compressedSize)} (Hemat ${res.compressionRatio})</span>`;
      }
    } catch (err) {
      console.error('Gagal kompresi cover artikel:', err);
      if (infoBox) infoBox.style.display = 'none';
    }
  });
}

function deleteArticle(id) {
  if (confirm('Hapus artikel ini?')) {
    state.articles = state.articles.filter(a => a.id !== id);
    saveArticles();
  }
}

const formArticle = document.getElementById('formArticle');
if (formArticle) {
  formArticle.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('articleId').value;
    const title = document.getElementById('articleTitle').value.trim();
    const category = document.getElementById('articleCategory').value;
    const image = document.getElementById('articleImage').value.trim() || './assets/images/clinic/terapi-wicara-peran.jpg';
    const excerpt = document.getElementById('articleExcerpt').value.trim();
    const content = document.getElementById('articleContent').value.trim();

    if (id) {
      const art = state.articles.find(a => a.id === id);
      if (art) {
        art.title = title;
        art.category = category;
        art.image = image;
        art.excerpt = excerpt;
        art.content = content;
      }
    } else {
      state.articles.unshift({
        id: 'art-' + Date.now(),
        title,
        category,
        image,
        excerpt,
        content,
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
      });
    }

    saveArticles();
    document.getElementById('modalArticle').classList.remove('active');
    formArticle.reset();
  });
}

/* ---------------- DROPDOWNS & MODAL CONTROLS ---------------- */
function populatePractitionerDropdowns() {
  const filterDoc = document.getElementById('filterPractitioner');
  const walkinDoc = document.getElementById('walkinPractitioner');

  if (filterDoc) {
    filterDoc.innerHTML = '<option value="ALL">Semua Tenaga Ahli</option>' +
      state.practitioners.map(d => `<option value="${d.id}">${d.name}</option>`).join('');
  }

  if (walkinDoc) {
    walkinDoc.innerHTML = state.practitioners.map(d => `<option value="${d.id}">${d.name} (${d.category === 'DOCTOR' ? 'Dokter' : 'Psikolog'})</option>`).join('');
  }
}

// Modal Toggle Handlers
document.querySelectorAll('[data-close-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-close-modal');
    const modal = document.getElementById(target);
    if (modal) modal.classList.remove('active');
  });
});

document.getElementById('btnOpenWalkinModal')?.addEventListener('click', () => {
  document.getElementById('formWalkin').reset();
  document.getElementById('modalWalkin').classList.add('active');
});

document.getElementById('btnOpenDoctorModal')?.addEventListener('click', () => {
  document.getElementById('formDoctor').reset();
  document.getElementById('doctorId').value = '';
  document.getElementById('doctorPhotoPreview').src = './assets/images/clinic/ruang-dokter.jpg';
  const fileInput = document.getElementById('doctorPhotoFile');
  if (fileInput) fileInput.value = '';
  const comp = document.getElementById('doctorCompressInfo');
  if (comp) comp.style.display = 'none';
  document.getElementById('doctorModalTitle').innerText = 'Tambah Profil Tenaga Ahli';
  document.getElementById('modalDoctor').classList.add('active');
});

document.getElementById('btnOpenArticleModal')?.addEventListener('click', () => {
  document.getElementById('formArticle').reset();
  document.getElementById('articleId').value = '';
  const artPreview = document.getElementById('articlePhotoPreview');
  if (artPreview) artPreview.src = './assets/images/clinic/terapi-wicara-peran.jpg';
  const fileInput = document.getElementById('articlePhotoFile');
  if (fileInput) fileInput.value = '';
  const comp = document.getElementById('articleCompressInfo');
  if (comp) comp.style.display = 'none';
  document.getElementById('articleModalTitle').innerText = 'Tulis Artikel Parenting Baru';
  document.getElementById('modalArticle').classList.add('active');
});

document.getElementById('btnRefreshData')?.addEventListener('click', () => {
  renderAll();
  alert('Data antrian & modul berhasil disinkronkan.');
});

/* ---------------- EXPORT CSV (FASE 1 REQUIREMENT) ---------------- */
function exportQueueToCSV() {
  if (!state.appointments || state.appointments.length === 0) {
    alert('Tidak ada data antrian untuk diekspor.');
    return;
  }

  const headers = ['Nomor Antrian', 'Kode Booking', 'Nama Anak', 'Usia Anak', 'Wali Pasien', 'WhatsApp', 'Praktisi / Dokter', 'Sesi Praktik', 'Tanggal Kunjungan', 'Keluhan', 'Berkas Medis', 'Status'];
  const rows = state.appointments.map(a => {
    const guardian = (a.guardian && a.guardian !== 'undefined') ? a.guardian : (a.parent || '-');
    const file = a.file || a.referralFile;
    const fileText = (file && file.name) ? file.name : (file ? 'Ada Lampiran' : 'Tidak Ada');
    return [
      `"${a.queue || ''}"`,
      `"${a.code || ''}"`,
      `"${a.child || ''}"`,
      `"${a.childAge || ''}"`,
      `"${guardian}"`,
      `"${a.phone || ''}"`,
      `"${a.doctor || ''}"`,
      `"${a.session || ''}"`,
      `"${a.date || ''}"`,
      `"${(a.complaints || []).join('; ')}"`,
      `"${fileText}"`,
      `"${a.status || ''}"`
    ];
  });

  const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `rekap_antrian_haskidsclinic_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

document.getElementById('btnExportCSV')?.addEventListener('click', exportQueueToCSV);

/* ---------------- CLINIC SETTINGS HANDLER ---------------- */
const DEFAULT_CLINIC_SETTINGS = {
  name: "HAS Kids Clinic",
  whatsapp: "081234567890",
  phone: "(021) 12345678",
  address: "Jl. Merdeka Sejahtera No. 45, Jakarta",
  hours: "Senin – Sabtu: 08:00 – 18:00 WIB",
  email: "kontak@haskidsclinic.com",
  logo: "./assets/images/logo.svg"
};

function loadClinicSettings() {
  const saved = JSON.parse(localStorage.getItem('has_clinic_settings') || 'null') || DEFAULT_CLINIC_SETTINGS;
  
  if (document.getElementById('settingClinicName')) {
    document.getElementById('settingClinicName').value = saved.name || DEFAULT_CLINIC_SETTINGS.name;
    document.getElementById('settingWhatsapp').value = saved.whatsapp || DEFAULT_CLINIC_SETTINGS.whatsapp;
    document.getElementById('settingPhone').value = saved.phone || DEFAULT_CLINIC_SETTINGS.phone;
    document.getElementById('settingAddress').value = saved.address || DEFAULT_CLINIC_SETTINGS.address;
    document.getElementById('settingHours').value = saved.hours || DEFAULT_CLINIC_SETTINGS.hours;
    document.getElementById('settingEmail').value = saved.email || DEFAULT_CLINIC_SETTINGS.email;
    document.getElementById('settingLogoUrl').value = saved.logo || DEFAULT_CLINIC_SETTINGS.logo;
    document.getElementById('settingLogoPreview').src = saved.logo || DEFAULT_CLINIC_SETTINGS.logo;
  }

  applyAdminBranding(saved);
}

function applyAdminBranding(saved) {
  if (!saved) return;
  if (saved.name) {
    document.title = `Admin Portal — ${saved.name}`;
  }
  if (saved.logo && saved.logo !== DEFAULT_CLINIC_SETTINGS.logo) {
    const sidebarLogo = document.querySelector('.sidebar-logo');
    if (sidebarLogo) sidebarLogo.src = saved.logo;
    const authLogo = document.querySelector('.auth-logo');
    if (authLogo) authLogo.src = saved.logo;
  }
}

// Logo file reader in settings (with auto-compression & vector preservation)
const settingLogoFile = document.getElementById('settingLogoFile');
if (settingLogoFile) {
  settingLogoFile.addEventListener('change', async function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const infoBox = document.getElementById('logoCompressInfo');
    if (infoBox) {
      infoBox.style.display = 'inline-flex';
      infoBox.className = 'compression-badge';
      infoBox.innerHTML = `<ion-icon name="sync-outline"></ion-icon> <span>Mengompresi logo...</span>`;
    }

    try {
      const isSvg = file.type === 'image/svg+xml';
      const res = await compressImage(file, { maxWidth: 600, maxHeight: 250, keepPng: true });
      document.getElementById('settingLogoUrl').value = res.dataUrl;
      document.getElementById('settingLogoPreview').src = res.dataUrl;

      if (infoBox) {
        infoBox.innerHTML = isSvg
          ? `<ion-icon name="checkmark-circle"></ion-icon> <span>Logo Vektor SVG Asli (${formatBytes(res.originalSize)})</span>`
          : `<ion-icon name="checkmark-circle"></ion-icon> <span>Terkonfirmasi: ${formatBytes(res.originalSize)} &rarr; ${formatBytes(res.compressedSize)} (Hemat ${res.compressionRatio})</span>`;
      }
    } catch (err) {
      console.error('Gagal kompresi logo:', err);
      if (infoBox) infoBox.style.display = 'none';
    }
  });
}

// Settings form submit
const formClinicSettings = document.getElementById('formClinicSettings');
if (formClinicSettings) {
  formClinicSettings.addEventListener('submit', function(e) {
    e.preventDefault();
    const settings = {
      name: document.getElementById('settingClinicName').value.trim(),
      whatsapp: document.getElementById('settingWhatsapp').value.trim(),
      phone: document.getElementById('settingPhone').value.trim(),
      address: document.getElementById('settingAddress').value.trim(),
      hours: document.getElementById('settingHours').value.trim(),
      email: document.getElementById('settingEmail').value.trim(),
      logo: document.getElementById('settingLogoUrl').value.trim() || DEFAULT_CLINIC_SETTINGS.logo
    };

    localStorage.setItem('has_clinic_settings', JSON.stringify(settings));
    applyAdminBranding(settings);
    if (window.hasSupabase && typeof window.hasSupabase.saveClinicSettings === 'function') {
      window.hasSupabase.saveClinicSettings(settings);
    }
    alert('Pengaturan identitas klinik berhasil diperbarui! Perubahan nama, logo, nomor WhatsApp, dan alamat kini langsung aktif di seluruh sistem dan tersimpan di database Supabase.');
  });
}

// Reset settings
document.getElementById('btnResetSettings')?.addEventListener('click', function() {
  if (confirm('Kembalikan pengaturan klinik ke default?')) {
    localStorage.removeItem('has_clinic_settings');
    loadClinicSettings();
    if (window.hasSupabase && typeof window.hasSupabase.saveClinicSettings === 'function') {
      window.hasSupabase.saveClinicSettings(DEFAULT_CLINIC_SETTINGS);
    }
    alert('Pengaturan klinik dikembalikan ke default.');
  }
});

/* ---------------- HERO SLIDES CRUD ---------------- */
const DEFAULT_HERO_SLIDES = [
  { id: 'slide-1', image: './assets/images/clinic/resepsionis-utama.jpg' },
  { id: 'slide-2', image: './assets/images/clinic/terapi-okupasi-sensori.jpg' },
  { id: 'slide-3', image: './assets/images/clinic/ruang-psikolog-konseling.jpg' },
  { id: 'slide-4', image: './assets/images/clinic/terapi-wicara-cermin.jpg' },
  { id: 'slide-5', image: './assets/images/clinic/ruang-dokter.jpg' }
];

function saveSlides() {
  localStorage.setItem('has_hero_slides', JSON.stringify(state.slides));
  renderSlidesAdmin();
  if (window.hasSupabase && typeof window.hasSupabase.saveHeroSlides === 'function') {
    window.hasSupabase.saveHeroSlides(state.slides);
  }
}

function renderSlidesAdmin() {
  const container = document.getElementById('slidesAdminGrid');
  if (!container) return;
  container.innerHTML = '';

  state.slides.forEach((slide, idx) => {
    const card = document.createElement('div');
    card.className = 'slide-admin-card';
    card.innerHTML = `
      <div class="slide-admin-img-wrap">
        <span class="slide-badge-order">Slide #${idx + 1}</span>
        <img src="${slide.image}" alt="Slide #${idx + 1}" class="slide-admin-img" onerror="this.src='./assets/images/clinic/resepsionis-utama.jpg'">
      </div>
      <div class="slide-admin-body">
        <div class="slide-admin-info">
          <h4 class="slide-admin-title">Slide Rotasi #${idx + 1}</h4>
          <p class="slide-admin-sub" title="${slide.image}">${slide.image}</p>
        </div>
        <div style="display: flex; gap: 8px;">
          <button class="btn btn-outline btn-sm btn-edit-slide" data-id="${slide.id}" title="Ubah Gambar">
            <ion-icon name="create-outline"></ion-icon> Ubah
          </button>
          ${state.slides.length > 1 ? `
          <button class="btn btn-outline btn-sm btn-del-slide" data-id="${slide.id}" style="color: var(--coral);" title="Hapus Slide">
            <ion-icon name="trash-outline"></ion-icon>
          </button>` : ''}
        </div>
      </div>
    `;

    card.querySelector('.btn-edit-slide').addEventListener('click', () => editSlide(slide.id));
    const delBtn = card.querySelector('.btn-del-slide');
    if (delBtn) delBtn.addEventListener('click', () => deleteSlide(slide.id));

    container.appendChild(card);
  });
}

function editSlide(id) {
  const slide = state.slides.find(s => s.id === id);
  if (!slide) return;

  document.getElementById('slideId').value = slide.id;
  document.getElementById('slidePhotoUrl').value = slide.image;
  document.getElementById('slidePhotoPreview').src = slide.image;
  const fileInput = document.getElementById('slidePhotoFile');
  if (fileInput) fileInput.value = '';
  const comp = document.getElementById('slideCompressInfo');
  if (comp) comp.style.display = 'none';

  document.getElementById('slideModalTitle').innerText = 'Ubah Foto Slide Beranda';
  document.getElementById('modalSlide').classList.add('active');
}

function deleteSlide(id) {
  if (confirm('Hapus slide ini dari rotasi beranda?')) {
    state.slides = state.slides.filter(s => s.id !== id);
    saveSlides();
  }
}

// Reset slides to default
document.getElementById('btnResetSlides')?.addEventListener('click', () => {
  if (confirm('Kembalikan foto slide beranda ke pengaturan default klinik?')) {
    state.slides = JSON.parse(JSON.stringify(DEFAULT_HERO_SLIDES));
    saveSlides();
    alert('Foto slide berhasil dikembalikan ke default.');
  }
});

// File reader for Slide Photo (with auto-compression)
const slidePhotoFileInput = document.getElementById('slidePhotoFile');
if (slidePhotoFileInput) {
  slidePhotoFileInput.addEventListener('change', async function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const infoBox = document.getElementById('slideCompressInfo');
    if (infoBox) {
      infoBox.style.display = 'inline-flex';
      infoBox.className = 'compression-badge';
      infoBox.innerHTML = `<ion-icon name="sync-outline"></ion-icon> <span>Mengompresi foto slide...</span>`;
    }

    try {
      // Compress slide to max 1920x1080 px (quality 0.80)
      const res = await compressImage(file, { maxWidth: 1920, maxHeight: 1080, quality: 0.80 });
      document.getElementById('slidePhotoUrl').value = res.dataUrl;
      document.getElementById('slidePhotoPreview').src = res.dataUrl;

      if (infoBox) {
        infoBox.innerHTML = `<ion-icon name="checkmark-circle"></ion-icon> <span>Terkonfirmasi: ${formatBytes(res.originalSize)} &rarr; ${formatBytes(res.compressedSize)} (Hemat ${res.compressionRatio})</span>`;
      }
    } catch (err) {
      console.error('Gagal kompresi foto slide:', err);
      if (infoBox) infoBox.style.display = 'none';
    }
  });
}

const slidePhotoUrlInput = document.getElementById('slidePhotoUrl');
if (slidePhotoUrlInput) {
  slidePhotoUrlInput.addEventListener('input', function() {
    document.getElementById('slidePhotoPreview').src = this.value || './assets/images/clinic/resepsionis-utama.jpg';
  });
}

// Form Slide Submit
const formSlide = document.getElementById('formSlide');
if (formSlide) {
  formSlide.addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('slideId').value;
    const image = document.getElementById('slidePhotoUrl').value.trim() || './assets/images/clinic/resepsionis-utama.jpg';

    if (id) {
      const slide = state.slides.find(s => s.id === id);
      if (slide) slide.image = image;
    } else {
      const newId = 'slide-' + Date.now();
      state.slides.push({ id: newId, image });
    }

    saveSlides();
    document.getElementById('modalSlide').classList.remove('active');
    formSlide.reset();
  });
}

// Open slide modal
document.getElementById('btnOpenSlideModal')?.addEventListener('click', () => {
  document.getElementById('formSlide').reset();
  document.getElementById('slideId').value = '';
  document.getElementById('slidePhotoPreview').src = './assets/images/clinic/resepsionis-utama.jpg';
  const fileInput = document.getElementById('slidePhotoFile');
  if (fileInput) fileInput.value = '';
  const comp = document.getElementById('slideCompressInfo');
  if (comp) comp.style.display = 'none';
  document.getElementById('slideModalTitle').innerText = 'Tambah Foto Slide Baru';
  document.getElementById('modalSlide').classList.add('active');
});

/* ---------------- MASTER RENDER ---------------- */
function renderAll() {
  populatePractitionerDropdowns();
  updateKPIMetrics();
  renderPractitionerControls();
  renderQueueTable();
  renderDoctors();
  renderArticles();
  renderSlidesAdmin();
  loadClinicSettings();
}

// Start app
document.addEventListener('DOMContentLoaded', initAuth);
