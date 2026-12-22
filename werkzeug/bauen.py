"""Nach jeder Änderung ausführen: python3 werkzeug/bauen.py
Schreibt je Sprache fonts.css, manifest.webmanifest und sw.js (Offline-Liste mit neuer Versionsnummer)."""
import hashlib, json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RANGE = {
    "greek": "U+0370-03FF",
    "latin-ext": "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0,U+2C60-2C7F,U+A720-A7FF",
    "latin": "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
}
APPS = {"polnisch": ("Babbeln Polnisch", "Babbeln", "babbeln-pl-"), "griechisch": ("Babbeln Griechisch", "Griechisch", "babbeln-el-")}
for app, (name, short, prefix) in APPS.items():
    os.chdir(os.path.join(ROOT, app))
    css = ""
    for f in sorted(os.listdir("fonts")):
        fam, sub, w = re.match(r"([a-z]+)-(greek|latin-ext|latin)-(\d+)-", f).groups()
        css += f'@font-face{{font-family:{fam.title()};font-weight:{w};font-display:swap;src:url(fonts/{f}) format("woff2");unicode-range:{RANGE[sub]}}}\n'
    open("fonts.css", "w").write(css)
    icons = [{"src": f"icon-{n}.png", "sizes": f"{n}x{n}", "type": "image/png", "purpose": p} for n in (192, 512) for p in ("any", "maskable")]
    json.dump({"name": name, "short_name": short, "lang": "de", "id": "./", "start_url": "./", "scope": "./", "display": "standalone", "orientation": "portrait", "background_color": "#ffffff", "theme_color": "#ffffff", "icons": icons}, open("manifest.webmanifest", "w"), indent=1)
    files = sorted(os.path.relpath(os.path.join(r, f), ".") for r, _, fs in os.walk(".") for f in fs if f != "sw.js")
    version = hashlib.sha256(b"".join(open(f, "rb").read() for f in files)).hexdigest()[:10]
    listing = json.dumps(["./"] + [f for f in files if f != "index.html"], indent=1)
    open("sw.js", "w").write(f'''// Von werkzeug/bauen.py erzeugt. Legt die ganze App auf dem Handy ab.
// Neue Version = neuer Name, dann wird alles frisch geladen.
const PREFIX = "{prefix}", CACHE = PREFIX + "{version}";
const FILES = {listing};
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {{ cache: "reload" }})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {{
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => e.request.mode === "navigate" ? c.match("./") : c.match(e.request)).then(r => r || fetch(e.request)));
}});
''')
    print(app, version, len(files), "Dateien")
