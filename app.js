const FACULTY_DATA = [
  { name: "SINDADUL ALAM", qualification: "M.A, B.Ed", subject: "Bengali", cat: "Bengali", image: "assets/faculty_b64/faculty_1.jpg" },
  { name: "MD ZENAREL ALAM", qualification: "M.A, B.Ed", subject: "English", cat: "English", image: "assets/faculty_b64/faculty_2.jpg" },
  { name: "KHURSED ALI", qualification: "M.Sc, B.Ed", subject: "Mathematics", cat: "Math", image: "assets/faculty_b64/faculty_3.jpg" },
  { name: "JAMSED ALI", qualification: "M.A, B.Ed", subject: "Bengali", cat: "Bengali", image: "assets/faculty_b64/faculty_4.jpg" },
  { name: "HOBIKUL ISLAM", qualification: "Faculty", subject: "Chemistry", cat: "Science", image: "assets/faculty_b64/faculty_5.jpg" },
  { name: "MD MAHMOODUR RAHAMAN", qualification: "Faculty", subject: "Chemistry", cat: "Science", image: "assets/faculty_b64/faculty_5.jpg" },
  { name: "RISHA KUNDU", qualification: "Faculty", subject: "English", cat: "English", image: "assets/faculty_b64/faculty_6.jpg" },
  { name: "MANJHAR ALAM", qualification: "Faculty", subject: "Bengali", cat: "Bengali", image: "assets/faculty_b64/faculty_7.jpg" },
  { name: "MASIDUR RAHAMAN", qualification: "M.A, B.Ed", subject: "English", cat: "English", image: "assets/faculty_b64/faculty_5.jpg" },
  { name: "SOHEL RANA", qualification: "Faculty", subject: "History", cat: "Humanities", image: "assets/faculty_b64/faculty_5.jpg" },
  { name: "MOFASSEL HOQUE", qualification: "H.S", subject: "Assistant Teacher", cat: "Others", image: "assets/faculty_b64/faculty_8.jpg" },
  { name: "MUNJERUL ISLAM", qualification: "Faculty", subject: "Mathematics", cat: "Math", image: "assets/faculty_b64/faculty_9.jpg" },
  { name: "ASADUJ JAMAN NUR", qualification: "Faculty", subject: "Arabic", cat: "Others", image: "assets/faculty_b64/faculty_5.jpg" },
  { name: "MD SUAVE RAHAMAN", qualification: "H.S", subject: "English", cat: "English", image: "assets/faculty_b64/faculty_5.jpg" },
  { name: "ATAHAR ALAM", qualification: "M.A, D.El.Ed", subject: "Arabic", cat: "Others", image: "assets/faculty_b64/faculty_5.jpg" },
  { name: "AHAMMED MUSTAK", qualification: "Faculty", subject: "General", cat: "Others", image: "assets/faculty_b64/faculty_5.jpg" },
  { name: "WASIM REJA", qualification: "M.A, B.Ed", subject: "English", cat: "English", image: "assets/faculty_b64/faculty_5.jpg" },
  { name: "TARIK ANWAR", qualification: "M.A, B.Ed", subject: "Geography", cat: "Humanities", image: "assets/faculty_b64/faculty_10.jpg" },
  { name: "TOFIKUL ISLAM", qualification: "M.A, D.El.Ed", subject: "Bengali", cat: "Bengali", image: "assets/faculty_b64/faculty_11.jpg" },
  { name: "JAHABAD HOSSAIN", qualification: "B.A, B.Ed, M.A (Appearing)", subject: "English", cat: "English", image: "assets/faculty_b64/faculty_12.jpg" },
  { name: "RUHANA SABERIN", qualification: "H.S, GNM", subject: "Social Science", cat: "Humanities", image: "assets/faculty_b64/faculty_13.jpg" },
  { name: "NAJIR HOSSAIN", qualification: "B.Sc, B.Ed", subject: "Mathematics", cat: "Math", image: "assets/faculty_b64/faculty_14.jpg" },
  { name: "RIJWAN ALAM", qualification: "B.Tech (Appearing)", subject: "General Science", cat: "Science", image: "assets/faculty_b64/faculty_15.jpg" },
  { name: "NOOR MAHAMMED", qualification: "M.A, B.Ed", subject: "Geography", cat: "Humanities", image: "assets/faculty_b64/faculty_16.jpg" },
  { name: "TAHERA KHATUN", qualification: "B.Sc, B.Ed", subject: "General Science", cat: "Science", image: "assets/faculty_b64/faculty_17.jpg" },
  { name: "TARIKUL ISLAM", qualification: "B.Sc, D.El.Ed, B.Ed (Appearing)", subject: "Mathematics", cat: "Math", image: "assets/faculty_b64/faculty_18.jpg" },
  { name: "ABDUL LATIF", qualification: "Faculty", subject: "History", cat: "Humanities", image: "assets/faculty_b64/faculty_19.jpg" },
  { name: "RAMENDRANATH SARKAR", qualification: "M.Sc, B.Ed", subject: "Mathematics", cat: "Math", image: "assets/faculty_b64/faculty_20.jpg" },
  { name: "REJAUL KARIM", qualification: "M.A, B.Ed", subject: "Bengali", cat: "Bengali", image: "assets/faculty_b64/faculty_21.jpg" },
  { name: "HANSARAJ ROY", qualification: "M.Sc, B.Ed", subject: "Mathematics", cat: "Math", image: "assets/faculty_b64/faculty_22.jpg" },
  { name: "SARIFUL ISLAM", qualification: "B.A, B.Ed", subject: "Geography", cat: "Humanities", image: "assets/faculty_b64/faculty_23.jpg" }
];

const GALLERY_IMAGES = [
  { src: "assets/gallery/6b12a08de4959.jpeg", alt: "Itahar Al-Ameen Mission Campus Activity" },
  { src: "assets/gallery/6b12a3b8cdff8.jpeg", alt: "Students and Teachers Gathering" },
  { src: "assets/gallery/6a8926b696c5f.jpeg", alt: "School Academic & Cultural Program" },
  { src: "assets/gallery/6a8927264e8a0.jpeg", alt: "Campus Event Celebration" },
  { src: "assets/gallery/6a89284bd0f52.jpeg", alt: "Students Classroom & Co-Curricular" },
  { src: "assets/gallery/6a8928688ce3a.jpeg", alt: "Mission Campus Moments" },
  { src: "assets/gallery/6a85cba35b7fa.jpg", alt: "School Campus View" },
  { src: "assets/gallery_b64/gallery_2.jpg", alt: "Annual Function & Cultural Program" },
  { src: "assets/gallery_b64/gallery_3.jpg", alt: "Student Felicitation & Awards" },
  { src: "assets/gallery_b64/gallery_4.jpg", alt: "Independence Day Celebration" },
  { src: "assets/gallery_b64/gallery_5.jpg", alt: "Classroom Learning Session" },
  { src: "assets/gallery_b64/gallery_6.jpg", alt: "Mission Assembly & Discipline" },
  { src: "assets/gallery_b64/gallery_7.jpg", alt: "Sports & Cultural Activities" },
  { src: "assets/gallery_b64/gallery_8.jpg", alt: "Science & Study Circle Session" },
  { src: "assets/gallery_b64/gallery_9.jpg", alt: "Itahar Al-Ameen Mission Students" },
  { src: "assets/images/68b284b510b47.jpeg", alt: "School Campus & Facilities" },
  { src: "assets/images/68b284b87868c.jpeg", alt: "Academic Excellence at Mission" },
  { src: "assets/images/68b284bbb354d.jpeg", alt: "Co-curricular & Community Event" }
];

document.addEventListener("DOMContentLoaded", () => {
  // Sticky header shadow
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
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
    slideIdx = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle("active", idx === slideIdx));
    dots.forEach((d, idx) => d.classList.toggle("active", idx === slideIdx));
  }
  dots.forEach((d, idx) => d.addEventListener("click", () => showSlide(idx)));
  setInterval(() => showSlide(slideIdx + 1), 5500);

  // Faculty rendering, filtering & search
  const facultyGrid = document.getElementById("facultyGrid");
  const facultySearch = document.getElementById("facultySearch");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const showAllBtn = document.getElementById("showAllFacultyBtn");
  let activeCat = "All";
  let showAll = false;

  function renderFaculty() {
    const q = (facultySearch?.value || "").trim().toLowerCase();
    const filtered = FACULTY_DATA.filter((f) => {
      const catOk = activeCat === "All" || f.cat === activeCat;
      const qOk = !q || f.name.toLowerCase().includes(q) || f.subject.toLowerCase().includes(q) || f.qualification.toLowerCase().includes(q);
      return catOk && qOk;
    });

    const visible = showAll || q || activeCat !== "All" ? filtered : filtered.slice(0, 12);
    facultyGrid.innerHTML = visible.map((f) => `
      <article class="faculty-card">
        <img src="${f.image}" alt="${f.name}" loading="lazy">
        <div class="faculty-body">
          <h3>${f.name}</h3>
          <p class="faculty-qual">${f.qualification || "Assistant Teacher"}</p>
          <span class="faculty-subj">${f.subject}</span>
        </div>
      </article>
    `).join("") || `<p style="grid-column:1/-1;text-align:center;color:var(--ink-500);">No matching faculty members found.</p>`;

    if (showAllBtn) {
      const needToggle = !q && activeCat === "All" && filtered.length > 12;
      showAllBtn.style.display = needToggle ? "inline-flex" : "none";
      showAllBtn.textContent = showAll ? "Show Fewer Teachers" : `View All ${filtered.length} Teachers`;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat;
      renderFaculty();
    });
  });
  facultySearch?.addEventListener("input", renderFaculty);
  showAllBtn?.addEventListener("click", () => {
    showAll = !showAll;
    renderFaculty();
  });
  renderFaculty();

  // Gallery rendering + Lightbox <dialog>
  const galleryGrid = document.getElementById("galleryGrid");
  const lightbox = document.getElementById("lightboxDialog");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  let lbIdx = 0;

  galleryGrid.innerHTML = GALLERY_IMAGES.map((img, idx) => `
    <button type="button" class="gallery-item" data-idx="${idx}" aria-label="View ${img.alt}">
      <img src="${img.src}" alt="${img.alt}" loading="lazy">
    </button>
  `).join("");

  function openLightbox(idx) {
    lbIdx = (idx + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    const item = GALLERY_IMAGES[lbIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = `${item.alt} (${lbIdx + 1} / ${GALLERY_IMAGES.length})`;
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

  // Parent / Fee Payment Dialog
  const portalDialog = document.getElementById("portalDialog");
  document.querySelectorAll("[data-open-portal]").forEach((btn) => {
    btn.addEventListener("click", () => portalDialog?.showModal());
  });
  document.getElementById("portalClose")?.addEventListener("click", () => portalDialog?.close());
  portalDialog?.addEventListener("click", (e) => {
    if (e.target === portalDialog) portalDialog.close();
  });

  // Enquiry Form Submission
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
    formStatus.textContent = `Thank you! Your admission enquiry for ${name} (${cls}) has been recorded. For immediate assistance, please call +91 9434854294 or +91 9064025151.`;
    enquiryForm.reset();
  });
});
