// Die Eule: 8 Stufen vom Ei bis zur Eule der Athene. Richtig = eine Stufe vor, falsch = eine zurück.
const STAGES = ["Ein neues Ei. Wer schlüpft da wohl?", "Es knackt!", "Da schaut jemand raus!", "Ein Eulenküken!", "Ganz schön flauschig!", "Eine junge Eule!", "Was für Flügel!", "Die Eule der Athene!"];
const STAGE_NAMES = ["Ei", "Ei mit Riss", "Schlüpfling", "Eulenküken", "Flauscheule", "junge Eule", "Prachteule", "Eule der Athene"];
function figure(n) {
  const B = "#0b5cad", H = "#4aa3df", T = "#d9622b", Y = "#f3b53f", K = "#0c2340", W = "#fff8ea", G = "#7c9a3d", S = "#d9e8f5";
  const el = (d, f, t = "") => `<path d="${d}" fill="${f}" ${t && `transform="${t}"`}/>`, dot = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const leaf = (x, y, a, w, h, c) => el(SHAPES.leaf, c, `translate(${x} ${y}) rotate(${a}) scale(${w} ${h})`);
  const eyes = (y, g, r, ring) => [100 - g, 100 + g].map(x => dot(x, y, r, ring) + dot(x, y, r * .74, W) + dot(x + (x < 100 ? 2 : -2), y, r * .46, K) + dot(x + (x < 100 ? 5 : -1), y - r * .18, r * .14, "#fff")).join("");
  const beak = (y, s) => el(`M${100 - 8 * s} ${y}L${100 + 8 * s} ${y}L100 ${y + 17 * s}Z`, Y), feet = `<path d="M82 174v10m-9 2l9-6 9 6M118 174v10m-9 2l9-6 9 6" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shadow = `<ellipse cx="100" cy="188" rx="58" ry="6" fill="${K}" opacity=".16"/>`;
  const EGG = "M100 66C132 66 152 110 152 138C152 168 130 187 100 187C70 187 48 168 48 138C48 110 68 66 100 66Z";
  const key = Array.from({ length: 7 }, (_, i) => `M${40 + i * 18} 158v-18h13v11h-6v-5`).join(""), wave = "M40 172q8 -9 16 0t16 0 16 0 16 0 16 0 16 0 16 0";
  const band = `<g clip-path="url(#eg)"><path d="M40 130H160V164H40Z" fill="${W}"/><path d="${key}" fill="none" stroke="${B}" stroke-width="4"/><path d="M40 122H160V127H40Z" fill="${T}"/><path d="${wave}" transform="translate(0 4)" fill="none" stroke="${W}" stroke-width="4"/></g>`;
  const clip = `<clipPath id="eg"><path d="${EGG}"/></clipPath>`;
  let s = "";
  if (n < 2) s = clip + el(EGG, H) + band + el("M80 82C70 94 64 108 62 118C58 104 66 86 80 82Z", "#cfe8fa") + [84, 100, 116].map(x => dot(x, 108, 4, W)).join("") + (n ? `<path clip-path="url(#eg)" d="M44 92L62 90L76 102L88 86L102 104L114 88L126 103L140 92L158 100" fill="none" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/>` : "");
  else if (n === 2) s = clip + dot(100, 108, 42, S) + eyes(106, 17, 16, "#b9d3ea") + beak(114, .8) +
    `<clipPath id="lo"><path d="M30 136L56 126L70 140L84 126L100 140L116 126L130 140L146 126L170 136V200H30Z"/></clipPath><g clip-path="url(#lo)">${el(EGG, H)}${band}</g>` + el("M66 80C72 54 128 54 134 80L122 72L111 84L100 72L89 84L78 72Z", H) + [88, 100, 112].map(x => dot(x, 66, 3, W)).join("");
  else if (n < 5) {
    const big = n === 4, fl = big ? 1 : .84;
    s = feet + `<g transform="translate(100 186) scale(${fl}) translate(-100 -186)">` + (big ? leaf(70, 66, -24, 18, 26, S) + leaf(130, 66, 24, 18, 26, S) : `<path d="M96 62C92 52 98 48 102 50M104 62C106 53 111 53 112 56" fill="none" stroke="${H}" stroke-width="4.5" stroke-linecap="round"/>`) +
      Array.from({ length: 16 }, (_, i) => { const a = i / 16 * 6.283; return dot(100 + 45 * Math.cos(a), 122 + 55 * Math.sin(a), 11, S); }).join("") + `<ellipse cx="100" cy="122" rx="48" ry="58" fill="${S}"/><ellipse cx="100" cy="140" rx="30" ry="32" fill="#fff"/>` +
      (big ? [[88, 132], [112, 132], [100, 146], [86, 156], [114, 156]].map(([x, y]) => leaf(x, y + 6, 180, 9, 11, "#a9cbe8")).join("") : "") +
      `<g class="wing">${leaf(58, 108, 196, 28, 52, big ? H : "#a9cbe8")}</g>${leaf(142, 108, 164, 28, 52, big ? H : "#a9cbe8")}` + eyes(98, 20, 20, big ? H : "#a9cbe8") + beak(106, 1) + "</g>";
  } else {
    const k = n - 5, open = k ? 1 : 0;
    const wing = m => { const a = open ? [150, 132, 114, 96] : [176, 168]; return a.map((g, i) => leaf(100 + m * 40, open ? 104 : 96, m * g, 30, open ? 84 - i * 5 : 74, [B, T, H, Y][open ? i : i * 2])).join(""); };
    s = `<g class="wing">${wing(-1)}</g>${wing(1)}` + feet + leaf(68, 64, -26, 24, 34, B) + leaf(132, 64, 26, 24, 34, B) +
      el("M100 50C140 50 152 84 150 120C148 160 130 180 100 180C70 180 52 160 50 120C48 84 60 50 100 50Z", B) + el("M100 112C126 112 132 132 128 150C124 168 114 174 100 174C86 174 76 168 72 150C68 132 74 112 100 112Z", W) +
      [[86, 126], [100, 126], [114, 126], [80, 140], [93, 140], [107, 140], [120, 140], [87, 154], [100, 154], [113, 154]].map(([x, y], i) => leaf(x, y + 12, 0, 10, 13, k ? [T, H, Y][i % 3] : H)).join("") +
      eyes(86, 22, 24, k ? Y : H) + beak(96, 1.15) +
      (k === 2 ? [-1, 1].map(m => [0, 1, 2, 3, 4].map(i => leaf(100 + m * (8 + i * 10), 50 + i * i * .9 - 2, m * (62 + i * 14), 13, 20, Y) + leaf(100 + m * (10 + i * 10), 50 + i * i * .9, m * (14 + i * 18), 11, 18, "#ffd97a")).join("")).join("") + dot(100, 48, 6, T) : "");
  }
  return `<svg class="fig" viewBox="-14 -6 228 202" role="img" aria-label="${STAGE_NAMES[n]}">${shadow}<g class="body">${s}</g></svg>`;
}
