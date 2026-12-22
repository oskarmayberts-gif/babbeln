// Der Hahn: 8 Stufen vom Ei bis zum König. Richtig = eine Stufe vor, falsch = eine zurück.
const STAGES = ["Ein neues Ei. Wer schlüpft da wohl?", "Es knackt!", "Da schaut jemand raus!", "Ein Küken!", "Ihm wächst ein Kamm!", "Ein junger Hahn!", "Was für Federn!", "Kukuryku! Der König!"];
const STAGE_NAMES = ["Ei", "Ei mit Riss", "Schlüpfling", "Küken", "großes Küken", "junger Hahn", "Prachthahn", "Königshahn"];
function figure(n) {
  const R = "#d3203b", G = "#0e8a4f", Y = "#ffc21a", P = "#ef3e8c", B = "#1c62c4", O = "#f47a1f", K = "#2b1015";
  const el = (d, f, t = "") => `<path d="${d}" fill="${f}" ${t && `transform="${t}"`}/>`, dot = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const feather = (x, y, a, w, h, c, c2) => `<g transform="translate(${x} ${y}) rotate(${a})">${el(SHAPES.drop, c, `scale(${w} ${h})`)}${el(SHAPES.drop, c2, `translate(0 ${-h * .42}) scale(${w * .5} ${h * .46})`)}</g>`;
  const eye = (x, y, r) => dot(x, y, r, "#fff") + dot(x + r * .25, y, r * .6, K) + dot(x + r * .45, y - r * .25, r * .2, "#fff");
  const legs = (a, b, y) => `<path d="M${a} ${y}V184m-9 2l9-5 9 5M${b} ${y}V184m-9 2l9-5 9 5" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shadow = `<ellipse cx="100" cy="188" rx="58" ry="6" fill="${K}" opacity=".16"/>`;
  const EGG = "M100 66C132 66 152 110 152 138C152 168 130 187 100 187C70 187 48 168 48 138C48 110 68 66 100 66Z";
  const hearts = y => [68, 100, 132].map((x, i) => el(SHAPES.heart, [P, R, P][i], `translate(${x} ${y}) scale(20 20)`)).join("");
  const band = `<g clip-path="url(#eg)"><path d="M40 128H160V136H40ZM40 164H160V170H40Z" fill="${G}"/>${hearts(161)}<path d="M40 108H160V114H40Z" fill="${B}"/></g>`;
  const clip = `<clipPath id="eg"><path d="${EGG}"/></clipPath>`;
  let s = "";
  if (n < 2) s = clip + el(EGG, Y) + band + el("M80 82C70 94 64 108 62 122C58 104 66 86 80 82Z", "#fff6d8") + [84, 100, 116].map(x => dot(x, 96, 4, R)).join("") + (n ? `<path clip-path="url(#eg)" d="M62 92L78 104L88 88L102 106L114 90L126 105L139 95L156 104" fill="none" stroke="${K}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>` : "");
  else if (n === 2) s = clip + dot(100, 108, 42, "#ffd84d") + eye(88, 104, 8) + eye(116, 104, 8) + el("M94 114L112 114L103 126Z", O) +
    `<clipPath id="lo"><path d="M30 134L56 124L70 138L84 124L100 138L116 124L130 138L146 124L170 134V200H30Z"/></clipPath><g clip-path="url(#lo)">${el(EGG, Y)}${band}</g>` + el("M66 78C72 52 128 52 134 78L122 70L111 82L100 70L89 82L78 70Z", Y) + dot(90, 64, 3.5, R) + dot(108, 63, 3.5, R);
  else if (n < 5) {
    const big = n === 4;
    s = (big ? feather(60, 134, -75, 26, 42, O, Y) + feather(60, 130, -48, 26, 46, R, Y) + feather(64, 126, -22, 24, 42, O, Y) : "") + legs(88, 112, 164) + dot(98, 130, 43, "#ffd84d") + dot(118, 82, 32, "#ffd84d") +
      (big ? dot(106, 50, 9, R) + dot(119, 45, 11, R) + dot(132, 51, 9, R) + el("M94 62C100 48 138 48 144 64Z", "#ffd84d") : `<path d="M116 52C112 42 118 38 122 40M122 52C124 42 130 42 131 46" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`) +
      eye(126, 78, 8) + el("M146 80L168 88L146 97Z", O) + dot(112, 96, 6, "#ffab4d") + `<g class="wing">${feather(110, 126, -112, 34, 50, "#ffb81a", O)}</g>`;
  } else {
    const k = n - 5, tail = [[-104, G, Y], [-86, B, P], [-68, P, Y], [-50, G, O], [-32, B, Y], [-14, P, Y], [4, O, R]], few = k ? tail : tail.slice(2, 6), L = [58, 82, 90][k], W = [28, 34, 38][k];
    s = few.map(([a, c, c2], i) => feather(64, 128, a, W, L - Math.abs(i - (few.length - 1) / 2) * 4, c, c2)).join("") + legs(92, 114, 160) +
      dot(119, 40, 10, R) + dot(133, 34, 12, R) + dot(147, 41, 10, R) +
      el("M50 124C48 162 84 172 108 168C142 163 152 134 149 104C148 86 157 74 157 60C157 40 113 38 111 64C109 90 96 102 80 106C64 110 51 110 50 124Z", R) +
      el("M111 70C118 80 146 82 155 72C153 82 149 90 149 104C132 114 112 108 102 94C108 86 110 78 111 70Z", k ? Y : O) + (k ? [112, 124, 136].map((x, i) => el(SHAPES.drop, [G, B, G][i], `translate(${x + 2} ${86}) rotate(180) scale(11 20)`)).join("") : "") +
      el(SHAPES.drop, P, "translate(150 68) rotate(180) scale(15 24)") + el("M155 52L178 62L155 69Z", Y) + eye(139, 57, 8) +
      `<g class="wing">${feather(124, 128, -108, 46, 66, k ? G : O, Y)}${k ? feather(116, 128, -108, 16, 34, P, "#fff") : ""}</g>` +
      (k === 2 ? el("M110 34L106 4L121 17L133 -2L145 17L160 4L156 34Z", Y) + dot(133, 24, 5, R) + dot(118, 26, 3.5, B) + dot(148, 26, 3.5, B) : "");
  }
  return `<svg class="fig" viewBox="-28 -6 226 202" role="img" aria-label="${STAGE_NAMES[n]}">${shadow}<g class="body">${s}</g></svg>`;
}
