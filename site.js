/* =========================================================
   ✏️ TES INFOS : modifie-les ici une seule fois,
   elles s'affichent sur toutes les pages (menu + bas de page).
   ========================================================= */
const INFOS = {
  nom: "Pablo Vergnes",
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
const pageActuelle = location.pathname.split("/").pop() || "index.html";
const miniAile = `<svg viewBox="0 0 34 14" aria-hidden="true"><path d="M1 7 C3 2 10 1 17 2.5 S30 7 33 10 C24 9.5 12 10 5 10 C2 10 0 9 1 7Z" fill="#ffffff"/></svg>`;

const header = document.getElementById("site-header");
if (header) {
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html">${miniAile}${INFOS.nom}</a>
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
        <h2>Thank you for your time&nbsp;!</h2>
        <div class="footer-contact">
          <h3>My contact details</h3>
          <p>
            ${INFOS.adresse}<br>
            Phone : <a href="tel:${INFOS.telephone.replace(/\s/g, "")}">${INFOS.telephone}</a><br>
            E-Mail : <a href="mailto:${INFOS.email}">${INFOS.email}</a>
          </p>
        </div>
      </div>
      <div class="footer-bottom">© Portfolio ${INFOS.nom}. All rights reserved.</div>
    </div>`;
}

/* Dessin du profil d'aile (NACA 4412) + lignes d'air, calculé et ajouté dans chaque bandeau bleu */
function dessinAile() {
  const N = 90, C = 500, X0 = 640, Y0 = 175, a = -7 * Math.PI / 180;
  const m = 0.04, p = 0.4, t = 0.13, U = [], L = [];
  for (let i = 0; i < N; i++) {
    const x = (1 - Math.cos(Math.PI * i / (N - 1))) / 2;
    const yt = 5 * t * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x ** 2 + 0.2843 * x ** 3 - 0.1036 * x ** 4);
    const yc = x < p ? m / p ** 2 * (2 * p * x - x ** 2) : m / (1 - p) ** 2 * (1 - 2 * p + 2 * p * x - x ** 2);
    const th = Math.atan(x < p ? 2 * m / p ** 2 * (p - x) : 2 * m / (1 - p) ** 2 * (p - x));
    const tr = (xx, yy) => { xx -= 0.25; return [X0 + (xx * Math.cos(a) - yy * Math.sin(a) + 0.25) * C, Y0 - (xx * Math.sin(a) + yy * Math.cos(a)) * C]; };
    U.push(tr(x - yt * Math.sin(th), yc + yt * Math.cos(th)));
    L.push(tr(x + yt * Math.sin(th), yc - yt * Math.cos(th)));
  }
  const pt = (q) => q[0].toFixed(1) + "," + q[1].toFixed(1);
  const foil = "M" + [...U].reverse().concat(L.slice(1)).map(pt).join(" L") + "Z";
  const interp = (x, P) => { for (let i = 1; i < P.length; i++) if (P[i][0] >= x) { const [x1, y1] = P[i - 1], [x2, y2] = P[i]; return y1 + (y2 - y1) * (x - x1) / (x2 - x1 || 1); } return P[P.length - 1][1]; };
  const env = (x, P) => {
    const s = [...P].sort((u, v) => u[0] - v[0]), a0 = s[0], z = s[s.length - 1];
    if (x < a0[0]) return Math.exp(-(((x - a0[0]) / 90) ** 2)) * (a0[1] - Y0);
    if (x > z[0]) return Math.exp(-(((x - z[0]) / 260) ** 2)) * (z[1] - Y0);
    return interp(x, s) - Y0;
  };
  const smooth = (v) => v.map((_, i) => { let s = 0; for (let k = -3; k <= 3; k++) s += v[Math.min(v.length - 1, Math.max(0, i + k))]; return s / 7; });
  const XS = Array.from({ length: 160 }, (_, i) => -40 + i * 1280 / 159);
  const lines = [[-22, -48, -82, -125, -180, -245, U, 18, 260], [20, 46, 80, 122, 175, 235, L, 10, 300]].flatMap((g) => {
    const [P, up, w] = g.slice(6);
    return g.slice(0, 6).map((off) => {
      const d = Math.exp(-Math.abs(off) / 150);
      const ys = smooth(smooth(XS.map((x) => Y0 + off + env(x, P) * d - up * d * Math.exp(-(((x - X0 - 60) / w) ** 2)))));
      return "M" + XS.map((x, i) => x.toFixed(0) + "," + ys[i].toFixed(1)).join(" L");
    });
  });
  const c0 = U[0], c1 = U[N - 1];
  return `<svg class="flow" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g class="streams">${lines.map((d, i) => `<path d="${d}" style="--i:${i}"/>`).join("")}</g>
    <path class="foil" d="${foil}"/><line class="chord" x1="${c0[0]}" y1="${c0[1]}" x2="${c1[0]}" y2="${c1[1]}"/></svg>`;
}
const AILE = dessinAile();
document.querySelectorAll(".band").forEach((b) => b.insertAdjacentHTML("afterbegin", AILE));

/* Images : si une image du dossier images/ manque, on essaie l'adresse
   de secours (data-orig). Si ça ne marche pas non plus, on la cache. */
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", function onErr() {
    if (img.dataset.orig && img.src !== img.dataset.orig) {
      img.src = img.dataset.orig;
    } else {
      img.removeEventListener("error", onErr);
      (img.closest("figure, .portrait") || img).style.display = "none";
      img.closest(".block, .about")?.classList.add("no-img");
    }
  });
  if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event("error"));
});
