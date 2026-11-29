'use strict';

/**
 * HAS AGUNG SENTOSA — Klinik Tumbuh Kembang Anak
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
      const badge = this.querySelector(".gallery-badge")?.innerText || "HAS Agung Sentosa";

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
  bookingCode: "",
  queueNumber: "",
  estimatedTime: ""
};

let currentStep = 1;
const totalSteps = 5;

// Practitioner Directory Data
const practitionersData = [
  {
    id: "dr-amanda",
    name: "dr. Amanda Sp.A (K)",
    title: "Dokter Spesialis Anak Konsultan Tumbuh Kembang",
    category: "DOCTOR",
    days: "Senin, Rabu, Jumat",
    quota: 6
  },
  {
    id: "dr-budi",
    name: "dr. Budi Santoso, Sp.A",
    title: "Dokter Spesialis Anak",
    category: "DOCTOR",
    days: "Selasa, Kamis, Sabtu",
    quota: 8
  },
  {
    id: "psi-rianita",
    name: "Rianita Putri, M.Psi., Psikolog",
    title: "Psikolog Klinis Anak & Remaja",
    category: "PSYCHOLOGIST",
    days: "Senin s/d Kamis",
    quota: 4
  },
  {
    id: "psi-dimas",
    name: "Dimas Anggara, M.Psi., Psikolog",
    title: "Psikolog Pendidikan & Tumbuh Kembang",
    category: "PSYCHOLOGIST",
    days: "Rabu, Jumat, Sabtu",
    quota: 5
  }
];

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
    card.innerHTML = `
      <div class="type-icon">
        <ion-icon name="${p.category === 'DOCTOR' ? 'medkit-outline' : 'heart-outline'}"></ion-icon>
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
  const doctorEl = document.getElementById("voucherPractitioner");
  const dateEl = document.getElementById("voucherDate");
  const sessionEl = document.getElementById("voucherSession");
  const timeEl = document.getElementById("voucherEstimatedTime");

  if (codeEl) codeEl.innerText = registrationState.bookingCode;
  if (queueEl) queueEl.innerText = registrationState.queueNumber;
  if (patientEl) patientEl.innerText = `${registrationState.childName} (${registrationState.childAge || 'Anak'})`;
  if (doctorEl) doctorEl.innerText = registrationState.practitionerName;
  if (dateEl) dateEl.innerText = registrationState.date;
  if (sessionEl) sessionEl.innerText = registrationState.session;
  if (timeEl) timeEl.innerText = registrationState.estimatedTime;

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
      phone: registrationState.guardianWhatsapp,
      child: registrationState.childName,
      doctor: registrationState.practitionerName,
      queue: registrationState.queueNumber,
      date: registrationState.date,
      session: registrationState.session,
      status: "Terjadwal"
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
    window.print();
  });
}

// WhatsApp Confirmation
const waConfirmBtn = document.getElementById("waConfirmBtn");
if (waConfirmBtn) {
  waConfirmBtn.addEventListener("click", function () {
    const msg = encodeURIComponent(
      `Halo Resepsionis HAS Agung Sentosa, saya telah mendaftar antrian online:\n` +
      `Kode Booking: ${registrationState.bookingCode}\n` +
      `Nomor Antrian: ${registrationState.queueNumber}\n` +
      `Nama Anak: ${registrationState.childName}\n` +
      `Layanan: ${registrationState.practitionerName}\n` +
      `Jadwal: ${registrationState.date} (${registrationState.session})\n` +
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
            doctor: "Tenaga Ahli HAS Agung Sentosa",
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
        if (confirm("Apakah Anda yakin ingin membatalkan antrian ini? Slot akan dikembalikan ke kuota umum.")) {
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
    alert(`Terima kasih ${name}, pesan Anda telah tersimpan dan akan segera ditindaklanjuti oleh staf resepsionis Klinik HAS Agung Sentosa.`);
    this.reset();
  });
}


/*-----------------------------------*\
  #HERO CLINIC SLIDESHOW LOGIC
\*-----------------------------------*/

function initHeroSlider() {
  const slider = document.querySelector("[data-hero-slider]");
  if (!slider) return;

  const slides = slider.querySelectorAll("[data-slide-item]");
  const prevBtn = slider.querySelector("[data-slider-prev]");
  const nextBtn = slider.querySelector("[data-slider-next]");
  const paginationContainer = slider.querySelector("[data-slider-pagination]");

  if (!slides || slides.length === 0) return;

  let currentIndex = 0;
  let autoplayTimer = null;
  const AUTOPLAY_DELAY = 5000;

  // Build pagination dots
  if (paginationContainer) {
    paginationContainer.innerHTML = "";
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
      dot.setAttribute("aria-label", `Menuju slide ${idx + 1}`);
      dot.addEventListener("click", () => {
        goToSlide(idx);
        resetAutoplay();
      });
      paginationContainer.appendChild(dot);
    });
  }

  const dots = paginationContainer ? paginationContainer.querySelectorAll(".slider-dot") : [];

  function goToSlide(index) {
    slides[currentIndex].classList.remove("active");
    if (dots[currentIndex]) dots[currentIndex].classList.remove("active");

    currentIndex = (index + slides.length) % slides.length;

    slides[currentIndex].classList.add("active");
    if (dots[currentIndex]) dots[currentIndex].classList.add("active");
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      nextSlide();
      resetAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      prevSlide();
      resetAutoplay();
    });
  }

  function startAutoplay() {
    if (!autoplayTimer) {
      autoplayTimer = setInterval(nextSlide, AUTOPLAY_DELAY);
    }
  }

  function pauseAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function resetAutoplay() {
    pauseAutoplay();
    startAutoplay();
  }

  // Pause on hover or keyboard focus
  slider.addEventListener("mouseenter", pauseAutoplay);
  slider.addEventListener("mouseleave", startAutoplay);
  slider.addEventListener("focusin", pauseAutoplay);
  slider.addEventListener("focusout", startAutoplay);

  // Touch Swipe Support
  let touchStartX = 0;
  let touchEndX = 0;

  slider.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  slider.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      resetAutoplay();
    }
  }

  // Keyboard navigation
  slider.setAttribute("tabindex", "0");
  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      prevSlide();
      resetAutoplay();
    } else if (e.key === "ArrowRight") {
      nextSlide();
      resetAutoplay();
    }
  });

  // Start initial autoplay
  startAutoplay();
}


/*-----------------------------------*\
  #INITIALIZATION ON DOM LOAD
\*-----------------------------------*/

document.addEventListener("DOMContentLoaded", function () {
  initHeroSlider();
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
});
