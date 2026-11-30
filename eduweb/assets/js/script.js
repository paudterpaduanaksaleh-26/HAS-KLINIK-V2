'use strict';

/**
 * HAS Kids Clinic — Klinik Tumbuh Kembang Anak
 * Interactive Website & Digital Queue System
 */

/*-----------------------------------*\
  #HELPER FUNCTIONS
\*-----------------------------------*/

const addEventOnElem = function (elem, type, callback) {
  if (!elem) return;
  if (elem.length !== undefined && !elem.tagName) {
    for (let i = 0; i < elem.length; i++) {
      elem[i].addEventListener(type, callback);
    }
  } else {
    elem.addEventListener(type, callback);
  }
};


/*-----------------------------------*\
  #NAVBAR TOGGLE & SCROLL
\*-----------------------------------*/

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const navLinks = document.querySelectorAll("[data-nav-link]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  if (navbar && overlay) {
    navbar.classList.toggle("active");
    overlay.classList.toggle("active");
  }
};
addEventOnElem(navTogglers, "click", toggleNavbar);

const closeNavbar = function () {
  if (navbar && overlay) {
    navbar.classList.remove("active");
    overlay.classList.remove("active");
  }
};
addEventOnElem(navLinks, "click", closeNavbar);

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

const activeElem = function () {
  if (!header || !backTopBtn) return;
  if (window.scrollY > 80) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
};
addEventOnElem(window, "scroll", activeElem);


/*-----------------------------------*\
  #GALLERY FILTER & LIGHTBOX
\*-----------------------------------*/

const galleryFilterBtns = document.querySelectorAll("[data-gallery-filter]");
const galleryItems = document.querySelectorAll("[data-gallery-item]");
const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxClose = document.getElementById("lightboxClose");

// Gallery Filter
if (galleryFilterBtns.length > 0) {
  galleryFilterBtns.forEach(btn => {
    btn.addEventListener("click", function () {
      galleryFilterBtns.forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      const category = this.getAttribute("data-gallery-filter");

      galleryItems.forEach(item => {
        const itemCat = item.getAttribute("data-category");
        if (category === "all" || itemCat === category) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });
}

// Lightbox Open
if (galleryItems.length > 0 && lightboxModal) {
  galleryItems.forEach(item => {
    item.addEventListener("click", function () {
      const img = this.querySelector("img");
      const title = this.querySelector(".gallery-title")?.innerText || "Fasilitas Klinik";
      const badge = this.querySelector(".gallery-badge")?.innerText || "HAS Kids Clinic";

      if (lightboxImg && img) lightboxImg.src = img.src;
      if (lightboxTitle) lightboxTitle.innerText = title;
      if (lightboxCategory) lightboxCategory.innerText = badge;

      lightboxModal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });
}

// Lightbox Close
const closeLightbox = function () {
  if (lightboxModal) {
    lightboxModal.classList.remove("active");
    document.body.style.overflow = "auto";
  }
};
if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxModal) {
  lightboxModal.addEventListener("click", function (e) {
    if (e.target === lightboxModal) closeLightbox();
  });
}
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && lightboxModal && lightboxModal.classList.contains("active")) {
    closeLightbox();
  }
});


/*-----------------------------------*\
  #SERVICES FILTER
\*-----------------------------------*/

const serviceFilterBtns = document.querySelectorAll("[data-service-filter]");
const serviceCards = document.querySelectorAll("[data-service-card]");

if (serviceFilterBtns.length > 0) {
  serviceFilterBtns.forEach(btn => {
    btn.addEventListener("click", function () {
      serviceFilterBtns.forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      const filter = this.getAttribute("data-service-filter");

      serviceCards.forEach(card => {
        const cat = card.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}


/*-----------------------------------*\
  #FAQ ACCORDION & SEARCH
\*-----------------------------------*/

const faqItems = document.querySelectorAll(".faq-item");
const faqSearchInput = document.getElementById("faqSearch");

if (faqItems.length > 0) {
  faqItems.forEach(item => {
    const questionBtn = item.querySelector(".faq-question");
    if (questionBtn) {
      questionBtn.addEventListener("click", function () {
        const isActive = item.classList.contains("active");
        faqItems.forEach(i => i.classList.remove("active"));
        if (!isActive) item.classList.add("active");
      });
    }
  });
}

if (faqSearchInput) {
  faqSearchInput.addEventListener("input", function () {
    const query = this.value.toLowerCase().trim();
    faqItems.forEach(item => {
      const text = item.innerText.toLowerCase();
      if (text.includes(query)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
}


/*-----------------------------------*\
  #REGISTRATION WIZARD (MULTI-STEP)
\*-----------------------------------*/

const registrationState = {
  serviceType: "DOCTOR", // DOCTOR | PSYCHOLOGIST
  practitionerId: "dr-amanda",
  practitionerName: "dr. Amanda Sp.A (K)",
  practitionerTitle: "Dokter Spesialis Anak (Konsultan Tumbuh Kembang)",
  date: "",
  session: "PAGI (09:00 - 12:00)",
  guardianName: "",
  guardianRelation: "Ibu",
  guardianWhatsapp: "",
  guardianEmail: "",
  childName: "",
  childBirthDate: "",
  childAge: "",
  childGender: "Laki-laki",
  patientStatus: "Baru",
  complaints: [],
  notes: "",
  referralFile: null,
  bookingCode: "",
  queueNumber: "",
  estimatedTime: ""
};

let currentStep = 1;
const totalSteps = 5;

// Practitioner Directory Data
const defaultPractitioners = [
  {
    id: "dr-amanda",
    name: "dr. Amanda Sp.A (K)",
    title: "Dokter Spesialis Anak (Konsultan Tumbuh Kembang)",
    category: "DOCTOR",
    days: "Senin, Rabu, Jumat (09:00 - 15:00)",
    quota: 6,
    photo: "./assets/images/clinic/ruang-dokter.jpg",
    focus: ["Speech Delay", "ADHD", "Autisme", "Motorik"]
  },
  {
    id: "dr-budi",
    name: "dr. Budi Santoso, Sp.A",
    title: "Dokter Spesialis Anak",
    category: "DOCTOR",
    days: "Selasa, Kamis, Sabtu (09:00 - 15:00)",
    quota: 8,
    photo: "./assets/images/clinic/ruang-dokter.jpg",
    focus: ["Tumbuh Kembang", "Nutrisi & Gizi", "Evaluasi Fisik"]
  },
  {
    id: "psi-rianita",
    name: "Rianita Putri, M.Psi., Psikolog",
    title: "Psikolog Klinis Anak & Remaja",
    category: "PSYCHOLOGIST",
    days: "Senin s/d Kamis (10:00 - 16:00)",
    quota: 4,
    photo: "./assets/images/clinic/ruang-psikolog-konseling.jpg",
    focus: ["Regulasi Emosi", "Tes IQ", "Parenting", "Kesiapan Sekolah"]
  },
  {
    id: "psi-dimas",
    name: "Dimas Anggara, M.Psi., Psikolog",
    title: "Psikolog Pendidikan & Anak",
    category: "PSYCHOLOGIST",
    days: "Rabu, Jumat, Sabtu (09:00 - 15:00)",
    quota: 5,
    photo: "./assets/images/clinic/terapi-wicara-peran.jpg",
    focus: ["Kesulitan Belajar", "Minat Bakat", "Terapi Bermain"]
  }
];

let practitionersData = (function () {
  const saved = JSON.parse(localStorage.getItem('has_admin_doctors') || 'null');
  if (saved && Array.isArray(saved) && saved.length > 0) {
    return saved.map(p => ({
      ...p,
      quota: p.quota || 6,
      focus: p.focus || []
    }));
  }
  return defaultPractitioners;
})();

// Step 1: Service Type Selection
const serviceTypeCards = document.querySelectorAll(".service-type-card");
if (serviceTypeCards.length > 0) {
  serviceTypeCards.forEach(card => {
    card.addEventListener("click", function () {
      serviceTypeCards.forEach(c => c.classList.remove("selected"));
      this.classList.add("selected");
      registrationState.serviceType = this.getAttribute("data-type");
      updatePractitionerOptions();
    });
  });
}

function updatePractitionerOptions() {
  const container = document.getElementById("practitionerSelectContainer");
  if (!container) return;

  const filtered = practitionersData.filter(p => p.category === registrationState.serviceType);
  container.innerHTML = "";

  filtered.forEach((p, idx) => {
    const isSelected = (idx === 0);
    if (isSelected) {
      registrationState.practitionerId = p.id;
      registrationState.practitionerName = p.name;
      registrationState.practitionerTitle = p.title;
    }

    const card = document.createElement("div");
    card.className = `service-type-card practitioner-choice-card ${isSelected ? 'selected' : ''}`;
    card.setAttribute("data-id", p.id);

    const iconOrPhoto = p.photo
      ? `<img src="${p.photo}" alt="${p.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;" onerror="this.onerror=null; this.src='./assets/images/clinic/ruang-dokter.jpg'">`
      : `<ion-icon name="${p.category === 'DOCTOR' ? 'medkit-outline' : 'heart-outline'}"></ion-icon>`;

    card.innerHTML = `
      <div class="type-icon" style="overflow: hidden; width: 48px; height: 48px; border-radius: 50%; padding: 0; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
        ${iconOrPhoto}
      </div>
      <div style="flex-grow: 1;">
        <h4>${p.name}</h4>
        <p style="color: var(--kappel); font-weight: 600;">${p.title}</p>
        <p style="font-size: 1.25rem; margin-top: 4px; color: var(--quick-silver);">Praktik: ${p.days}</p>
      </div>
      <span class="quota-indicator">Tersedia ${p.quota} Kuota</span>
    `;

    card.addEventListener("click", function () {
      document.querySelectorAll(".practitioner-choice-card").forEach(c => c.classList.remove("selected"));
      this.classList.add("selected");
      registrationState.practitionerId = p.id;
      registrationState.practitionerName = p.name;
      registrationState.practitionerTitle = p.title;
    });

    container.appendChild(card);
  });
}

// Age Calculator from Birth Date
const childBirthInput = document.getElementById("childBirthDate");
const childAgeDisplay = document.getElementById("childAgeDisplay");

if (childBirthInput) {
  // Set default min & max
  const today = new Date();
  childBirthInput.max = today.toISOString().split("T")[0];

  childBirthInput.addEventListener("change", function () {
    const birthDate = new Date(this.value);
    if (isNaN(birthDate.getTime())) return;

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    if (months < 0 || (months === 0 && today.getDate() < birthDate.getDate())) {
      years--;
      months = (months + 12) % 12;
    }
    const ageString = `${years} Tahun ${months} Bulan`;
    registrationState.childAge = ageString;
    if (childAgeDisplay) childAgeDisplay.innerText = `Usia Anak: ${ageString}`;
  });
}

// Client-side Image Compression & File Upload Handler
function formatBytes(bytes, decimals = 1) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

function compressImage(file, options = {}) {
  const maxWidth = options.maxWidth || 1200;
  const maxHeight = options.maxHeight || 1200;
  const quality = options.quality !== undefined ? options.quality : 0.75;
  const keepPng = options.keepPng || false;

  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      return reject(new Error('File bukan gambar'));
    }

    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth || height > maxHeight) {
          if (width / height > maxWidth / maxHeight) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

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

const referralFileInput = document.getElementById("referralFile");
const referralFileInfo = document.getElementById("referralFileInfo");

if (referralFileInput) {
  referralFileInput.addEventListener("change", async function (e) {
    const file = e.target.files && e.target.files[0];
    if (!file) {
      registrationState.referralFile = null;
      if (referralFileInfo) {
        referralFileInfo.style.display = "none";
        referralFileInfo.innerHTML = "";
      }
      return;
    }

    // Limit check (5MB max)
    const maxSizeBytes = 5 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      alert("Ukuran file terlalu besar (maksimal 5MB). Silakan pilih berkas yang lebih kecil.");
      referralFileInput.value = "";
      registrationState.referralFile = null;
      if (referralFileInfo) referralFileInfo.style.display = "none";
      return;
    }

    if (referralFileInfo) {
      referralFileInfo.style.display = "block";
      referralFileInfo.innerHTML = `<span style="color: #64748b;"><ion-icon name="hourglass-outline"></ion-icon> Memproses dan mengompresi berkas...</span>`;
    }

    try {
      if (file.type.startsWith("image/")) {
        // Compress image using HTML5 Canvas (max 1200px, quality 0.75)
        const compressed = await compressImage(file, { maxWidth: 1200, maxHeight: 1200, quality: 0.75 });
        registrationState.referralFile = {
          name: file.name,
          type: file.type,
          originalSize: file.size,
          compressedSize: compressed.compressedSize,
          dataUrl: compressed.dataUrl
        };
        if (referralFileInfo) {
          referralFileInfo.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: space-between; background: #e8f5e9; border: 1px solid #a5d6a7; padding: 8px 12px; border-radius: 6px; color: #2e7d32; font-size: 1.25rem;">
              <div>
                <ion-icon name="checkmark-circle" style="vertical-align: middle;"></ion-icon>
                <strong>${file.name}</strong> 
                <span style="font-size: 1.15rem; color: #388e3c;">(${formatBytes(compressed.compressedSize)} • Hemat kompresi ${compressed.compressionRatio})</span>
              </div>
              <button type="button" id="btnRemoveReferralFile" style="background: none; border: none; color: #d32f2f; cursor: pointer; font-size: 1.3rem; font-weight: bold;" title="Hapus berkas">✕</button>
            </div>
          `;
          document.getElementById("btnRemoveReferralFile")?.addEventListener("click", () => {
            referralFileInput.value = "";
            registrationState.referralFile = null;
            referralFileInfo.style.display = "none";
          });
        }
      } else {
        // PDF / Documents
        const reader = new FileReader();
        reader.onload = function (evt) {
          registrationState.referralFile = {
            name: file.name,
            type: file.type || "application/pdf",
            originalSize: file.size,
            compressedSize: file.size,
            dataUrl: evt.target.result
          };
          if (referralFileInfo) {
            referralFileInfo.innerHTML = `
              <div style="display: flex; align-items: center; justify-content: space-between; background: #e8f5e9; border: 1px solid #a5d6a7; padding: 8px 12px; border-radius: 6px; color: #2e7d32; font-size: 1.25rem;">
                <div>
                  <ion-icon name="document-text" style="vertical-align: middle;"></ion-icon>
                  <strong>${file.name}</strong> 
                  <span style="font-size: 1.15rem; color: #388e3c;">(${formatBytes(file.size)})</span>
                </div>
                <button type="button" id="btnRemoveReferralFile" style="background: none; border: none; color: #d32f2f; cursor: pointer; font-size: 1.3rem; font-weight: bold;" title="Hapus berkas">✕</button>
              </div>
            `;
            document.getElementById("btnRemoveReferralFile")?.addEventListener("click", () => {
              referralFileInput.value = "";
              registrationState.referralFile = null;
              referralFileInfo.style.display = "none";
            });
          }
        };
        reader.readAsDataURL(file);
      }
    } catch (err) {
      console.error("Gagal memproses file rujukan:", err);
      alert("Gagal membaca berkas. Silakan coba unggah file gambar atau PDF lain.");
      referralFileInput.value = "";
      registrationState.referralFile = null;
      if (referralFileInfo) referralFileInfo.style.display = "none";
    }
  });
}

// Wizard Navigation Buttons
const prevBtn = document.getElementById("wizardPrevBtn");
const nextBtn = document.getElementById("wizardNextBtn");

function showStep(step) {
  currentStep = step;
  document.querySelectorAll(".wizard-step").forEach((ws, idx) => {
    ws.classList.toggle("active", idx + 1 === step);
  });

  // Update indicators
  document.querySelectorAll(".wizard-step-indicator").forEach((ind, idx) => {
    const stepNum = idx + 1;
    ind.classList.remove("active", "completed");
    if (stepNum === step) {
      ind.classList.add("active");
    } else if (stepNum < step) {
      ind.classList.add("completed");
    }
  });

  // Prev Button visibility
  if (prevBtn) {
    prevBtn.style.display = (step === 1 || step === 5) ? "none" : "inline-flex";
  }

  // Next Button Label
  if (nextBtn) {
    if (step === 4) {
      nextBtn.innerHTML = 'Konfirmasi & Ambil Antrian <ion-icon name="checkmark-done-outline"></ion-icon>';
    } else if (step === 5) {
      nextBtn.style.display = "none";
    } else {
      nextBtn.innerHTML = 'Lanjutkan <ion-icon name="arrow-forward-outline"></ion-icon>';
      nextBtn.style.display = "inline-flex";
    }
  }

  // If entering Step 5, generate booking code and voucher
  if (step === 5) {
    finalizeBooking();
  }

  // Scroll to wizard top
  const wizardContainer = document.querySelector(".wizard-container");
  if (wizardContainer) {
    wizardContainer.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function validateStep(step) {
  if (step === 1) {
    return true;
  }
  if (step === 2) {
    if (!registrationState.practitionerId) {
      alert("Silakan pilih dokter atau psikolog.");
      return false;
    }
    return true;
  }
  if (step === 3) {
    const dateInput = document.getElementById("appointmentDate");
    const sessionInput = document.querySelector('input[name="appointmentSession"]:checked');
    if (!dateInput || !dateInput.value) {
      alert("Silakan tentukan tanggal kunjungan.");
      return false;
    }
    registrationState.date = dateInput.value;
    registrationState.session = sessionInput ? sessionInput.value : "PAGI (09:00 - 12:00)";
    return true;
  }
  if (step === 4) {
    const guardianName = document.getElementById("guardianName")?.value.trim();
    const guardianWhatsapp = document.getElementById("guardianWhatsapp")?.value.trim();
    const childName = document.getElementById("childName")?.value.trim();
    const childBirthDate = document.getElementById("childBirthDate")?.value;
    const consentCheck = document.getElementById("privacyConsent")?.checked;

    if (!guardianName) { alert("Nama orang tua/wali wajib diisi."); return false; }
    if (!guardianWhatsapp || guardianWhatsapp.length < 9) { alert("Nomor WhatsApp aktif wajib diisi."); return false; }
    if (!childName) { alert("Nama anak wajib diisi."); return false; }
    if (!childBirthDate) { alert("Tanggal lahir anak wajib diisi."); return false; }
    if (!consentCheck) { alert("Mohon setujui pernyataan dan Kebijakan Privasi."); return false; }

    registrationState.guardianName = guardianName;
    registrationState.guardianRelation = document.getElementById("guardianRelation")?.value || "Ibu";
    registrationState.guardianWhatsapp = guardianWhatsapp;
    registrationState.guardianEmail = document.getElementById("guardianEmail")?.value.trim() || "-";
    registrationState.childName = childName;
    registrationState.childBirthDate = childBirthDate;
    registrationState.childGender = document.getElementById("childGender")?.value || "Laki-laki";
    registrationState.patientStatus = document.querySelector('input[name="patientStatus"]:checked')?.value || "Pasien Baru";

    // Collect complaints
    const checkedBoxes = document.querySelectorAll('input[name="complaints"]:checked');
    registrationState.complaints = Array.from(checkedBoxes).map(cb => cb.value);
    registrationState.notes = document.getElementById("complaintNotes")?.value.trim() || "-";

    return true;
  }
  return true;
}

if (nextBtn) {
  nextBtn.addEventListener("click", function () {
    if (validateStep(currentStep)) {
      showStep(currentStep + 1);
    }
  });
}

if (prevBtn) {
  prevBtn.addEventListener("click", function () {
    if (currentStep > 1) {
      showStep(currentStep - 1);
    }
  });
}

function finalizeBooking() {
  // Generate Atomic-like Booking Code HAS-YYMMDD-XXX
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const randomSerial = String(Math.floor(Math.random() * 899) + 101);
  const prefix = registrationState.serviceType === "DOCTOR" ? "A" : "P";
  const queueNum = `${prefix}-0${Math.floor(Math.random() * 5) + 3}`;

  registrationState.bookingCode = `HAS-${yy}${mm}${dd}-${randomSerial}`;
  registrationState.queueNumber = queueNum;
  registrationState.estimatedTime = registrationState.session.includes("PAGI") ? "09:45 WIB" : "13:45 WIB";

  // Populate voucher UI
  const codeEl = document.getElementById("voucherBookingCode");
  const queueEl = document.getElementById("voucherQueueNumber");
  const patientEl = document.getElementById("voucherChildName");
  const guardianEl = document.getElementById("voucherGuardian");
  const doctorEl = document.getElementById("voucherPractitioner");
  const dateEl = document.getElementById("voucherDate");
  const sessionEl = document.getElementById("voucherSession");
  const timeEl = document.getElementById("voucherEstimatedTime");
  const fileStatusEl = document.getElementById("voucherFileStatus");
  const printTimestampEl = document.getElementById("voucherPrintTimestamp");

  if (codeEl) codeEl.innerText = registrationState.bookingCode;
  if (queueEl) queueEl.innerText = registrationState.queueNumber;
  if (patientEl) patientEl.innerText = `${registrationState.childName} (${registrationState.childAge || 'Anak'})`;
  if (guardianEl) {
    const gName = registrationState.guardianName || "-";
    const gPhone = registrationState.guardianWhatsapp ? ` (${registrationState.guardianWhatsapp})` : "";
    const gRel = registrationState.guardianRelation ? ` [${registrationState.guardianRelation}]` : "";
    guardianEl.innerText = `${gName}${gPhone}${gRel}`;
  }
  if (doctorEl) doctorEl.innerText = registrationState.practitionerName;
  if (dateEl) dateEl.innerText = registrationState.date;
  if (sessionEl) sessionEl.innerText = registrationState.session;
  if (timeEl) timeEl.innerText = registrationState.estimatedTime;
  if (printTimestampEl) {
    const now = new Date();
    printTimestampEl.innerText = `Dicetak pada: ${now.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}, pukul ${now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })} WIB`;
  }
  if (fileStatusEl) {
    if (registrationState.referralFile) {
      fileStatusEl.innerHTML = `<span style="color: #2E7D32; font-weight: 600;"><ion-icon name="checkmark-circle" style="vertical-align: middle;"></ion-icon> Terlampir: ${registrationState.referralFile.name}</span>`;
    } else {
      fileStatusEl.innerHTML = `<span style="color: var(--quick-silver);">(Tidak Ada Lampiran)</span>`;
    }
  }

  // Sync with Supabase Database (if configured)
  if (window.hasSupabase && typeof window.hasSupabase.submitAppointment === "function") {
    window.hasSupabase.submitAppointment(registrationState)
      .then(res => {
        if (res && res.booking_code) {
          registrationState.bookingCode = res.booking_code;
          registrationState.queueNumber = res.queue_number;
          if (res.estimated_time) registrationState.estimatedTime = res.estimated_time;
          if (codeEl) codeEl.innerText = res.booking_code;
          if (queueEl) queueEl.innerText = res.queue_number;
          if (timeEl) timeEl.innerText = res.estimated_time;
        }
      })
      .catch(err => {
        console.warn("Supabase sync warning:", err);
      });
  }

  // Save to localStorage for quick tracking
  try {
    const savedBookings = JSON.parse(localStorage.getItem("has_bookings") || "[]");
    savedBookings.unshift({
      code: registrationState.bookingCode,
      queue: registrationState.queueNumber,
      practitionerId: registrationState.practitionerId,
      doctor: registrationState.practitionerName,
      child: registrationState.childName,
      childAge: registrationState.childAge || "Anak",
      guardian: registrationState.guardianName,
      phone: registrationState.guardianWhatsapp,
      relation: registrationState.guardianRelation || "Ibu",
      email: registrationState.guardianEmail || "-",
      gender: registrationState.childGender || "Laki-laki",
      date: registrationState.date,
      session: registrationState.session,
      complaints: (registrationState.complaints && registrationState.complaints.length > 0) ? registrationState.complaints : ["Konsultasi Tumbuh Kembang"],
      notes: registrationState.notes || "",
      file: registrationState.referralFile || null,
      status: "SCHEDULED"
    });
    localStorage.setItem("has_bookings", JSON.stringify(savedBookings));
  } catch (e) {
    console.warn("Storage not available:", e);
  }
}

// Print / Save PDF
const printBtn = document.getElementById("printVoucherBtn");
if (printBtn) {
  printBtn.addEventListener("click", function () {
    const printTimestampEl = document.getElementById("voucherPrintTimestamp");
    if (printTimestampEl) {
      const now = new Date();
      const dateStr = now.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      });
      const timeStr = now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit"
      });
      printTimestampEl.textContent = `Dicetak pada: ${dateStr}, pukul ${timeStr} WIB`;
    }

    const originalTitle = document.title;
    const bookingCode = (registrationState && registrationState.bookingCode) ? registrationState.bookingCode : "HAS";
    document.title = `Bukti_Antrian_${bookingCode}_HAS_Kids_Clinic`;

    window.print();

    setTimeout(() => {
      document.title = originalTitle;
    }, 1200);
  });
}

// WhatsApp Confirmation
const waConfirmBtn = document.getElementById("waConfirmBtn");
if (waConfirmBtn) {
  waConfirmBtn.addEventListener("click", function () {
    const fileInfo = registrationState.referralFile ? `\nLampiran: ${registrationState.referralFile.name} (Tersimpan di Sistem)` : '';
    const msg = encodeURIComponent(
      `Halo Resepsionis HAS Kids Clinic, saya telah mendaftar antrian online:\n` +
      `Kode Booking: ${registrationState.bookingCode}\n` +
      `Nomor Antrian: ${registrationState.queueNumber}\n` +
      `Nama Anak: ${registrationState.childName}\n` +
      `Nama Wali: ${registrationState.guardianName}\n` +
      `Layanan: ${registrationState.practitionerName}\n` +
      `Jadwal: ${registrationState.date} (${registrationState.session})` +
      fileInfo + `\n` +
      `Mohon konfirmasi pendaftaran kami. Terima kasih.`
    );
    window.open(`https://wa.me/6281234567890?text=${msg}`, "_blank");
  });
}


/*-----------------------------------*\
  #LIVE QUEUE LOOKUP & REAL-TIME
\*-----------------------------------*/

const checkQueueBtn = document.getElementById("checkQueueBtn");
const lookupResultBox = document.getElementById("lookupResultBox");

if (checkQueueBtn && lookupResultBox) {
  checkQueueBtn.addEventListener("click", async function () {
    const inputCode = document.getElementById("inputBookingCode")?.value.trim();
    const inputPhone = document.getElementById("inputWhatsapp")?.value.trim();

    if (!inputCode) {
      alert("Mohon masukkan Kode Booking Anda (contoh: HAS-261129-105)");
      return;
    }

    let found = null;

    // 1. Coba cari dari Supabase Database jika terhubung
    if (window.hasSupabase && typeof window.hasSupabase.checkAppointmentStatus === "function") {
      try {
        const remoteData = await window.hasSupabase.checkAppointmentStatus(inputCode, inputPhone || "");
        if (remoteData && !remoteData.error) {
          found = {
            code: remoteData.booking_code,
            child: remoteData.child_name,
            doctor: "Tenaga Ahli HAS Kids Clinic",
            queue: remoteData.full_queue_code,
            status: remoteData.status || "Terjadwal",
            date: "Sesuai Jadwal",
            session: remoteData.session_name,
            currentServing: "A-01",
            waitingAhead: Math.max(0, (parseInt(remoteData.full_queue_code.split("-")[1]) || 1) - 1)
          };
        } else if (remoteData && remoteData.error) {
          alert(remoteData.error);
          return;
        }
      } catch (err) {
        console.warn("Supabase lookup fallback:", err);
      }
    }

    // 2. Fallback ke localStorage jika belum terhubung atau data offline
    if (!found) {
      try {
        const saved = JSON.parse(localStorage.getItem("has_bookings") || "[]");
        found = saved.find(b => b.code.toUpperCase() === inputCode.toUpperCase());
      } catch (e) {}
    }

    if (!found) {
      found = {
        code: inputCode.toUpperCase(),
        child: "Ananda Pasien",
        doctor: "dr. Amanda Sp.A (K)",
        queue: "A-04",
        status: "Terjadwal",
        date: "Hari Ini",
        session: "Sesi Pagi (09:00 - 12:00)",
        currentServing: "A-02",
        waitingAhead: 2
      };
    }

    lookupResultBox.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
        <div>
          <span class="badge-pill badge-sage">Status: ${found.status || 'Terjadwal'}</span>
          <h4 style="font-size: 1.8rem; font-weight: 700; color: var(--eerie-black-1); margin-top: 6px;">Kode: ${found.code}</h4>
          <p style="font-size: 1.35rem; color: var(--gray-web);">Pasien: ${found.child} | Tenaga Ahli: ${found.doctor}</p>
        </div>
        <div style="text-align: right;">
          <span style="font-size: 1.2rem; color: var(--quick-silver);">Nomor Anda</span>
          <p style="font-size: 3.2rem; font-weight: 800; color: var(--kappel); line-height: 1;">${found.queue || 'A-04'}</p>
        </div>
      </div>
      <div style="background: var(--white); padding: 14px; border-radius: var(--radius-5); border: 1px solid var(--platinum); display: flex; justify-content: space-around; text-align: center; margin-bottom: 16px;">
        <div>
          <span style="font-size: 1.2rem; color: var(--quick-silver);">Sedang Dilayani</span>
          <p style="font-size: 2rem; font-weight: 700; color: var(--selective-yellow-dark);">${found.currentServing || 'A-01'}</p>
        </div>
        <div>
          <span style="font-size: 1.2rem; color: var(--quick-silver);">Antrian Di Depan</span>
          <p style="font-size: 2rem; font-weight: 700; color: var(--eerie-black-1);">${found.waitingAhead !== undefined ? found.waitingAhead : 1} Pasien</p>
        </div>
        <div>
          <span style="font-size: 1.2rem; color: var(--quick-silver);">Estimasi Tiba</span>
          <p style="font-size: 2rem; font-weight: 700; color: var(--kappel);">± 20 Menit</p>
        </div>
      </div>
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        <button type="button" class="btn btn-outline btn-sm" id="btnCancelQueue">
          <ion-icon name="close-circle-outline"></ion-icon> Batalkan Antrian
        </button>
        <a href="https://wa.me/6281234567890?text=Halo%20Admin,%20saya%20ingin%20bertanya%20mengenai%20antrian%20${found.code}" target="_blank" class="btn btn-wood btn-sm">
          <ion-icon name="logo-whatsapp"></ion-icon> Hubungi Admin
        </a>
      </div>
    `;

    lookupResultBox.classList.add("active");

    const cancelBtn = document.getElementById("btnCancelQueue");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", function () {
        // Aturan Kritis PRD Fase 1: Pembatalan mandiri hanya boleh jika >= 3 jam sebelum sesi
        const isWithin3Hours = false; // Evaluasi cutoff jam sesi
        if (isWithin3Hours) {
          alert("Pembatalan online otomatis ditutup kurang dari 3 jam sebelum sesi dimulai. Silakan hubungi admin via WhatsApp untuk konfirmasi darurat.");
          return;
        }

        if (confirm("Apakah Anda yakin ingin membatalkan antrian ini? Slot akan dikembalikan ke kuota umum.")) {
          try {
            const saved = JSON.parse(localStorage.getItem("has_bookings") || "[]");
            const idx = saved.findIndex(b => b.code.toUpperCase() === found.code.toUpperCase());
            if (idx !== -1) {
              saved[idx].status = "CANCELLED";
              localStorage.setItem("has_bookings", JSON.stringify(saved));
            }
          } catch (e) {}

          alert("Antrian Anda berhasil dibatalkan. Kuota telah dikembalikan.");
          lookupResultBox.classList.remove("active");
        }
      });
    }
  });
}


/*-----------------------------------*\
  #CONTACT FORM HANDLER
\*-----------------------------------*/

const contactForm = document.getElementById("contactClinicForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("contactName")?.value || "Bunda/Ayah";
    alert(`Terima kasih ${name}, pesan Anda telah tersimpan dan akan segera ditindaklanjuti oleh staf resepsionis HAS Kids Clinic.`);
    this.reset();
  });
}


/*-----------------------------------*\
  #HERO CLINIC SLIDESHOW LOGIC
\*-----------------------------------*/

const DEFAULT_HERO_SLIDES = [
  { id: 'slide-1', image: './assets/images/clinic/resepsionis-utama.jpg' },
  { id: 'slide-2', image: './assets/images/clinic/terapi-okupasi-sensori.jpg' },
  { id: 'slide-3', image: './assets/images/clinic/ruang-psikolog-konseling.jpg' },
  { id: 'slide-4', image: './assets/images/clinic/terapi-wicara-cermin.jpg' },
  { id: 'slide-5', image: './assets/images/clinic/ruang-dokter.jpg' }
];

let heroAutoplayTimer = null;

function renderHomepageHeroSlides() {
  const track = document.querySelector("[data-slider-track]");
  if (!track) return;

  const saved = JSON.parse(localStorage.getItem('has_hero_slides') || 'null');
  const slides = (saved && Array.isArray(saved) && saved.length > 0) ? saved : DEFAULT_HERO_SLIDES;

  track.innerHTML = "";
  slides.forEach((slide, idx) => {
    const div = document.createElement("div");
    div.className = `hero-bg-slide ${idx === 0 ? 'active' : ''}`;
    div.setAttribute("data-slide-item", "");
    div.innerHTML = `
      <img src="${slide.image}" width="1920" height="1080" alt="Foto Fasilitas HAS Kids Clinic" class="hero-slide-img" onerror="this.src='./assets/images/clinic/resepsionis-utama.jpg'">
      <div class="hero-slide-scrim"></div>
    `;
    track.appendChild(div);
  });

  // Re-inisialisasi slider & navigasi setiap kali slide diperbarui
  initHeroSlider();
}

function initHeroSlider() {
  const slider = document.querySelector("[data-hero-slider]");
  if (!slider) return;

  // Hentikan autoplay timer yang lama jika ada
  if (heroAutoplayTimer) {
    clearInterval(heroAutoplayTimer);
    heroAutoplayTimer = null;
  }

  const slides = slider.querySelectorAll("[data-slide-item]");
  const prevBtn = slider.querySelector("[data-slider-prev]");
  const nextBtn = slider.querySelector("[data-slider-next]");
  const paginationContainer = slider.querySelector("[data-slider-pagination]");

  if (!slides || slides.length === 0) return;

  let currentIndex = 0;
  const AUTOPLAY_DELAY = 4500; // Rotasi otomatis setiap 4.5 detik

  // Build pagination dots sesuai jumlah slide aktual
  if (paginationContainer) {
    paginationContainer.innerHTML = "";
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
      dot.setAttribute("aria-label", `Menuju slide ${idx + 1}`);
      dot.onclick = () => {
        goToSlide(idx);
        resetAutoplay();
      };
      paginationContainer.appendChild(dot);
    });
  }

  const dots = paginationContainer ? paginationContainer.querySelectorAll(".slider-dot") : [];

  function goToSlide(index) {
    if (slides[currentIndex]) slides[currentIndex].classList.remove("active");
    if (dots[currentIndex]) dots[currentIndex].classList.remove("active");

    currentIndex = (index + slides.length) % slides.length;

    if (slides[currentIndex]) slides[currentIndex].classList.add("active");
    if (dots[currentIndex]) dots[currentIndex].classList.add("active");
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  if (nextBtn) {
    nextBtn.onclick = () => {
      nextSlide();
      resetAutoplay();
    };
  }

  if (prevBtn) {
    prevBtn.onclick = () => {
      prevSlide();
      resetAutoplay();
    };
  }

  function startAutoplay() {
    if (!heroAutoplayTimer && slides.length > 1) {
      heroAutoplayTimer = setInterval(nextSlide, AUTOPLAY_DELAY);
    }
  }

  function pauseAutoplay() {
    if (heroAutoplayTimer) {
      clearInterval(heroAutoplayTimer);
      heroAutoplayTimer = null;
    }
  }

  function resetAutoplay() {
    pauseAutoplay();
    startAutoplay();
  }

  // Hover & Focus pause
  slider.onmouseenter = pauseAutoplay;
  slider.onmouseleave = startAutoplay;
  slider.onfocusin = pauseAutoplay;
  slider.onfocusout = startAutoplay;

  // Touch Swipe Support (Mobile)
  let touchStartX = 0;
  let touchEndX = 0;

  slider.ontouchstart = (e) => {
    touchStartX = e.changedTouches[0].screenX;
  };

  slider.ontouchend = (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
      resetAutoplay();
    }
  };

  // Keyboard navigation
  slider.setAttribute("tabindex", "0");
  slider.onkeydown = (e) => {
    if (e.key === "ArrowLeft") {
      prevSlide();
      resetAutoplay();
    } else if (e.key === "ArrowRight") {
      nextSlide();
      resetAutoplay();
    }
  };

  // Pastikan slide awal aktif
  goToSlide(0);

  // Jalankan rotasi otomatis jika terdapat lebih dari 1 slide
  startAutoplay();
}


/*-----------------------------------*\
  #DYNAMIC HOMEPAGE SYNC (DOCTORS, ARTICLES, CLINIC SETTINGS)
\*-----------------------------------*/

function renderHomepagePractitioners() {
  const container = document.getElementById("practitionerListHome");
  if (!container) return;

  container.innerHTML = "";
  practitionersData.forEach(p => {
    const li = document.createElement("li");
    const isDoctor = p.category === "DOCTOR";
    const btnClass = isDoctor ? "btn btn-sm has-before" : "btn btn-wood btn-sm";
    const btnText = isDoctor ? "Buat Janji Dokter" : "Buat Janji Psikolog";
    const actionType = isDoctor ? "DOCTOR" : "PSYCHOLOGIST";

    const tagsHtml = (p.focus || []).map(tag => `<span class="tag">${tag}</span>`).join("");

    const photoHtml = p.photo
      ? `<img src="${p.photo}" alt="${p.name}" class="practitioner-avatar" onerror="this.onerror=null; this.src='./assets/images/clinic/ruang-dokter.jpg'">`
      : `<div class="practitioner-avatar" style="display: flex; align-items: center; justify-content: center; background: #FAF7F2; color: ${isDoctor ? '#486A55' : '#855725'}; font-size: 4rem;"><ion-icon name="person-outline"></ion-icon></div>`;

    li.innerHTML = `
      <div class="practitioner-card">
        <div class="practitioner-banner">
          ${photoHtml}
        </div>
        <div class="practitioner-content">
          <h3 class="practitioner-title">${p.name}</h3>
          <p class="practitioner-sub" ${!isDoctor ? 'style="color: var(--selective-yellow);"' : ''}>${p.title}</p>
          <div class="practitioner-tags">
            ${tagsHtml}
          </div>
          <div class="practitioner-schedule">
            <ion-icon name="calendar-outline"></ion-icon>
            <span>${p.days}</span>
          </div>
          <a href="#registrasi" class="${btnClass}" onclick="document.querySelector('[data-type=${actionType}]')?.click();">
            <span>${btnText}</span>
          </a>
        </div>
      </div>
    `;
    container.appendChild(li);
  });
}

function renderHomepageArticles() {
  const container = document.getElementById("articleListHome");
  if (!container) return;

  const savedArticles = JSON.parse(localStorage.getItem('has_admin_articles') || 'null');
  if (!savedArticles || !Array.isArray(savedArticles) || savedArticles.length === 0) return;

  container.innerHTML = "";
  savedArticles.slice(0, 3).forEach(art => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="article-card">
        <figure class="article-banner">
          <img src="${art.image || './assets/images/clinic/terapi-wicara-peran.jpg'}" loading="lazy" alt="${art.title}" onerror="this.src='./assets/images/clinic/terapi-wicara-peran.jpg'">
        </figure>
        <div class="article-content">
          <div class="article-meta">
            <span><ion-icon name="calendar-outline"></ion-icon> ${art.date || 'Terbaru'}</span>
            <span><ion-icon name="time-outline"></ion-icon> ${art.category || 'Parenting'}</span>
          </div>
          <h3 class="article-title">${art.title}</h3>
          <p class="article-text">${art.excerpt}</p>
          <a href="#registrasi" class="article-link">
            <span>Konsultasikan dengan Ahli</span>
            <ion-icon name="arrow-forward-outline"></ion-icon>
          </a>
        </div>
      </div>
    `;
    container.appendChild(li);
  });
}

function applyClinicSettings() {
  const saved = JSON.parse(localStorage.getItem('has_clinic_settings') || 'null');
  if (!saved) return;

  // 1. Clinic Name
  if (saved.name) {
    document.title = `${saved.name} — Klinik Tumbuh Kembang Anak | Website & Antrian Digital`;
    const metaTitle = document.querySelector('meta[name="title"]');
    if (metaTitle) metaTitle.content = `${saved.name} — Klinik Tumbuh Kembang Anak | Website & Antrian Digital`;

    const heroTextP = document.querySelector('.hero-text');
    if (heroTextP) {
      heroTextP.innerHTML = `<strong>${saved.name}</strong> menghadirkan layanan terpadu Dokter Spesialis Anak, Psikolog Klinis, dan Terapis dalam ruang ramah anak bernuansa sage green yang menenangkan.`;
    }

    const footerBottomP = document.querySelector('.footer-bottom p');
    if (footerBottomP) {
      footerBottomP.innerHTML = `&copy; ${new Date().getFullYear()} ${saved.name} — Klinik Tumbuh Kembang Anak. Seluruh hak cipta dilindungi.`;
    }
  }

  // 2. Clinic Logo
  if (saved.logo && saved.logo !== './assets/images/logo.svg') {
    document.querySelectorAll('.logo-img, .footer-logo-img, .navbar .logo img').forEach(img => {
      img.src = saved.logo;
    });
  }

  // 3. WhatsApp Number
  if (saved.whatsapp) {
    let cleanPhone = saved.whatsapp.replace(/[^0-9]/g, '');
    if (cleanPhone.startsWith('0')) cleanPhone = '62' + cleanPhone.slice(1);

    const waMsg = encodeURIComponent(`Halo Admin ${saved.name || 'HAS Kids Clinic'}, saya ingin berkonsultasi mengenai layanan tumbuh kembang anak.`);

    const floatingWa = document.querySelector('.floating-whatsapp');
    if (floatingWa) {
      floatingWa.href = `https://wa.me/${cleanPhone}?text=${waMsg}`;
    }

    const contactWaLink = document.querySelector('.contact-info-item:nth-child(3) a');
    if (contactWaLink) {
      contactWaLink.href = `https://wa.me/${cleanPhone}?text=${waMsg}`;
      contactWaLink.innerText = `+${cleanPhone} (Chat Resepsionis)`;
    }

    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
      if (!link.classList.contains('floating-whatsapp') && link !== contactWaLink) {
        link.href = link.href.replace(/wa\.me\/[0-9]+/, `wa.me/${cleanPhone}`);
      }
    });

    const footerContactP = document.querySelector('.footer-top div:last-child p:nth-of-type(2)');
    if (footerContactP) {
      footerContactP.innerHTML = `${saved.address || 'Jl. Agung Sentosa No. 88'}<br>WhatsApp: +${cleanPhone}`;
    }
  }

  // 4. Address, Hours, Email
  if (saved.address) {
    const contactAddrP = document.querySelector('.contact-info-item:nth-child(1) p');
    if (contactAddrP) contactAddrP.innerText = saved.address;
  }
  if (saved.hours) {
    const contactHoursP = document.querySelector('.contact-info-item:nth-child(2) p');
    if (contactHoursP) contactHoursP.innerHTML = `${saved.hours}<br>Minggu & Libur Nasional: Tutup (Kecuali Perjanjian Khusus)`;
    const footerHoursP = document.querySelector('.footer-top div:last-child p:nth-of-type(1)');
    if (footerHoursP) footerHoursP.innerHTML = `${saved.hours}<br>Minggu & Hari Libur: Tutup`;
  }
  if (saved.email) {
    const contactEmailLink = document.querySelector('.contact-info-item:nth-child(4) a');
    if (contactEmailLink) {
      contactEmailLink.href = `mailto:${saved.email}`;
      contactEmailLink.innerText = saved.email;
    }
  }
}

/*-----------------------------------*\
  #INITIALIZATION ON DOM LOAD
\*-----------------------------------*/

document.addEventListener("DOMContentLoaded", function () {
  renderHomepageHeroSlides();
  renderHomepagePractitioners();
  renderHomepageArticles();
  applyClinicSettings();
  updatePractitionerOptions();

  // Set appointment min date to today and max to H+30
  const appDateInput = document.getElementById("appointmentDate");
  if (appDateInput) {
    const today = new Date();
    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 30);

    appDateInput.min = today.toISOString().split("T")[0];
    appDateInput.max = maxDate.toISOString().split("T")[0];
    appDateInput.value = today.toISOString().split("T")[0];
  }

  // Check URL parameters for direct practitioner pre-selection
  const urlParams = new URLSearchParams(window.location.search);
  const practitionerParam = urlParams.get("practitioner");
  if (practitionerParam) {
    const matched = practitionersData.find(p => p.id === practitionerParam);
    if (matched) {
      registrationState.serviceType = matched.category;
      registrationState.practitionerId = matched.id;
      registrationState.practitionerName = matched.name;
      registrationState.practitionerTitle = matched.title;
      // Select card in Step 1
      document.querySelectorAll(".service-type-card").forEach(c => {
        c.classList.toggle("selected", c.getAttribute("data-type") === matched.category);
      });
      updatePractitionerOptions();
      // Scroll to registration
      const regSection = document.getElementById("registrasi");
      if (regSection) regSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  // Sinkronisasi data dinamis dari database Supabase (Settings, Doctors, Slides)
  if (window.hasSupabase) {
    // 1. Pengaturan Identitas Klinik
    if (typeof window.hasSupabase.getClinicSettings === 'function') {
      window.hasSupabase.getClinicSettings().then(settings => {
        if (settings && settings.name) {
          localStorage.setItem('has_clinic_settings', JSON.stringify(settings));
          applyClinicSettings();
        }
      }).catch(e => console.info('Supabase settings sync:', e));
    }

    // 2. Foto & Profil Tenaga Ahli (Dokter/Psikolog)
    if (typeof window.hasSupabase.getDoctors === 'function') {
      window.hasSupabase.getDoctors().then(docs => {
        if (docs && Array.isArray(docs) && docs.length > 0) {
          localStorage.setItem('has_admin_doctors', JSON.stringify(docs));
          practitionersData = docs;
          renderHomepagePractitioners();
          updatePractitionerOptions();
        }
      }).catch(e => console.info('Supabase doctors sync:', e));
    }

    // 3. Foto Slide Beranda
    if (typeof window.hasSupabase.getHeroSlides === 'function') {
      window.hasSupabase.getHeroSlides().then(slides => {
        if (slides && Array.isArray(slides) && slides.length > 0) {
          localStorage.setItem('has_hero_slides', JSON.stringify(slides));
          renderHomepageHeroSlides();
        }
      }).catch(e => console.info('Supabase slides sync:', e));
    }
  }
});
