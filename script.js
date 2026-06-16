/* ============================================================
   بيانات القالب — عدّل هذه القيم فقط لتخصيص البطاقة
   TEMPLATE DATA — Edit only these values to customize
   ============================================================ */

const CONFIG = {
  /* --- الأرقام --- */
  phoneNumber:    "ضع_الرقم_هنا",
  whatsappNumber: "ضع_رقم_الواتساب_هنا",

  /* --- الاسم والألقاب --- */
  fullName:    "محمدو ولد الرهينة",
  tagline:     "شخصية قيادية في التعليم والرياضة والعمل العام",

  /* --- المناصب (تظهر تحت الاسم) --- */
  positions: [
    "صاحب مجمع مدارس زمزم",
    "رئيس الرابطة الجهوية لكرة القدم بولاية نواكشوط الشمالية",
    "فاعل سياسي وناشط بارز في حزب الإنصاف"
  ],

  /* --- النبذة --- */
  bio: "محمدو ولد محمد ولد الرهينة شخصية موريتانية فاعلة في مجالات التعليم والرياضة والعمل العام، عُرف بحضوره في المبادرات المجتمعية ودوره في دعم المؤسسات التعليمية والأنشطة الرياضية.",

  /* --- بطاقات المجالات --- */
  cards: [
    {
      icon:    "🎓",
      title:   "التعليم",
      subtitle:"صاحب مجمع مدارس زمزم"
    },
    {
      icon:    "⚽",
      title:   "الرياضة",
      subtitle:"رئيس الرابطة الجهوية لكرة القدم بولاية نواكشوط الشمالية"
    },
    {
      icon:    "🏛️",
      title:   "العمل العام",
      subtitle:"فاعل سياسي وناشط في حزب الإنصاف"
    }
  ],

  /* --- الصور --- */
  profileImage: "images/profile.webp",
  galleryImages: [
    "images/gallery-1.webp",
    "images/gallery-2.webp",
    "images/gallery-3.webp",
    "images/gallery-4.webp",
    "images/gallery-5.webp",
    "images/gallery-6.webp"
  ],

  /* --- vCard --- */
  vcard: {
    firstName: "محمدو",
    lastName:  "ولد الرهينة",
    org:       "مجمع مدارس زمزم",
    title:     "شخصية قيادية في التعليم والرياضة والعمل العام"
  }
};

/* ============================================================
   LOGIC — لا داعي للتعديل هنا عادةً
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* --- تعبئة الاسم والألقاب --- */
  document.getElementById("full-name").textContent   = CONFIG.fullName;
  document.getElementById("tagline").textContent     = CONFIG.tagline;
  document.getElementById("bio-text").textContent    = CONFIG.bio;
  document.getElementById("profile-img").src         = CONFIG.profileImage;
  document.getElementById("profile-img").alt         = CONFIG.fullName;

  /* --- المناصب --- */
  const positionsEl = document.getElementById("positions");
  CONFIG.positions.forEach(pos => {
    const li = document.createElement("li");
    li.textContent = pos;
    positionsEl.appendChild(li);
  });

  /* --- بطاقات المجالات --- */
  const cardsGrid = document.getElementById("cards-grid");
  CONFIG.cards.forEach(card => {
    const div = document.createElement("div");
    div.className = "domain-card";
    div.innerHTML = `
      <span class="card-icon">${card.icon}</span>
      <h3 class="card-title">${card.title}</h3>
      <p class="card-subtitle">${card.subtitle}</p>
    `;
    cardsGrid.appendChild(div);
  });

  /* --- المعرض --- */
  const gallery = document.getElementById("gallery-grid");
  CONFIG.galleryImages.forEach((src, i) => {
    const img = document.createElement("img");
    img.src       = src;
    img.alt       = `صورة ${i + 1}`;
    img.className = "gallery-thumb";
    img.loading   = "lazy";
    img.addEventListener("click", () => openModal(src, `صورة ${i + 1}`));
    gallery.appendChild(img);
  });

  /* --- أزرار التواصل --- */
  document.getElementById("btn-call").href      = `tel:${CONFIG.phoneNumber}`;
  document.getElementById("btn-whatsapp").href  =
    `https://wa.me/${CONFIG.whatsappNumber.replace(/\D/g, "")}`;
  document.getElementById("btn-vcard").addEventListener("click", downloadVCard);

  /* --- مودال الصور --- */
  const modal      = document.getElementById("photo-modal");
  const modalImg   = document.getElementById("modal-img");
  const modalClose = document.getElementById("modal-close");

  function openModal(src, alt) {
    modalImg.src = src;
    modalImg.alt = alt;
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  /* --- تحميل vCard --- */
  function downloadVCard() {
    const { firstName, lastName, org, title } = CONFIG.vcard;
    const phone = CONFIG.phoneNumber;
    const vcf = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${CONFIG.fullName}`,
      `N:${lastName};${firstName};;;`,
      `ORG:${org}`,
      `TITLE:${title}`,
      `TEL;TYPE=CELL:${phone}`,
      "END:VCARD"
    ].join("\r\n");

    const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = `${firstName}-${lastName}.vcf`;
    a.click();
    URL.revokeObjectURL(url);
  }

  /* --- Scroll Reveal --- */
  const revealEls = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));
});