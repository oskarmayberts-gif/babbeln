// Von werkzeug/bauen.py erzeugt. Legt die App auf dem Handy ab.
// Neue Version = neuer Name, dann wird alles frisch geladen.
const PREFIX = "babbeln-el-", CACHE = PREFIX + "4910e670f1", HEIM = new URL("./", location).pathname;
const FILES = [
 "./",
 "manifest.webmanifest",
 "icon-180.png",
 "icon-192.png",
 "icon-512.png",
 "../start.js",
 "../handy.js",
 "../app.js",
 "../app.css",
 "../paper.js",
 "../fonts.css",
 "../fonts/baloo-latin-700-normal.woff2",
 "../fonts/baloo-latin-800-normal.woff2",
 "../fonts/baloo-latin-ext-700-normal.woff2",
 "../fonts/baloo-latin-ext-800-normal.woff2",
 "../fonts/comfortaa-greek-700-normal.woff2",
 "../fonts/comfortaa-latin-700-normal.woff2",
 "../fonts/comfortaa-latin-ext-700-normal.woff2",
 "../fonts/commissioner-greek-400-normal.woff2",
 "../fonts/commissioner-greek-600-normal.woff2",
 "../fonts/commissioner-greek-700-normal.woff2",
 "../fonts/commissioner-latin-400-normal.woff2",
 "../fonts/commissioner-latin-600-normal.woff2",
 "../fonts/commissioner-latin-700-normal.woff2",
 "../fonts/commissioner-latin-ext-400-normal.woff2",
 "../fonts/commissioner-latin-ext-600-normal.woff2",
 "../fonts/commissioner-latin-ext-700-normal.woff2",
 "../fonts/figtree-latin-400-normal.woff2",
 "../fonts/figtree-latin-600-normal.woff2",
 "../fonts/figtree-latin-700-normal.woff2",
 "../fonts/figtree-latin-ext-400-normal.woff2",
 "../fonts/figtree-latin-ext-600-normal.woff2",
 "../fonts/figtree-latin-ext-700-normal.woff2",
 "../fonts/grandstander-latin-700-normal.woff2",
 "../fonts/grandstander-latin-800-normal.woff2",
 "../fonts/grandstander-latin-ext-700-normal.woff2",
 "../fonts/grandstander-latin-ext-800-normal.woff2",
 "../sprachen/el/data.js",
 "../sprachen/el/farben.css",
 "../sprachen/el/figur.js",
 "../sprachen/el/figur.svg",
 "../sprachen/el/sprache.js",
 "../sprachen/el/ton.js",
 "../sprachen/nl/data.js",
 "../sprachen/nl/farben.css",
 "../sprachen/nl/figur.js",
 "../sprachen/nl/figur.svg",
 "../sprachen/nl/sprache.js",
 "../sprachen/nl/ton.js",
 "../sprachen/pl/data.js",
 "../sprachen/pl/dialoge.js",
 "../sprachen/pl/farben.css",
 "../sprachen/pl/figur.js",
 "../sprachen/pl/figur.svg",
 "../sprachen/pl/grammatik.js",
 "../sprachen/pl/sprache.js",
 "../sprachen/pl/ton.js"
];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url), seite = e.request.mode === "navigate";
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/ton/")) return;
  if (seite && ![HEIM, HEIM + "index.html"].includes(u.pathname)) return; // andere Hüllen haben ihren eigenen Speicher
  e.respondWith(caches.open(CACHE).then(c => c.match(seite ? "./" : e.request)).then(r => r || fetch(e.request)));
});
