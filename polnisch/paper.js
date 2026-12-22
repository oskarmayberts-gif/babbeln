// Scherenschnitte im Stil von Łowicz: je Thema 12 Papierlagen, eine pro gelerntem Wort.
// Ab dem 13. Wort bekommt je Wort eine Lage weiße und goldene Verzierung.
const INKS = ["#d3203b", "#0e8a4f", "#ffc21a", "#ef3e8c", "#1c62c4", "#f47a1f", "#6d2c91"];
const SHAPES = { // zeigen nach oben, Fuß bei 0,0, Höhe 1
  drop: "M0 0C-.55-.35-.4-.85 0-1C.4-.85.55-.35 0 0Z",
  heart: "M0 0C-.3-.3-.62-.55-.5-.82C-.4-1.05-.08-1.02 0-.78C.08-1.02.4-1.05.5-.82C.62-.55.3-.3 0 0Z",
  tulip: "M0 0C-.45-.15-.55-.6-.45-1L-.2-.72L0-1L.2-.72L.45-1C.55-.6.45-.15 0 0Z",
  leaf: "M0 0C-.35-.3-.3-.75 0-1C.3-.75.35-.3 0 0Z",
  fan: "M0 0L-.42-.75A.14.14 0 0 1-.17-.86A.17.17 0 0 1 .17-.86A.14.14 0 0 1 .42-.75Z",
  round: "M0 0L-.3-.45A.36.36 0 1 1 .3-.45Z",
};
function paper(t, have, popFrom = 99) {
  let seed = t * 7919 + 13;
  const rnd = n => (seed = (seed * 16807) % 2147483647) % n;
  const names = Object.keys(SHAPES), layers = [];
  let last = -1, fold = [8, 10, 12][t % 3];
  for (let i = 0; i < 12; i++) {
    let c = rnd(INKS.length); if (c === last) c = (c + 1) % INKS.length; last = c;
    const r = 15 + i * 7.4, n = i < 3 ? fold : i < 7 ? fold * (i % 2 ? 1 : 2) : fold * 2;
    const shape = names[rnd(names.length)], h = i < 2 ? r : 20 + rnd(6), w = Math.min(h * 1.15, 2 * Math.PI * r / n * 1.12);
    let c2 = (c + 2 + rnd(3)) % INKS.length;
    layers.push({ r, n, shape, h, w, c, c2, a: i % 2 ? 180 / n : 0 });
  }
  const petals = (l, fn) => Array.from({ length: l.n }, (_, k) => `<g transform="rotate(${(l.a + k * 360 / l.n).toFixed(2)}) translate(0 ${-(l.r - l.h).toFixed(1)})">${fn}</g>`).join("");
  let out = "";
  for (let i = 11; i >= 0; i--) {
    const l = layers[i], d = SHAPES[l.shape];
    if (i >= have) { out += petals(l, `<path d="${d}" transform="scale(${l.w.toFixed(1)} ${l.h.toFixed(1)})" fill="var(--bg)" stroke="var(--ghost)" stroke-width="${i === have ? 1.8 : 1}" vector-effect="non-scaling-stroke"/>`); continue; } // noch nicht gelernt: Vorzeichnung
    out += `<g${i >= popFrom ? ` class="pop" style="animation-delay:${.3 + (i - popFrom) * .45}s"` : ""}><circle r="${Math.max(3, l.r - l.h * .55).toFixed(1)}" fill="${INKS[l.c]}"/>` +
      petals(l, `<path d="${d}" transform="scale(${l.w.toFixed(1)} ${l.h.toFixed(1)})" fill="${INKS[l.c]}"/><path d="${d}" transform="translate(0 ${(-l.h * .36).toFixed(1)}) scale(${(l.w * .46).toFixed(1)} ${(l.h * .5).toFixed(1)})" fill="${INKS[l.c2]}"/>`) + "</g>";
  }
  for (let i = 0; i < have - 12; i++) {
    const l = layers[i], z = i < 3 ? 1.3 : 2;
    out += `<g${i + 12 >= popFrom ? ` class="pop" style="animation-delay:${.3 + (i + 12 - popFrom) * .45}s"` : ""}>` + petals(l, `<circle cy="${(-l.h * .8).toFixed(1)}" r="${z}" fill="#fff"/><g transform="rotate(${180 / l.n} 0 ${(l.r - l.h).toFixed(1)})"><circle cy="${(-l.h * .72).toFixed(1)}" r="${z * .75}" fill="#ffe27a" stroke="#2b1015" stroke-width=".5"/></g>`) + "</g>";
  }
  if (have) out += `<circle r="5" fill="#fff"/><circle r="2.6" fill="${INKS[t % 7]}"/>`;
  return `<svg class="cut" viewBox="-102 -102 204 204" aria-hidden="true">${out}</svg>`;
}
