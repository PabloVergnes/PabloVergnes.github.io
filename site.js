/* =========================================================
   ✏️ TES INFOS : modifie-les ici une seule fois,
   elles s'affichent sur toutes les pages (menu + bas de page).
   ========================================================= */
const INFOS = {
  nom: "Pablo Vergnes",
  email: "pablo.vergnes@etu.toulouse-inp.fr",
  telephone: "+33 6 77 22 19 02",
  adresse: "Toulouse, France",
  linkedin: "https://www.linkedin.com/in/pablo-vergnes/",
};

/* ✏️ LES ONGLETS DU MENU : [nom affiché, fichier]
   Pour ajouter un onglet : ajoute une ligne ici + crée le fichier .html
   (copie une page existante et change le contenu). */
const ONGLETS = [
  ["Welcome", "index.html"],
  ["Engineering courses", "engineering-course.html"],
  ["International Mobility", "international-mobility.html"],
  ["Sustainability & Civic Engagement", "sustainability-civic-engagement.html"],
  ["Sports & Activities", "sport-other-activities.html"],
  ["Career Development", "career-development.html"],
];

/* ---------------------------------------------------------
   Tu n'as normalement pas besoin de toucher la suite.
   --------------------------------------------------------- */
document.documentElement.classList.add("js");
const pageActuelle = location.pathname.split("/").pop() || "index.html";
const tel = INFOS.telephone.replace(/\s/g, "");
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Menu */
const header = document.getElementById("site-header");
if (header) {
  header.className = "site-header";
  header.innerHTML = `
    <div class="bar">
      <a class="brand" href="index.html">${INFOS.nom}</a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav class="site-nav" id="site-nav" aria-label="Main">
        ${ONGLETS.map(([nom, href]) =>
          `<a href="${href}"${href === pageActuelle ? ' aria-current="page"' : ""}>${nom}</a>`).join("")}
      </nav>
    </div>`;
  const btn = header.querySelector(".nav-toggle");
  btn.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    btn.setAttribute("aria-expanded", open);
    btn.textContent = open ? "Close" : "Menu";
  });
}

/* Bandeau défilant sous l'accueil (reprend les onglets) */
const hero = document.querySelector(".hero");
if (hero) {
  const liens = ONGLETS.slice(1).map(([nom, href]) => `<a href="${href}">${nom}</a>`).join("");
  hero.insertAdjacentHTML("afterend", `<nav class="marquee" aria-label="Sections"><div class="marquee-track">${liens}${liens}</div></nav>`);
}

/* Lien "chapitre suivant" en bas de chaque page */
const footer = document.getElementById("site-footer");
const i = ONGLETS.findIndex(([, href]) => href === pageActuelle);
if (footer && i >= 0) {
  const [nom, href] = ONGLETS[(i + 1) % ONGLETS.length];
  const label = i === ONGLETS.length - 1 ? "Back to the start" : "Next";
  footer.insertAdjacentHTML("beforebegin", `<a class="next" href="${href}"><div class="wrap"><small>${label}</small><strong>${nom}</strong><div class="bar-line"></div></div></a>`);
}

/* Bas de page */
if (footer) {
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <h2>Thank you for your time!</h2>
        <div class="footer-contact">
          <h3>My contact details</h3>
          <p>
            ${INFOS.adresse}<br>
            Phone: <a href="tel:${tel}">${INFOS.telephone}</a><br>
            Email: <a href="mailto:${INFOS.email}">${INFOS.email}</a><br>
            <a href="${INFOS.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
          </p>
        </div>
      </div>
      <div class="footer-bottom">© Portfolio ${INFOS.nom}. All rights reserved.</div>
    </div>`;
}

/* Images : si une image du dossier images/ manque, on essaie l'adresse
   de secours (data-orig). Si ça ne marche pas non plus, on la cache. */
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", function onErr() {
    if (img.dataset.orig && img.src !== img.dataset.orig) {
      img.src = img.dataset.orig;
    } else {
      img.removeEventListener("error", onErr);
      (img.closest("figure") || img).style.display = "none";
      img.closest(".block, .hero")?.classList.add("no-img");
    }
  });
  if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event("error"));
});

/* Apparition des images au défilement */
const figures = document.querySelectorAll(".block figure");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0, rootMargin: "0px 0px -8% 0px" });
  figures.forEach((f) => {
    f.querySelectorAll("img").forEach((im) => { im.loading = "eager"; });
    f.classList.add("reveal"); io.observe(f);
  });
}

/* Effet de profondeur (parallaxe légère) sur les photos */
const photos = [...document.querySelectorAll(".block figure:not(.doc) img, .hero-photo img")];
function parallaxe() {
  const h = innerHeight;
  photos.forEach((img) => {
    const r = img.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > h) return;
    const p = (r.top + r.height / 2 - h / 2) / h;
    img.style.translate = `0 ${(-p * 6).toFixed(2)}%`;
    img.style.scale = "1.12";
  });
}
if (!calme && innerWidth > 860) {
  addEventListener("scroll", () => requestAnimationFrame(parallaxe), { passive: true });
  setTimeout(parallaxe, 1600);
}

/* Défilement doux (bibliothèque Lenis) */
if (!calme) {
  const s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js";
  s.onload = () => {
    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -80 } });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  };
  document.head.appendChild(s);
}
