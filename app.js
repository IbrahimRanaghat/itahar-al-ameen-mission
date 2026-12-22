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

document.addEventListener("DOMContentLoaded", () => {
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

  // Enquiry Form
  const enquiryForm = document.getElementById("enquiryForm");
  const formStatus = document.getElementById("formStatus");
  enquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!enquiryForm.checkValidity()) {
      enquiryForm.reportValidity();
      return;
    }
    const name = enquiryForm.studentName.value.trim();
    const cls = enquiryForm.targetClass.value;
    formStatus.textContent = `Thank you, ${name}! Your admission enquiry for ${cls} has been noted. Please call +91 93322 26800 for immediate counselling and admission form details.`;
    enquiryForm.reset();
  });
});
