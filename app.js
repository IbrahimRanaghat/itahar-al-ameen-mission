const GALLERY_IMAGES = [
  { src: "assets/fb/cover.jpg", alt: "Itahar Al-Amin Mission Campus", cat: "Campus" },
  { src: "assets/fb/campus-wide.jpg", alt: "Campus & Students Assembly", cat: "Campus" },
  { src: "assets/fb/hostel.jpg", alt: "Itahar Al-Amin Mission Residential Hostel", cat: "Campus" },
  { src: "assets/fb/prayer-time.jpg", alt: "Morning Prayer Assembly at Mission", cat: "Campus" },
  { src: "assets/fb/madhyamik-2026.jpg", alt: "আমাদের সাফল্য মাধ্যমিক - 2026", cat: "Results" },
  { src: "assets/fb/admission-form.jpg", alt: "ভর্তির ফর্ম পাওয়া যাচ্ছে — Admission Form", cat: "Admission" },
  { src: "assets/fb/admission-open-1.jpg", alt: "Itahar Al-Amin Mission Admission Open", cat: "Admission" },
  { src: "assets/fb/admission-open-2.jpg", alt: "Admission Open — Class V to XI", cat: "Admission" },
  { src: "assets/fb/entrance-exam.jpg", alt: "প্রবেশিকা পরীক্ষা — Admission Entrance Test", cat: "Admission" },
  { src: "assets/fb/admission-banner.jpg", alt: "ভর্তির জন্য যোগাযোগ করুন", cat: "Admission" },
  { src: "assets/fb/independence-day.jpg", alt: "Independence Day Celebration at Itahar Al-Amin Mission", cat: "Events" },
  { src: "assets/fb/event-1.jpg", alt: "Annual Cultural & School Program", cat: "Events" },
  { src: "assets/fb/campus-event-2.jpg", alt: "Campus Program & Student Felicitation", cat: "Events" },
  { src: "assets/fb/campus-event-3.jpg", alt: "Annual Sports & Co-curricular Activities", cat: "Events" }
];

// Paste your Google Apps Script Web App URL here once deployed:
const GOOGLE_SCRIPT_URL = "";

document.addEventListener("DOMContentLoaded", () => {
  // Bilingual EN / বাংলা Toggle
  const langToggle = document.getElementById("langToggle");
  let currentLang = "en";
  langToggle?.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "bn" : "en";
    document.querySelectorAll("[data-en][data-bn]").forEach((el) => {
      el.textContent = el.dataset[currentLang];
    });
    langToggle.textContent = currentLang === "en" ? "বাংলা" : "EN";
    document.documentElement.lang = currentLang;
  });

  // Sticky header shadow
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header?.classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true });

  // Mobile nav toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  mobileToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Hero slideshow
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");
  let slideIdx = 0;
  function showSlide(i) {
    if (!slides.length) return;
    slideIdx = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle("active", idx === slideIdx));
    dots.forEach((d, idx) => d.classList.toggle("active", idx === slideIdx));
  }
  dots.forEach((d, idx) => d.addEventListener("click", () => showSlide(idx)));
  setInterval(() => showSlide(slideIdx + 1), 5500);

  // Gallery filter + Lightbox
  const galleryGrid = document.getElementById("galleryGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const lightbox = document.getElementById("lightboxDialog");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  let activeCat = "All";
  let currentList = [...GALLERY_IMAGES];
  let lbIdx = 0;

  function renderGallery() {
    currentList = activeCat === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.cat === activeCat);

    galleryGrid.innerHTML = currentList.map((img, idx) => `
      <button type="button" class="gallery-item" data-idx="${idx}" aria-label="View ${img.alt}">
        <img src="${img.src}" alt="${img.alt}" loading="lazy">
        <span class="gallery-caption">${img.alt}</span>
      </button>
    `).join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat;
      renderGallery();
    });
  });

  function openLightbox(idx) {
    if (!currentList.length) return;
    lbIdx = (idx + currentList.length) % currentList.length;
    const item = currentList[lbIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = `${item.alt} (${lbIdx + 1} / ${currentList.length})`;
    if (!lightbox.open) lightbox.showModal();
  }

  galleryGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".gallery-item");
    if (btn) openLightbox(Number(btn.dataset.idx));
  });
  document.getElementById("lbPrev")?.addEventListener("click", () => openLightbox(lbIdx - 1));
  document.getElementById("lbNext")?.addEventListener("click", () => openLightbox(lbIdx + 1));
  document.getElementById("lbClose")?.addEventListener("click", () => lightbox.close());
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox?.open) return;
    if (e.key === "ArrowLeft") openLightbox(lbIdx - 1);
    if (e.key === "ArrowRight") openLightbox(lbIdx + 1);
  });

  renderGallery();

  // Online Admission Enquiry Form (Google Sheet + WhatsApp + Reference ID)
  const enquiryForm = document.getElementById("enquiryForm");
  const formStatus = document.getElementById("formStatus");
  const whatsappBtn = document.getElementById("whatsappEnquiryBtn");

  function buildWhatsAppUrl(form) {
    const lines = [
      "*Itahar Al-Ameen Mission — Admission Enquiry*",
      `Student Name: ${form.studentName.value.trim()}`,
      `Guardian Name: ${form.guardianName.value.trim()}`,
      `Mobile: ${form.phone.value.trim()}`,
      `Section: ${form.gender.value}`,
      `Applying Class: ${form.targetClass.value}`,
      `Study Mode: ${form.modePref.value}`,
      form.prevSchool.value.trim() ? `Previous School: ${form.prevSchool.value.trim()}` : "",
      form.address.value.trim() ? `Address: ${form.address.value.trim()}` : "",
      form.message.value.trim() ? `Query: ${form.message.value.trim()}` : ""
    ].filter(Boolean);
    return `https://wa.me/919332226800?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  whatsappBtn?.addEventListener("click", () => {
    if (!enquiryForm.checkValidity()) {
      enquiryForm.reportValidity();
      return;
    }
    window.open(buildWhatsAppUrl(enquiryForm), "_blank", "noopener");
  });

  enquiryForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!enquiryForm.checkValidity()) {
      enquiryForm.reportValidity();
      return;
    }
    const name = enquiryForm.studentName.value.trim();
    const cls = enquiryForm.targetClass.value;
    const refId = `IAM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const waUrl = buildWhatsAppUrl(enquiryForm);
    const submitBtn = enquiryForm.querySelector('button[type="submit"]');

    if (GOOGLE_SCRIPT_URL) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";
      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          body: new FormData(enquiryForm)
        });
      } catch (err) {
        // Continue to show confirmation + WhatsApp option
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Admission Enquiry";
      }
    }

    formStatus.innerHTML = `
      <div style="margin-top:0.75rem;padding:0.9rem 1rem;background:var(--emerald-50);border:1px solid var(--emerald-100);border-radius:10px;">
        <strong>Enquiry Recorded (${refId})</strong><br>
        Thank you, ${name}! Your admission enquiry for <strong>${cls}</strong> is ready.
        <div style="margin-top:0.6rem;display:flex;flex-wrap:wrap;gap:0.6rem;align-items:center;">
          <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-primary" style="padding:0.45rem 0.9rem;font-size:0.84rem;">Send Details on WhatsApp</a>
          <a href="tel:+919332226800" style="font-size:0.84rem;font-weight:700;color:var(--emerald-800);">Or Call +91 93322 26800</a>
        </div>
      </div>
    `;
    enquiryForm.reset();
  });
});
