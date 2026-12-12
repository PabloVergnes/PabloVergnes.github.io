/* =========================================================
   ✏️ TES INFOS : modifie-les ici une seule fois,
   elles s'affichent sur toutes les pages (menu + bas de page).
   ========================================================= */
const INFOS = {
  nom: "Pablo Vergnes",
  sousTitre: "Engineering student at ENSEEIHT, Toulouse INP",
  email: "pablo.vergnes@etu.toulouse-inp.fr",
  telephone: "+33 6 77 22 19 02",
  adresse: "6 Rue Victor Hugo<br>31000 Toulouse, France",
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

const footer = document.getElementById("site-footer");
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
            Email: <a href="mailto:${INFOS.email}">${INFOS.email}</a>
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
  figures.forEach((f) => { f.classList.add("reveal"); io.observe(f); });
}
