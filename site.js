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

/* ✏️ LES ONGLETS DU MENU : [nom en anglais, nom en français, fichier]
   La version française de chaque page est dans le dossier fr/ (même nom de fichier).
   Pour ajouter un onglet : ajoute une ligne ici + crée le fichier .html dans les deux langues. */
const ONGLETS = [
  ["Welcome", "Accueil", "index.html"],
  ["Engineering courses", "Parcours ingénieur", "engineering-course.html"],
  ["International Mobility", "Mobilité internationale", "international-mobility.html"],
  ["Sustainability & Civic Engagement", "Développement durable & engagement", "sustainability-civic-engagement.html"],
  ["Sports & Activities", "Sports & activités", "sport-other-activities.html"],
  ["PPP Career Project", "Projet professionnel (PPP)", "career-development.html"],
];

/* ✏️ Textes communs aux pages, dans les deux langues */
const TXT = {
  en: { next: "Next", back: "Back to the start", thanks: "Thank you for your time!", contact: "My contact details", phone: "Phone", email: "Email", rights: "All rights reserved.", credits: "Photo credits: table tennis match, Arthur. Remote-controlled cars and student party, Photo7. Club hall, TT Passageois. Flags: own creation. Climate Fresk logo: La Fresque du Climat.", menu: "Menu", close: "Close", other: "FR", otherLabel: "Version française" },
  fr: { next: "Suivant", back: "Retour au début", thanks: "Merci pour votre temps\u00a0!", contact: "Mes coordonnées", phone: "Téléphone", email: "E-mail", rights: "Tous droits réservés.", credits: "Crédits photo{NB}: match de tennis de table, Arthur. Voitures télécommandées et soirée étudiante, Photo7. Salle du club, TT Passageois. Drapeaux{NB}: création personnelle. Logo Fresque du Climat{NB}: La Fresque du Climat.".replace(/\{NB\}/g, "\u00a0"), menu: "Menu", close: "Fermer", other: "EN", otherLabel: "English version" },
};

/* ---------------------------------------------------------
   Tu n'as normalement pas besoin de toucher la suite.
   --------------------------------------------------------- */
document.documentElement.classList.add("js");
const FR = /\/fr\//.test(location.pathname);
const T = FR ? TXT.fr : TXT.en;
const nomOnglet = (o) => (FR ? o[1] : o[0]);
const pageActuelle = location.pathname.split("/").pop() || "index.html";
const autreLangue = (FR ? "../" : "fr/") + pageActuelle;
const tel = INFOS.telephone.replace(/\s/g, "");
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Menu */
const header = document.getElementById("site-header");
if (header) {
  header.className = "site-header";
  header.innerHTML = `
    <div class="bar">
      <a class="brand" href="index.html">${INFOS.nom}</a>
      <div class="bar-right">
        <nav class="site-nav" id="site-nav" aria-label="Main">
          ${ONGLETS.map((o) =>
            `<a href="${o[2]}"${o[2] === pageActuelle ? ' aria-current="page"' : ""}>${nomOnglet(o)}</a>`).join("")}
        </nav>
        <a class="lang" href="${autreLangue}" hreflang="${FR ? "en" : "fr"}" title="${T.otherLabel}">${T.other}</a>
        <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav">${T.menu}</button>
      </div>
    </div>`;
  const btn = header.querySelector(".nav-toggle");
  btn.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    btn.setAttribute("aria-expanded", open);
    btn.textContent = open ? T.close : T.menu;
  });
}

/* Bandeau défilant sous l'accueil (reprend les onglets) */
const hero = document.querySelector(".hero");
if (hero) {
  const liens = ONGLETS.slice(1).map((o) => `<a href="${o[2]}">${nomOnglet(o)}</a>`).join("");
  hero.insertAdjacentHTML("afterend", `<nav class="marquee" aria-label="Sections"><div class="marquee-track">${liens}${liens}</div></nav>`);
}

/* Lien "chapitre suivant" en bas de chaque page */
const footer = document.getElementById("site-footer");
const i = ONGLETS.findIndex((o) => o[2] === pageActuelle);
if (footer && i >= 0) {
  const suivant = ONGLETS[(i + 1) % ONGLETS.length];
  const nom = nomOnglet(suivant), href = suivant[2];
  const label = i === ONGLETS.length - 1 ? T.back : T.next;
  footer.insertAdjacentHTML("beforebegin", `<a class="next" href="${href}"><div class="wrap"><small>${label}</small><strong>${nom}</strong><div class="bar-line"></div></div></a>`);
}

/* Bas de page */
if (footer) {
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <h2>${T.thanks}</h2>
        <div class="footer-contact">
          <h3>${T.contact}</h3>
          <p>
            ${INFOS.adresse}<br>
            ${T.phone}: <a href="tel:${tel}">${INFOS.telephone}</a><br>
            ${T.email}: <a href="mailto:${INFOS.email}">${INFOS.email}</a><br>
            <a href="${INFOS.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
          </p>
        </div>
      </div>
      <div class="footer-bottom">© Portfolio ${INFOS.nom}. ${T.rights}<br><span style="opacity:.75">${T.credits}</span></div>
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

/* Drapeaux des pays (page Mobilité) : images/flag-se.jpg, flag-us.jpg, flag-es.jpg,
   ajoutés automatiquement grâce à data-flag="se" / "us" / "es" sur chaque <article class="country">.
   Pour un nouveau pays : ajoute images/flag-XX.jpg et data-flag="XX". */
const racine = FR ? "../" : "";
document.querySelectorAll(".country[data-flag]").forEach((c) => {
  c.insertAdjacentHTML("afterbegin", `<div class="flag" aria-hidden="true"><img src="${racine}images/flag-${c.dataset.flag}.jpg" alt=""></div>`);
});

/* Sommaire de la page PPP : surligne la section en cours */
(() => {
  const nav = document.querySelector(".ppp-nav");
  if (!nav || !("IntersectionObserver" in window)) return;
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const seen = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id)));
    const current = links.map((a) => a.getAttribute("href").slice(1)).filter((id) => seen.has(id)).pop();
    links.forEach((a) => a.classList.remove("on"));
    if (current) {
      const a = map.get(current);
      a.classList.add("on");
      const w = nav.querySelector(".wrap");
      w.scrollTo({ left: a.offsetLeft - w.clientWidth / 2 + a.clientWidth / 2, behavior: "smooth" });
    }
  }, { rootMargin: "-170px 0px -60% 0px" });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
})();
