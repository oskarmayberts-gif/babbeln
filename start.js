// Läuft als Erstes: merkt sich die gewählte Sprache, lädt nur deren Dateien und zeigt sonst die Sprachauswahl.
const SPRACHEN = {
  pl: { name: "Polnisch", gruss: "Cześć!", key: "babbeln1", dunkel: "#1f1013", mehr: ["grammatik.js", "dialoge.js"] },
  el: { name: "Griechisch", gruss: "Γεια σου!", key: "babbeln-gr1", dunkel: "#0c1a2b" },
  nl: { name: "Holländisch", gruss: "Hoi!", key: "babbeln-nl1", dunkel: "#1d120a" },
};
const lies = k => { try { return localStorage.getItem(k); } catch { return null; } };
// data-sprache steht in den Hüllen polnisch/ und griechisch/, damit schon installierte Apps ihre Sprache behalten
const WAHL = [location.hash.slice(1), lies("babbeln-sprache"), document.documentElement.dataset.sprache].find(c => c && Object.hasOwn(SPRACHEN, c));

function sprachwahl(zurueck) {
  const app = document.getElementById("app"), gelernt = c => { try { return Object.values(JSON.parse(lies(SPRACHEN[c].key)).w).filter(w => w[2]).length; } catch { return 0; } };
  app.style.height = "100%";
  app.innerHTML = `<div class="wahl"><h1>${zurueck ? "Welche Sprache jetzt?" : "Was möchtest du lernen?"}</h1>${Object.entries(SPRACHEN).map(([c, s]) => { const n = gelernt(c);
    return `<button data-c="${c}" class="w-${c}"><img src="sprachen/${c}/figur.svg" alt=""><span><b>${s.name}</b><small>${n ? `${n} ${n === 1 ? "Eintrag" : "Einträge"} gelernt` : s.gruss}</small></span></button>`; }).join("")}</div>`;
  scrollTo(0, 0);
  app.querySelectorAll("[data-c]").forEach(b => b.onclick = () => {
    const c = b.dataset.c; if (c === WAHL && zurueck) return zurueck();
    try { localStorage.setItem("babbeln-sprache", c); history.replaceState(null, "", location.pathname + location.search); } catch { location.hash = c; }
    location.reload();
  });
}

if (WAHL) {
  const ort = `sprachen/${WAHL}/`;
  document.head.append(Object.assign(document.createElement("link"), { rel: "stylesheet", href: ort + "farben.css" }));
  document.querySelector('meta[name=theme-color][media*=dark]').content = SPRACHEN[WAHL].dunkel;
  for (const f of [ort + "sprache.js", ort + "data.js", ...(SPRACHEN[WAHL].mehr || []).map(f => ort + f), ort + "ton.js", "paper.js", ort + "figur.js", "app.js"]) document.body.append(Object.assign(document.createElement("script"), { src: f, async: false }));
} else sprachwahl();
