// Der Storch: 8 Stufen vom Ei bis zum Königsstorch. Richtig = eine Stufe vor, falsch = eine zurück.
const STAGES = ["Ein neues Ei. Wer schlüpft da wohl?", "Es knackt!", "Da schaut jemand raus!", "Ein Storchenküken!", "Die Beine werden länger!", "Ein junger Storch!", "Was für Flügel!", "Oranje! Der Königsstorch!"];
const STAGE_NAMES = ["Ei", "Ei mit Riss", "Schlüpfling", "Storchenküken", "großes Küken", "junger Storch", "Prachtstorch", "Königsstorch"];
function figure(n) {
  const O = "#e8590c", B = "#1f4e9c", Y = "#f7b32b", K = "#1b1f2b", W = "#fffdf8", G = "#d7dfea", H = "#8fb0e6", P = "#e2417f";
  const el = (d, f, t = "") => `<path d="${d}" fill="${f}" ${t && `transform="${t}"`}/>`, dot = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const feather = (x, y, a, w, h, c) => el(SHAPES.leaf, c, `translate(${x} ${y}) rotate(${a}) scale(${w} ${h})`), rim = `stroke="${G}" stroke-width="3"`;
  const eye = (x, y, r) => dot(x, y, r, K) + dot(x + r * .3, y - r * .3, r * .32, "#fff");
  const legs = (a, b, y) => `<path d="M${a} ${y}V184m-9 2l9-5 9 5M${b} ${y}V184m-9 2l9-5 9 5" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shadow = `<ellipse cx="100" cy="188" rx="58" ry="6" fill="${K}" opacity=".16"/>`;
  const EGG = "M100 66C132 66 152 110 152 138C152 168 130 187 100 187C70 187 48 168 48 138C48 110 68 66 100 66Z";
  const tulip = (x, y) => el(SHAPES.tulip, O, `translate(${x} ${y}) scale(20 20)`) + `<path d="M${x} ${y}v12m0 -2q-7 -1 -8 -8m8 8q7 -1 8 -8" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round"/>`;
  const band = `<g clip-path="url(#eg)"><path d="M40 118H160V172H40Z" fill="${B}"/><path d="M40 110H160V114H40ZM40 176H160V180H40Z" fill="${H}"/>${[64, 100, 136].map(x => tulip(x, 150)).join("")}</g>`;
  const clip = `<clipPath id="eg"><path d="${EGG}"/></clipPath>`;
  let s = "";
  if (n < 2) s = clip + `<path d="${EGG}" fill="#f1f6ff" stroke="${H}" stroke-width="2.5"/>` + band + [84, 100, 116].map(x => dot(x, 96, 4, B)).join("") + (n ? `<path clip-path="url(#eg)" d="M62 92L78 104L88 88L102 106L114 90L126 105L139 95L156 104" fill="none" stroke="${K}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>` : "");
  else if (n === 2) s = clip + `<circle cx="100" cy="108" r="42" fill="${W}" ${rim}/>` + eye(86, 104, 6) + eye(112, 104, 6) + el("M92 112L108 112L101 134Z", K) +
    `<clipPath id="lo"><path d="M30 134L56 128L70 142L84 128L100 142L116 128L130 142L146 128L170 134V200H30Z"/></clipPath><g clip-path="url(#lo)">${el(EGG, "#f1f6ff")}${band}</g>` + `<path d="M66 78C72 52 128 52 134 78L122 70L111 82L100 70L89 82L78 70Z" fill="#f1f6ff" stroke="${H}" stroke-width="2.5" stroke-linejoin="round"/>` + [88, 100, 112].map(x => dot(x, 65, 3, B)).join("");
  else if (n < 5) {
    const big = n === 4, y = big ? -16 : 0, neck = "M98 118C102 96 100 80 106 68L138 72C130 88 134 104 134 120Z";
    s = legs(86, 110, 150) + `<g transform="translate(0 ${y})">` + (big ? feather(62, 136, -100, 16, 34, K) + feather(62, 130, -80, 16, 32, K) : "") + (big ? `<path d="${neck}" fill="${W}" ${rim}/>` : "") + `<ellipse cx="96" cy="130" rx="44" ry="39" fill="${W}" ${rim}/>` + 
      `<circle cx="${big ? 124 : 116}" cy="${big ? 62 : 86}" r="${big ? 25 : 31}" fill="${W}" ${rim}/>` + (big ? `<path d="${neck}" fill="${W}"/>` : "") + (big ? el("M145 54L186 66L145 71Z", "#7a3b22") + eye(132, 57, 5.5) : `<path d="M112 56C108 46 114 42 118 45M119 56C121 46 127 46 128 50" fill="none" stroke="#b9c5d6" stroke-width="4.5" stroke-linecap="round"/>` + el("M143 80L172 90L143 97Z", K) + eye(124, 82, 6.5)) +
      `<g class="wing">${feather(104, 126, -112, 30, 50, G)}${big ? feather(98, 130, -108, 14, 34, K) : ""}</g></g>`;
  } else {
    const k = n - 5, fan = k ? [-128, -112, -96, -80, -64] : [];
    s = legs(84, 106, 128) + [-112, -98, -84].map((a, i) => feather(54, 118, a, 15, 34, i % 2 && k ? B : K)).join("") +
      fan.map((a, i) => feather(84, 104, a + 34, 24, 98 - Math.abs(i - 2) * 5, K) + feather(84, 104, a + 34, 17, 62, i % 2 ? (k === 2 ? O : H) : W)).join("") +
      `<path d="M42 112C44 84 84 78 106 84C118 74 112 56 118 40C124 22 150 24 152 42C153 56 138 62 138 78C140 108 126 138 88 138C60 138 42 130 42 112Z" fill="${W}" ${rim}/>` +
      el("M149 34L204 50L150 53Z", O) + `<path d="M151 44L196 49" stroke="#a63c05" stroke-width="2"/>` + eye(138, 40, 5.5) +
      (k ? el("M112 82C120 92 134 92 140 80L139 92C132 102 116 102 108 92Z", k === 2 ? O : H) : "") + (k === 2 ? el(SHAPES.tulip, P, "translate(125 116) scale(20 20)") : "") +
      `<g class="wing">${feather(108, 108, -104, 40, 74, K)}${feather(110, 104, -102, 34, 58, k ? "#eef3fb" : G)}${k ? feather(106, 106, -102, 14, 36, k === 2 ? O : B) : ""}</g>` +
      (k === 2 ? el("M116 28L111 0L124 11L135 -6L146 10L159 -1L155 26Z", Y) + dot(135, 18, 4.5, O) + dot(122, 21, 3, B) + dot(148, 19, 3, B) : "");
  }
  return `<svg class="fig" viewBox="-14 -8 228 204" role="img" aria-label="${STAGE_NAMES[n]}">${shadow}<g class="body">${s}</g></svg>`;
}
