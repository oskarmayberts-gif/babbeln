"""Nach jeder Änderung ausführen: python3 werkzeug/bauen.py
Schreibt fonts.css, die Prüfsummen der Aufnahmen (TONV in ton.js) und je Hülle index.html, manifest.webmanifest und sw.js.

Hüllen: Die App selbst liegt im Hauptordner. polnisch/ und griechisch/ zeigen dieselbe App unter den alten Adressen,
damit schon installierte Apps weiterlaufen und ihren Lernstand behalten."""
import hashlib, json, os, re
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RANGE = {
    "greek": "U+0370-03FF",
    "latin-ext": "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0,U+2C60-2C7F,U+A720-A7FF",
    "latin": "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
}
HUELLEN = [("", "", "Babbeln", "babbeln-app-"), ("polnisch/", "pl", "Babbeln", "babbeln-pl-"), ("griechisch/", "el", "Griechisch", "babbeln-el-")]
read = lambda f: open(f, "rb").read()

css = ""
for f in sorted(os.listdir("fonts")):
    fam, sub, w = re.match(r"([a-z]+)-(greek|latin-ext|latin)-(\d+)-", f).groups()
    css += f'@font-face{{font-family:{fam.title()};font-weight:{w};font-display:swap;src:url(fonts/{f}) format("woff2");unicode-range:{RANGE[sub]}}}\n'
open("fonts.css", "w").write(css)

for l in sorted(os.listdir("sprachen")):
    d = f"sprachen/{l}/"
    v = {f[:-4]: hashlib.sha256(read(d + "ton/" + f)).hexdigest()[:8] for f in sorted(os.listdir(d + "ton"))}
    s = re.sub(r"\nconst TONV = .*", "", open(d + "ton.js").read()).rstrip("\n")
    open(d + "ton.js", "w").write(f"{s}\nconst TONV = {json.dumps(v)};\n")

for ort, sprache, kurz, prefix in HUELLEN:
    rel = "../" if ort else ""
    open(ort + "index.html", "w").write(f'''<!DOCTYPE html>
<html lang="de" data-huelle="{ort}" data-sprache="{sprache}">
<head>
<meta charset="utf-8">
<base href="./{rel}">
<title>Babbeln</title>
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#1f1013">
<link rel="manifest" href="{ort}manifest.webmanifest">
<link rel="apple-touch-icon" href="{ort}icon-180.png">
<link rel="icon" href="{ort}icon-192.png">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="{kurz}">
<link rel="stylesheet" href="fonts.css">
<link rel="stylesheet" href="app.css">
</head>
<body>
<main id="app"></main>
<audio id="voice" preload="auto"></audio>
<script src="start.js"></script>
<script src="handy.js"></script>
</body>
</html>
''')
    icons = [{"src": f"icon-{n}.png", "sizes": f"{n}x{n}", "type": "image/png", "purpose": p} for n in (192, 512) for p in ("any", "maskable")]
    json.dump({"name": "Babbeln" if not ort else f"Babbeln {ort[:-1].title()}", "short_name": kurz, "lang": "de", "id": "./", "start_url": "./", "scope": "./", "display": "standalone", "orientation": "portrait", "background_color": "#ffffff", "theme_color": "#ffffff", "icons": icons}, open(ort + "manifest.webmanifest", "w"), indent=1)
    # Aufnahmen fehlen hier absichtlich: app.js legt sie je Sprache im Speicher "babbeln-ton" ab
    files = ["start.js", "handy.js", "app.js", "app.css", "paper.js", "fonts.css"] + sorted(os.path.join(r, f) for t in ("fonts", "sprachen") for r, _, fs in os.walk(t) for f in fs if not f.endswith(".mp3"))
    own = ["manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"]
    version = hashlib.sha256(b"".join(read(f) for f in files + [ort + f for f in ["index.html"] + own])).hexdigest()[:10]
    listing = json.dumps(["./"] + own + [rel + f for f in files], indent=1)
    open(ort + "sw.js", "w").write(f'''// Von werkzeug/bauen.py erzeugt. Legt die App auf dem Handy ab.
// Neue Version = neuer Name, dann wird alles frisch geladen.
const PREFIX = "{prefix}", CACHE = PREFIX + "{version}", HEIM = new URL("./", location).pathname;
const FILES = {listing};
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {{ cache: "reload" }})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {{
  const u = new URL(e.request.url), seite = e.request.mode === "navigate";
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/ton/")) return;
  if (seite && ![HEIM, HEIM + "index.html"].includes(u.pathname)) return; // andere Hüllen haben ihren eigenen Speicher
  e.respondWith(caches.open(CACHE).then(c => c.match(seite ? "./" : e.request)).then(r => r || fetch(e.request)));
}});
''')
    print(ort or "./", version, len(files) + len(own) + 1, "Dateien")
