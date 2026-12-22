// Von werkzeug/bauen.py erzeugt. Legt die ganze App auf dem Handy ab.
// Neue Version = neuer Name, dann wird alles frisch geladen.
const PREFIX = "babbeln-el-", CACHE = PREFIX + "b82dd07f18";
const FILES = [
 "./",
 "app.css",
 "app.js",
 "audio/abc.mp3",
 "audio/architektur.mp3",
 "audio/bestellen.mp3",
 "audio/bezahlen.mp3",
 "audio/essen.mp3",
 "audio/familie.mp3",
 "audio/farben.mp3",
 "audio/feiern.mp3",
 "audio/gefuehl.mp3",
 "audio/hallo.mp3",
 "audio/ichdu.mp3",
 "audio/index.js",
 "audio/jugend.mp3",
 "audio/karte.mp3",
 "audio/laden.mp3",
 "audio/lesen.mp3",
 "audio/liebe.mp3",
 "audio/saetze.mp3",
 "audio/strand.mp3",
 "audio/tage.mp3",
 "audio/taverne.mp3",
 "audio/tisch.mp3",
 "audio/verben.mp3",
 "audio/weg.mp3",
 "audio/zahlen.mp3",
 "audio/zeit.mp3",
 "audio/zuhause.mp3",
 "data.js",
 "farben.css",
 "figur.js",
 "fonts.css",
 "fonts/comfortaa-greek-700-normal.woff2",
 "fonts/comfortaa-latin-700-normal.woff2",
 "fonts/comfortaa-latin-ext-700-normal.woff2",
 "fonts/commissioner-greek-400-normal.woff2",
 "fonts/commissioner-greek-600-normal.woff2",
 "fonts/commissioner-greek-700-normal.woff2",
 "fonts/commissioner-latin-400-normal.woff2",
 "fonts/commissioner-latin-600-normal.woff2",
 "fonts/commissioner-latin-700-normal.woff2",
 "fonts/commissioner-latin-ext-400-normal.woff2",
 "fonts/commissioner-latin-ext-600-normal.woff2",
 "fonts/commissioner-latin-ext-700-normal.woff2",
 "handy.js",
 "icon-180.png",
 "icon-192.png",
 "icon-512.png",
 "manifest.webmanifest",
 "paper.js",
 "sprache.js"
];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => e.request.mode === "navigate" ? c.match("./") : c.match(e.request)).then(r => r || fetch(e.request)));
});
