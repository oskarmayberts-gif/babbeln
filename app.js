{
const KEY = L.key, app = document.getElementById("app"), voice = document.getElementById("voice");
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const num = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/* ---------- Wörter ---------- */
const LEN = TOPICS[0].words.length; // 24 je Thema: 12 Lagen Papier, danach 12 Verzierungen
// Grammatik und Dialoge gibt es nicht in jeder Sprache. Alle Listen teilen sich eine Nummerierung (ti).
const GRAM = typeof GRAMMATIK === "undefined" ? [] : GRAMMATIK, DIA = typeof DIALOGE === "undefined" ? [] : DIALOGE;
const ALLE = [...TOPICS, ...GRAM.map((t, i) => ({ ...t, art: 100 + i, gram: true })), ...DIA.map((t, i) => ({ ...t, art: 200 + i }))];
const DIA0 = TOPICS.length + GRAM.length;
const ITEMS = TOPICS.flatMap((t, ti) => t.words.map((w, i) => { const [pl, de, hint, , alt] = w.split("|"); return { id: t.key + i, ti, i, pl, de, hint, alt: alt ? alt.split("/") : [], satz: !!t.satz, abc: !!t.abc, read: !!t.read, phrase: / /.test(pl) || /[.!?;]$/.test(pl) }; }));
const GITEMS = GRAM.flatMap((t, gi) => t.words.map((w, i) => {
  const [roh, de, basis, falsch, hint] = w.split("|"), form = roh.match(/\[(.+?)\]/)[1];
  return { id: t.key + i, ti: TOPICS.length + gi, i, pl: roh.replace(/[[\]]/g, ""), schau: roh.replace("[", "<u>").replace("]", "</u>"), luecke: roh.replace(/\[.+?\]/, `<i class="gap"></i>`), form, basis, falsch: falsch.split(","), de, hint, alt: [], gram: true, phrase: true };
}));
const DITEMS = DIA.map((t, di) => t.zeilen.flatMap((z, zi) => z.slice(0, 2).map((s, n) => { const [pl, de] = s.split("|"); return { id: t.key + (zi * 2 + n), ti: DIA0 + di, i: zi * 2 + n, pl, de, alt: [], phrase: true }; })));
const LERN = [...ITEMS, ...GITEMS];
const byId = Object.fromEntries([...LERN, ...DITEMS.flat()].map(x => [x.id, x]));
const ofTopic = ti => LERN.filter(x => x.ti === ti);
const bild = (ti, ...r) => paper(ALLE[ti].art ?? ti, ...r);
const schau = x => x.schau || x.pl;
const SOUNDS = L.sounds;
const P = `lang="${L.code}"`, lat = (x, solved) => L.lat && S.lat && !x.abc && (solved || !x.read) ? `<small class="lat" lang="de">${L.lat(x.pl)}</small>` : ""; // Lautschrift

/* ---------- Spielstand: b = Stufe, d = nächster Tag, l = gelernt ---------- */
const today = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const fresh = () => ({ w: {}, streak: 0, last: 0, joker: 1, days: [], rounds: 0, clean: 0, combo: 0, blitz: 0, ms: [], topic: 0, fig: 0, kings: 0, lat: 1, dia: {} });
let S = fresh(), canSave = true;
const clean = o => { // nur bekannte Felder und Zahlen übernehmen
  const f = fresh(); if (!o || typeof o !== "object") return f;
  for (const k of ["streak", "last", "joker", "rounds", "clean", "combo", "blitz", "topic", "fig", "kings", "lat"]) if (Number.isFinite(o[k])) f[k] = Math.max(0, Math.floor(o[k]));
  // Aktuelles Thema über den Namen merken; ältere Stände kennen nur die Nummer (= art)
  const at = ALLE.findIndex((t, i) => o.tk ? t.key === o.tk : (t.art ?? i) === f.topic); f.topic = Math.max(0, at);
  f.fig = Math.min(7, f.fig);
  if (Array.isArray(o.days)) f.days = o.days.filter(Number.isFinite).slice(-14);
  if (Array.isArray(o.ms)) f.ms = o.ms.filter(x => typeof x === "string").slice(0, 50);
  for (const [k, v] of Object.entries(o.w || {})) if (byId[k] && Array.isArray(v)) f.w[k] = [Math.min(6, v[0] | 0), v[1] | 0, v[2] ? 1 : 0];
  for (const t of DIA) { const v = o.dia?.[t.key]; if (Array.isArray(v)) f.dia[t.key] = [0, 1].map(i => Math.max(0, Math.min(6, v[i] | 0))); }
  return f;
};
try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch {}
const save = () => { S.tk = ALLE[S.topic].key; try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch { canSave = false; } };
const learned = ti => ofTopic(ti).filter(x => S.w[x.id]?.[2]).length;
const total = () => ITEMS.filter(x => S.w[x.id]?.[2]).length, totalGram = () => GITEMS.filter(x => S.w[x.id]?.[2]).length;
const diaStand = t => S.dia[t.key] || [0, 0]; // beste Runde: [Antwort gewählt, Antwort selbst gebaut], je höchstens 6
const GAP = [0, 0, 1, 3, 7, 21, 45];
function mark(x, ok) { // liefert true, wenn das Wort gerade neu gelernt wurde
  const w = S.w[x.id] || (S.w[x.id] = [0, 0, 0]), t = today(), was = w[2];
  if (ok) { if (w[0] < 2 || w[1] <= t) w[0] = Math.min(6, w[0] + 1); if (w[0] >= 2) w[2] = 1; }
  else w[0] = Math.max(0, Math.min(w[0] - 2, 1));
  w[1] = Math.max(t + GAP[w[0]], ok ? w[1] : 0);
  save(); return !was && !!w[2];
}
const streakNow = () => { const g = today() - S.last; return g <= 1 || (g === 2 && S.joker) ? S.streak : 0; };
function touchDay() {
  const t = today(), g = t - S.last; let note = "";
  if (g === 0) return note;
  if (g === 2 && S.joker && S.streak) { S.joker = 0; S.streak++; note = "Gestern war Pause. Dein Joker hat die Serie gerettet."; }
  else S.streak = g === 1 ? S.streak + 1 : 1;
  if (S.streak % 7 === 0) S.joker = 1;
  S.last = t; S.days = [...S.days, t].slice(-14); save(); return note;
}
const MS = [
  ["r1", "Erste Runde geschafft", () => S.rounds, 1], ["w10", "10 Wörter gelernt", total, 10], ["h1", L.king1, () => S.kings, 1], ["c1", "Eine Runde ohne Fehler", () => S.clean, 1],
  ["d3", "3 Tage in Folge", () => S.streak, 3], ["k10", "10 Richtige hintereinander", () => S.combo, 10], ["t1", `Erster ${L.cut} fertig`, () => TOPICS.filter((_, i) => learned(i) >= 12).length, 1], ["t2", "Erstes Thema komplett", () => TOPICS.filter((_, i) => learned(i) === LEN).length, 1],
  ["w50", "50 Wörter gelernt", total, 50], ["b15", "15 Treffer in der Blitzrunde", () => S.blitz, 15], ["d7", "7 Tage in Folge", () => S.streak, 7],
  ...(GRAM.length ? [["g1", "Erstes Grammatik-Muster komplett", () => GRAM.filter((_, i) => learned(TOPICS.length + i) === LEN).length, 1]] : []),
  ...(DIA.length ? [["g2", "Erstes Gespräch ohne Fehler", () => DIA.filter(t => Math.max(...diaStand(t)) === 6).length, 1], ["g3", "Alle Gespräche selbst geführt", () => DIA.filter(t => diaStand(t)[1] === 6).length, DIA.length]] : []),
  ["h10", L.king10, () => S.kings, 10], ["w100", "100 Wörter gelernt", total, 100], ["w200", "200 Wörter gelernt", total, 200], ["w500", "500 Wörter gelernt", total, 500], ["d30", "30 Tage in Folge", () => S.streak, 30], ["wall", `Alle ${ITEMS.length} Wörter gelernt`, total, ITEMS.length],
];
const newMs = () => { const n = MS.filter(m => !S.ms.includes(m[0]) && m[2]() >= m[3]); S.ms.push(...n.map(m => m[0])); save(); return n.map(m => m[1]); };

/* ---------- Ton ---------- */
const packs = {}; let AC;
// Aufnahmen liegen in einem eigenen Speicher, damit ein Update nicht alle neu lädt. TONV ändert sich nur mit der Datei.
const tonUrl = t => `sprachen/${L.code}/ton/${t.key}.mp3?${TONV[t.key]}`;
async function holeTon(url) {
  let lager; try { lager = await caches.open("babbeln-ton"); const da = await lager.match(url); if (da) return da; } catch {}
  const r = await fetch(url); if (!r.ok) throw 0;
  try { await lager?.put(url, r.clone()); } catch {} // Speicher voll: dann eben nur online
  return r;
}
const load = ti => packs[ti] ||= holeTon(tonUrl(ALLE[ti])).then(r => r.arrayBuffer())
  .then(a => { const c = CLIPS[ALLE[ti].key], o = a.byteLength - c.at(-1); /* Speicherorte setzen teils Metadaten vor die Datei */ return c.slice(1).map((e, i) => URL.createObjectURL(new Blob([a.slice(o + c[i], o + e)], { type: "audio/mpeg" }))); }).catch(() => { delete packs[ti]; return null; });
let sayNo = 0;
async function say(x, slow) {
  const n = ++sayNo, urls = await load(x.ti); if (n !== sayNo) return;
  if (urls) { voice.src = urls[x.i]; voice.defaultPlaybackRate = voice.playbackRate = slow ? .65 : 1; voice.play().catch(() => {}); }
  else if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(x.pl); u.lang = L.tts; u.rate = slow ? .6 : .9; speechSynthesis.cancel(); speechSynthesis.speak(u); }
}
function chime(notes) {
  try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); AC.resume();
    notes.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * .09; o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + .32); });
  } catch {}
}
const EAR = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.200a8 8 0 0 1 0 11.600"/></svg>`;
const sayBtn = (x, cls = "") => `<button class="say ${cls}" data-say="${x.id}" aria-label="Anhören, nochmal tippen für langsam">${EAR}</button>`;
let lastSay = "", lastAt = 0;
app.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (!b) return; const id = b.dataset.say, slow = id === lastSay && Date.now() - lastAt < 6000; say(byId[id], slow); lastSay = slow ? "" : id; lastAt = Date.now(); });

/* ---------- Ansichten ---------- */
let run = 0; // jede neue Ansicht beendet laufende Runden
const show = html => { run++; app.style.height = ""; app.innerHTML = html; scrollTo(0, 0); return run; };
const on = (s, f) => $$(s, app).forEach(b => b.addEventListener("click", () => f(b)));

function home() {
  const t = S.topic, T = ALLE[t], n = learned(t), st = streakNow(), td = today(), mon = td - (new Date().getDay() + 6) % 7, due = dueItems(t).length;
  show(`<div class="home"><div class="top"><div class="row"><b>${st ? num(st, "Tag", "Tage") + " in Folge" : S.rounds ? "Schön, dass du da bist" : L.hi}</b>
    <div class="days" role="img" aria-label="Geübt diese Woche: ${S.days.filter(d => d >= mon).length} Tage">${[..."MDMDFSS"].map((d, i) => `<i class="${S.days.includes(mon + i) ? "on" : ""} ${mon + i === td ? "now" : ""}">${d}</i>`).join("")}</div></div>
    <div class="disc"><button id="open" aria-label="Wörter im Thema ${T.name} ansehen">${bild(t, n)}</button><div class="pet">${figure(S.fig)}</div></div>
    <h1>${T.name}</h1><p class="soft">${n === LEN ? `Alle ${LEN} ${T.satz ? "Sätze" : "Wörter"} gelernt` : n >= 12 ? `${n} von ${LEN} ${T.satz ? "Sätzen" : "Wörtern"}, jetzt wird verziert` : n ? `${n} von ${LEN} ${T.satz ? "Sätzen" : "Wörtern"} gelernt` : L.empty}</p></div>
    <div class="foot"><div><button class="pri" id="go">${n === LEN && !due ? "Auffrischen" : "Runde starten"}<small>etwa 90 Sekunden${due ? `, ${T.gram ? num(due, "Satz", "Sätze") : num(due, "Wort", "Wörter")} zum Auffrischen` : ""}</small></button>
    ${GRAM.length ? `<div class="two zwei"><button class="sec" id="gram">Grammatik</button><button class="sec" id="dia">Gespräche</button></div>` : ""}<div class="two"><button class="sec" id="blitz">Blitzrunde</button><button class="sec" id="all">Alle Themen</button><button class="sec" id="sprache">Sprache</button></div></div></div></div>`);
  app.style.height = "100%"; load(t);
  on("#go", () => round(t)); on("#open", () => topic(t)); on("#blitz", blitz); on("#all", topics); on("#gram", grammatik); on("#dia", dialoge); on("#sprache", () => { run++; sprachwahl(home); });
}

const top = (label = "Zurück") => `<div class="row"><button class="txt" id="back">${label}</button></div>`;
function topics() {
  show(`<div class="scr">${top()}<h1>Alle Themen</h1><p class="soft">${total()} von ${ITEMS.length} Wörtern gelernt. Fang an, wo du Lust hast.</p>
    <div class="list">${TOPICS.map((t, i) => `<button data-t="${i}"><span class="p">${bild(i, learned(i))}</span><span>${t.name}<br><small>${learned(i)} von ${LEN}${t.satz ? ", wenn du dich sicher fühlst" : ""}</small></span></button>`).join("")}</div>
    ${L.lat ? `<button class="sec" id="lat">Lautschrift ${S.lat ? "ausblenden" : "einblenden"}</button>` : ""}
    <h2>Meilensteine</h2><div class="ms">${MS.map(m => { const v = S.ms.includes(m[0]) ? m[3] : Math.min(m[2](), m[3]); return `<div><div class="row"><b>${m[1]}</b><small>${v === m[3] ? "geschafft" : `${v} von ${m[3]}`}</small></div><div class="bar"><b style="width:${v / m[3] * 100}%"></b></div></div>`; }).join("")}</div>
    <h2>Fortschritt sichern</h2><div class="box"><p>Dein Fortschritt liegt nur auf diesem Handy. Der Sicherungscode enthält alle Sprachen. Kopiere ihn dir ab und zu, zum Beispiel in deine Notizen.</p>
    <button class="sec" id="copy">Sicherungscode kopieren</button><textarea id="code" aria-label="Sicherungscode" placeholder="Sicherungscode hier einfügen" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>
    <button class="sec" id="restore">Aus Code wiederherstellen</button><p id="msg" role="status" class="soft"></p></div></div>`);
  on("#lat", () => { S.lat = S.lat ? 0 : 1; save(); topics(); });
  on("#back", home); on("[data-t]", b => topic(+b.dataset.t));
  const alle = () => Object.fromEntries(Object.entries(SPRACHEN).map(([c, s]) => { try { return [c, c === L.code ? S : JSON.parse(lies(s.key))]; } catch { return [c, null]; } }).filter(x => x[1]));
  const zahl = o => Object.values(o).reduce((n, s) => n + Object.values(s.w || {}).filter(w => w[2]).length, 0);
  on("#copy", async () => { const c = btoa(JSON.stringify({ alle: alle() })); $("#code").value = c; try { await navigator.clipboard.writeText(c); $("#msg").textContent = "Code kopiert."; } catch { $("#code").select(); $("#msg").textContent = "Bitte den markierten Code von Hand kopieren."; } });
  let armed = false;
  on("#restore", b => {
    let o; try { o = JSON.parse(atob($("#code").value.trim())); o = o.alle || { [L.code]: o }; /* ältere Codes kennen nur eine Sprache */ if (!Object.keys(o).length || Object.entries(o).some(([c, s]) => !Object.hasOwn(SPRACHEN, c) || !s.w)) throw 0; } catch { $("#msg").textContent = "Dieser Code ist nicht vollständig. Kopiere ihn bitte noch einmal ganz."; return; }
    const jetzt = alle(), namen = Object.keys(o).map(c => SPRACHEN[c].name).join(", "), weg = zahl(Object.fromEntries(Object.keys(o).filter(c => jetzt[c]).map(c => [c, jetzt[c]])));
    if (weg && !armed) { armed = true; b.textContent = "Ja, jetzigen Stand ersetzen"; $("#msg").textContent = `Der Code enthält ${num(zahl(o), "gelerntes Wort", "gelernte Wörter")} (${namen}). Dein jetziger Stand hat dort ${weg}.`; return; }
    try { for (const [c, s] of Object.entries(o)) if (c !== L.code) localStorage.setItem(SPRACHEN[c].key, JSON.stringify(s)); } catch {}
    if (o[L.code]) S = clean(o[L.code]); save(); home(); });
}
function grammatik() {
  show(`<div class="scr">${top()}<h1>Grammatik</h1><p class="soft">Ein Muster nach dem anderen. Du rätst die Form, die Regel kommt danach. ${totalGram()} von ${GITEMS.length} Sätzen gelernt.</p>
    <div class="list">${GRAM.map((g, i) => { const t = TOPICS.length + i; return `<button data-t="${t}"><span class="p">${bild(t, learned(t))}</span><span>${g.name}<br><small>${learned(t)} von ${LEN}</small></span></button>`; }).join("")}</div></div>`);
  on("#back", home); on("[data-t]", b => topic(+b.dataset.t));
}
function dialoge() {
  show(`<div class="scr">${top()}<h1>Gespräche</h1><p class="soft">Du hörst zu und antwortest. Beim ersten Mal wählst du die Antwort, danach baust du sie selbst.</p>
    <div class="list">${DIA.map((d, i) => { const [a, b] = diaStand(d); return `<button data-t="${i}"><span class="p">${bild(DIA0 + i, (a + b) * 2)}</span><span>${d.name}<br><small>${b === 6 ? "selbst geführt" : a >= 5 ? "bereit zum Selbstbauen" : a ? `${a} von 6 auf Anhieb` : "neu"}</small></span></button>`; }).join("")}</div></div>`);
  on("#back", home); on("[data-t]", b => gespraech(+b.dataset.t));
}
function topic(t) {
  const T = ALLE[t], n = learned(t);
  show(`<div class="scr">${top()}<div class="disc" style="flex:none;height:min(62vw,300px)">${bild(t, n)}</div><h1>${T.name}</h1><p class="soft">${T.can}</p>
    <ul class="words">${ofTopic(t).map(x => `<li>${sayBtn(x, "s")}<div><b ${P}>${schau(x)}</b>${lat(x, true)}${x.de}</div><span class="st">${S.w[x.id]?.[2] ? "gelernt" : S.w[x.id] ? "angefangen" : ""}</span></li>`).join("")}</ul>
    <button class="pri" id="go">${T.gram ? "Dieses Muster" : "Dieses Thema"} üben</button></div>`);
  load(t); on("#back", T.gram ? grammatik : topics); on("#go", () => { S.topic = t; save(); round(t); });
}

/* ---------- Runde ---------- */
const dueItems = t => (ALLE[t].gram ? GITEMS : ITEMS).filter(x => S.w[x.id] && S.w[x.id][1] <= today()).sort((a, b) => S.w[a.id][1] - S.w[b.id][1]);
function others(x, n, f) { // falsche Antworten: gleiche Art, möglichst aus demselben Thema
  const seen = new Set([x[f]]), pick = a => shuffle(a).filter(y => y.phrase === x.phrase && !seen.has(y[f]) && seen.add(y[f]));
  return [...pick(ofTopic(x.ti)), ...pick(ITEMS)].slice(0, n);
}
const wordsOf = s => s.replace(/[.,!?;]/g, "").split(" ");
const tilesOf = s => wordsOf(s).map(w => w.toLowerCase());
const lettersOf = x => [...x.pl.replace(/[.,!?;]/g, "").toLowerCase()];
function kind(x) { // aktives Legen kommt am häufigsten dran
  if (x.gram) return S.w[x.id]?.[0] && /^\S{2,11}$/.test(x.form) && Math.random() < .6 ? "form" : "luecke"; // erst wählen, dann selbst legen
  if (x.abc) return ["ear", "de", "pl"][Math.random() * 3 | 0];
  if (x.satz) return ["build", "build", "hear"][Math.random() * 3 | 0]; // ganze Sätze immer selbst bauen
  const k = ["ear", "de"]; if (wordsOf(x.pl).length > 1) k.push("build", "build"); else if (lettersOf(x).length <= L.spellMax) k.push("spell", "spell");
  return k[Math.random() * k.length | 0];
}
function plan(t) {
  const neu = ofTopic(t).filter(x => !S.w[x.id]?.[2]).sort((a, b) => (S.w[b.id] ? 1 : 0) - (S.w[a.id] ? 1 : 0)).slice(0, 3);
  const paare = xs => ALLE[t].gram ? [] : [{ k: "pairs", xs }];
  let old = dueItems(t).filter(x => !neu.includes(x)).slice(0, neu.length ? 2 : 6);
  if (!neu.length && old.length < 6) old = [...old, ...shuffle(ofTopic(t).filter(x => !old.includes(x)))].slice(0, 6);
  if (!neu.length) return [...old.map(x => ({ k: kind(x), x })), ...paare(shuffle([...new Set([...old, ...ofTopic(t)])]).slice(0, 4))];
  const q = [], ask = x => x && q.push({ k: kind(x), x }), first = x => x && (S.w[x.id] ? ask(x) : q.push({ k: x.gram ? "luecke" : "pl", x, guess: 1 })), again = x => x && q.push({ k: kind(x), x, rep: 1 }), rev = () => ask(old.shift());
  const [a, b, c] = neu; first(a); first(b); ask(a); first(c); ask(b); rev(); ask(c); again(a); rev(); again(b); again(c);
  const met = ofTopic(t).filter(x => S.w[x.id] || neu.includes(x));
  if (met.length > 2) q.push(...paare([...neu, ...shuffle(met.filter(x => !neu.includes(x)))].slice(0, 4)));
  return q;
}

const YES = L.yes;
// Die Figur am Rand: wächst bei richtigen Antworten, fällt bei falschen eine Stufe zurück
const pet = (move, text) => { $("#pet").innerHTML = figure(S.fig); $("#pet").className = move; $("#talk").textContent = text; $("#steps").innerHTML = STAGES.map((_, i) => `<i class="${i <= S.fig ? "on" : ""}"></i>`).join(""); };
const grow = () => { const top = S.fig === 7; S.fig = Math.min(7, S.fig + 1); save(); pet(top ? "hop" : "up", top ? L.stay : STAGES[S.fig]); };
const shrink = () => { const low = !S.fig; S.fig = Math.max(0, S.fig - 1); save(); pet("down", low ? "Das Ei wackelt nur." : `${L.oops} Zurück zu: ${STAGE_NAMES[S.fig]}`); };
async function round(t) {
  const queue = plan(t), before = learned(t), gained = new Set();
  let done = 0, combo = 0, wrong = 0, asked = 0;
  new Set(queue.flatMap(s => s.xs || [s.x])).forEach(x => load(x.ti));
  const me = show(`<div class="scr"><div class="row"><button class="x" id="quit" aria-label="Runde beenden">×</button><div class="bar"><b style="width:0"></b></div><b id="combo" style="min-width:44px;text-align:right"></b></div>
    <div class="yard"><div class="talk"><p id="talk" role="status"></p><div class="steps" id="steps"></div></div><div id="pet"></div></div><div id="stage"></div></div>`);
  on("#quit", home);
  const stage = $("#stage"), alive = () => run === me;
  pet("", S.fig ? `Weiter geht’s: ${STAGE_NAMES[S.fig]}` : STAGES[0]);
  while (queue.length) {
    const s = queue.shift(); if (s.rep && S.w[s.x.id]?.[2]) continue;
    if (s.x?.gram && !s.guess) s.k = kind(s.x); // erst jetzt steht fest, wie sicher die Form schon sitzt
    $(".bar b").style.width = done / (done + queue.length + 1) * 100 + "%"; $("#combo").textContent = combo > 1 ? combo + "×" : "";
    scrollTo(0, 0); const r = await STEP[s.k](stage, s); if (!alive()) return;
    done++;
    if (s.k === "pairs") { if (r) grow(); chime([523, 659, 784]); await wait(r ? 1300 : 500); if (!alive()) return; continue; }
    let isNew = false;
    if (s.guess && !r) { S.w[s.x.id] = [0, today(), 0]; save(); $("#talk").textContent = `${s.x.gram ? "Neues Muster" : s.x.satz ? "Neuer Satz" : "Neues Wort"}, kostet nichts.`; } // Raten darf schiefgehen
    else {
      asked++; isNew = mark(s.x, r); if (isNew) gained.add(s.x);
      if (r) { combo++; S.combo = Math.max(S.combo, combo); chime(S.fig === 6 ? [523, 659, 784, 1047, 1319] : [659, 880]); grow(); }
      else { wrong++; combo = 0; queue.splice(Math.min(2, queue.length), 0, { k: s.k, x: s.x }); if (!S.w[s.x.id][2]) queue.push({ k: s.x.gram ? "luecke" : "de", x: s.x, rep: 1 }); chime([220, 185]); shrink(); }
    }
    await feedback(stage, s, r, combo, isNew); if (!alive()) return;
  }
  const end = S.fig; if (end === 7) { S.kings++; S.fig = 0; }
  S.rounds++; if (!wrong && asked) S.clean++; const note = touchDay(); save();
  result(t, before, [...gained], wrong, asked, note, end);
}
function feedback(stage, s, ok, combo, isNew) {
  return new Promise(res => {
    const f = document.createElement("div"); f.className = "fb " + (ok ? "g" : "b"); f.setAttribute("role", "status");
    const tip = s.x.gram ? (s.guess || !ok) && s.x.hint : s.guess && (s.x.hint || SOUNDS.find(p => p[0].test(s.x.pl))?.[1]), T = tip ? `<p>${tip}</p>` : "";
    const x = s.x, praise = combo && combo % 5 === 0 ? `${combo} hintereinander!` : YES[Math.random() * YES.length | 0];
    f.innerHTML = ok ? `<div class="big">${praise}</div><p>${isNew ? learned(x.ti) > 12 ? `Neue Verzierung für deinen ${L.cut}.` : `Neue ${L.layer} für deinen ${L.cut}.` : `<span ${P}>${schau(x)}</span> heißt „${x.de}“.`}</p>${lat(x, true)}${T}`
      : `<div class="row"><div><p>${s.guess ? "Neu für dich:" : "Fast. Richtig ist:"}</p><div class="big" ${P}>${schau(x)}</div>${lat(x, true)}<p>${x.de}</p></div>${sayBtn(x, "s")}</div>${T}<button class="pri">Weiter</button>`;
    stage.append(f);
    if (!["ear", "hear"].includes(s.k) || !ok) say(x);
    let ended = 0; const end = () => { if (!ended++) res(); };
    if (ok) { f.addEventListener("click", end); setTimeout(end, tip ? x.gram ? 4500 : 3200 : x.phrase ? 2300 : 1700); } else $(".pri", f).addEventListener("click", end);
  });
}
const cls = s => s.length > 13 ? "big long" : "big";
const choose = (stage, x, f, head) => new Promise(res => {
  const o = shuffle([x, ...others(x, 3, f)]);
  stage.innerHTML = `<div class="q">${head}</div><div class="opts">${o.map((y, i) => `<button class="opt" data-i="${i}" ${f === "pl" ? P : ""}>${y[f]}${f === "pl" ? lat(y) : ""}</button>`).join("")}</div>`;
  const bs = $$(".opt", stage);
  bs.forEach((b, i) => b.addEventListener("click", () => { bs.forEach(c => c.disabled = true); bs[o.indexOf(x)].classList.add("yes"); if (o[i] !== x) b.classList.add("no", "shake"); setTimeout(() => res(o[i] === x), 250); }));
});
const lay = (st, x, want, extra, head, ear, mehr = "") => new Promise(res => { // Wörter oder Buchstaben der Reihe nach legen
  const tiles = shuffle([...want, ...extra]), got = []; let over = false;
  st.innerHTML = `<div class="q"><p class="soft">${head}</p>${ear ? sayBtn(x) : `<div class="${cls(x.de)}">${x.de}</div>`}${mehr}<div class="tiles line" id="line"></div></div><div class="tiles" id="pool"></div>`;
  const draw = () => {
    $("#line", st).innerHTML = got.map((g, i) => `<button class="opt" ${P} data-g="${i}">${tiles[g]}</button>`).join("");
    $("#pool", st).innerHTML = tiles.map((w, i) => `<button class="opt ${got.includes(i) ? "off" : ""}" ${P} data-p="${i}" ${got.includes(i) ? "disabled" : ""}>${w}</button>`).join("");
    $$("[data-g]", st).forEach(b => b.onclick = () => { if (over) return; got.splice(+b.dataset.g, 1); draw(); });
    $$("[data-p]", st).forEach(b => b.onclick = () => { if (over) return; got.push(+b.dataset.p); draw(); if (got.length === want.length) { over = true; const ok = [want, ...(ear ? [] : x.alt.map(tilesOf))].some(o => got.every((g, i) => tiles[g] === o[i])); $$("#line .opt", st).forEach(c => c.classList.add(ok ? "yes" : "no")); setTimeout(() => res(ok), 300); } });
  }; draw();
});
const spare = x => { const want = tilesOf(x.pl); return [...new Set(shuffle(others(x, 6, "pl").flatMap(y => tilesOf(y.pl))))].filter(w => !want.includes(w)).slice(0, 2); }; // zwei falsche Wörter dazu
const satzLuecke = x => `<div class="satz" ${P}>${x.luecke}</div>${x.form.toLowerCase() === x.basis.toLowerCase() ? "" : `<p class="soft">(${x.basis})</p>`}`;
const STEP = {
  luecke: (st, { x, guess }) => new Promise(res => {
    const o = shuffle([x.form, ...x.falsch]);
    st.innerHTML = `<div class="q"><p class="soft">${guess ? "Neues Muster. Was passt wohl?" : "Was passt in die Lücke?"}</p><div class="big long">${x.de}</div>${satzLuecke(x)}</div><div class="opts">${o.map(f => `<button class="opt" ${P}>${f}</button>`).join("")}</div>`;
    const bs = $$(".opt", st);
    bs.forEach((b, i) => b.onclick = () => { bs.forEach(c => c.disabled = true); bs[o.indexOf(x.form)].classList.add("yes"); if (o[i] !== x.form) b.classList.add("no", "shake"); setTimeout(() => res(o[i] === x.form), 250); });
  }),
  form: (st, { x }) => { const want = [...x.form.toLowerCase()], mehr = [...new Set([...x.falsch.join("").toLowerCase(), ...L.extra])].filter(c => !want.includes(c)).slice(0, 2); return lay(st, x, want, mehr, "Leg die richtige Form", false, satzLuecke(x)); },
  pl: (st, { x, guess }) => { say(x); return choose(st, x, "de", `<p class="soft">${guess ? x.abc ? "Neuer Buchstabe. Welcher ist das?" : x.satz ? "Neuer Satz. Was könnte er heißen?" : "Neues Wort. Was könnte es heißen?" : x.abc ? "Welcher Buchstabe ist das?" : "Was heißt das?"}</p>${sayBtn(x, "s")}<div class="${cls(x.pl)}" ${P}>${x.pl}</div>${lat(x)}`); },
  ear: (st, { x }) => { say(x); return choose(st, x, x.abc ? "pl" : "de", `<p class="soft">${x.abc ? "Hör zu. Welcher Buchstabe ist das?" : "Hör zu. Was heißt das?"}</p>${sayBtn(x)}`); },
  de: (st, { x }) => choose(st, x, "pl", `<p class="soft">${x.abc ? "Wie sieht dieser Buchstabe aus?" : `Wie sagt man das auf ${L.name}?`}</p><div class="${cls(x.de)}">${x.de}</div>`),
  build: (st, { x }) => lay(st, x, tilesOf(x.pl), spare(x), `Bau es auf ${L.name}`),
  hear: (st, { x }) => { say(x); return lay(st, x, tilesOf(x.pl), spare(x), "Hör zu und bau den Satz nach", true); },
  spell: (st, { x }) => { const want = lettersOf(x); return lay(st, x, want, shuffle([...L.extra].filter(c => !want.includes(c))).slice(0, 2), `Leg das Wort auf ${L.name}`); },
  pairs: (st, { xs }) => new Promise(res => {
    const L = shuffle(xs), R = shuffle(xs); let sel = null, left = xs.length, slips = 0;
    st.innerHTML = `<div class="q"><h2 style="font-size:28px">Finde die Paare</h2></div><div class="opts pairs">${L.map((x, i) => `<button class="opt" ${P} data-s="l" data-id="${x.id}">${x.pl}${lat(x)}</button><button class="opt" data-s="r" data-id="${R[i].id}">${R[i].de}</button>`).join("")}</div>`;
    $$(".opt", st).forEach(b => b.onclick = () => {
      if (b.dataset.s === "l") say(byId[b.dataset.id]);
      if (!sel || sel.dataset.s === b.dataset.s) { sel?.classList.remove("sel"); sel = b === sel ? null : b; sel?.classList.add("sel"); return; }
      const a = sel; sel = null; a.classList.remove("sel");
      if (a.dataset.id === b.dataset.id) { [a, b].forEach(c => { c.classList.add("yes"); c.disabled = true; setTimeout(() => c.classList.add("off"), 350); }); chime([659, 880]); if (!--left) setTimeout(() => res(!slips), 500); }
      else slips++, [a, b].forEach(c => { c.classList.remove("shake"); void c.offsetWidth; c.classList.add("shake"); });
    });
  }),
};
function result(t, before, gained, wrong, asked, note, end) {
  const T = ALLE[t], now = learned(t), full = now === LEN && before < LEN, half = now >= 12 && before < 12, part = before >= 12 ? ["neue Verzierung", "neue Verzierungen"] : ["neue " + L.layer, "neue " + L.layer + "n"], ms = newMs();
  const offen = i => i < DIA0 && !!ALLE[i].gram === !!T.gram && learned(i) < LEN, nx = ALLE.findIndex((_, i) => i > t && offen(i)), next = nx < 0 ? ALLE.findIndex((_, i) => offen(i)) : nx;
  show(`<div class="scr end"><h1>${full ? L.done : half ? `${L.cut} fertig!` : gained.length ? L.bravo : "Gut aufgefrischt!"}</h1>
    <p class="soft">${full ? T.can : gained.length ? `${half ? "Ab jetzt verzierst du" : num(gained.length, ...part) + " für"} „${T.name}“${wrong || half ? "" : ", ohne Fehler"}` : wrong ? `${asked - wrong} von ${asked} Antworten richtig` : `Alle ${asked} Antworten richtig`}</p>
    <div class="disc">${bild(t, now, before)}<div class="pet hop">${figure(end)}</div></div>
    ${gained.length ? `<ul class="new" ${P}>${gained.map(x => `<li>${schau(x)}</li>`).join("")}</ul>` : ""}
    <div class="gain">${[end === 7 ? L.kings(S.kings) : `Dein Tier ist jetzt: ${STAGE_NAMES[end]}. Nächste Runde geht es hier weiter.`, note, ms.length ? (ms.length > 1 ? "Meilensteine: " : "Meilenstein: ") + ms.join(", ") : "", `${num(S.streak, "Tag", "Tage")} in Folge, ${T.gram ? num(totalGram(), "Satz", "Sätze") + " Grammatik" : num(total(), "Wort", "Wörter")} insgesamt`].filter(Boolean).map(p => `<p>${p}</p>`).join("")}${canSave ? "" : "<p>Dieses Handy speichert gerade nichts. Kopiere dir unter „Alle Themen“ den Sicherungscode.</p>"}</div>
    <div class="opts"><button class="pri" id="more">${full && next >= 0 ? `Weiter mit „${ALLE[next].name}“` : "Noch eine Runde"}</button><button class="sec" id="fin">Fertig für jetzt</button></div></div>`);
  chime(full ? [523, 659, 784, 1047, 1319] : [523, 659, 784]);
  if (full && next >= 0) { S.topic = next; save(); }
  on("#more", () => round(full && next >= 0 ? next : t)); on("#fin", home);
}

/* ---------- Gespräche: zuhören und antworten ---------- */
async function gespraech(d) {
  const D = DIA[d], ti = DIA0 + d, zeilen = DITEMS[d], stand = diaStand(D), bauen = stand[0] >= 5, vorher = (stand[0] + stand[1]) * 2; let gut = 0;
  load(ti);
  const me = show(`<div class="scr"><div class="row"><button class="x" id="quit" aria-label="Gespräch beenden">×</button><div class="bar"><b style="width:0"></b></div></div><div class="yard"><div class="talk"><p id="talk" role="status">${D.name}</p><div class="steps" id="steps"></div></div><div id="pet"></div></div><p class="soft" style="margin-top:12px">${D.can}</p><div class="chat" id="chat"></div><div id="wahl"></div></div>`);
  on("#quit", dialoge); pet("", D.name);
  const chat = $("#chat"), feld = $("#wahl"), alive = () => run === me;
  const blase = (x, wer, offen) => { const e = document.createElement("div"); e.className = "blase " + wer; e.innerHTML = `${sayBtn(x, "s")}<div><b ${P}>${x.pl}</b><button class="txt" ${offen ? "hidden" : ""}>Was heißt das?</button><span ${offen ? "" : "hidden"}>${x.de}</span></div>`; chat.append(e);
    const [t, s] = [$(".txt", e), $("span", e)]; const auf = () => { t.hidden = true; s.hidden = false; }; t.onclick = auf; return auf; };
  const unten = () => scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
  for (let z = 0; z < D.zeilen.length; z++) {
    $(".bar b").style.width = z / D.zeilen.length * 100 + "%";
    const sie = zeilen[z * 2], ich = zeilen[z * 2 + 1], auf = blase(sie, "sie"); say(sie);
    const ok = await (bauen ? new Promise(res => {
      const versuch = async erst => { const w = tilesOf(ich.pl), fremd = shuffle(D.zeilen[z].slice(2).flatMap(s => tilesOf(s.split("|")[0]))).filter(f => !w.includes(f)); const r = lay(feld, ich, w, [...new Set(fremd)].slice(0, 2), "Antworte selbst"); unten(); const o = await r; if (!alive()) return; if (o) return res(erst); chime([220, 185]); await wait(500); if (alive()) versuch(false); };
      versuch(true);
    }) : new Promise(res => {
      let erst = true; const o = shuffle(D.zeilen[z].slice(1).map((s, i) => [...s.split("|"), !i]));
      feld.innerHTML = `<p class="soft">Was antwortest du?</p><div class="opts">${o.map(a => `<button class="opt" ${P}>${a[0]}</button>`).join("")}</div>`; unten();
      $$(".opt", feld).forEach((b, i) => b.onclick = () => { if (o[i][2]) { $$(".opt", feld).forEach(c => c.disabled = true); b.classList.add("yes"); setTimeout(() => res(erst), 300); } else { erst = false; b.disabled = true; b.classList.add("no", "shake"); b.innerHTML += `<small class="lat" lang="de">${o[i][1]}</small>`; chime([220, 185]); } });
    }));
    if (!alive()) return;
    if (ok) { gut++; chime([659, 880]); grow(); } else shrink();
    auf(); blase(ich, "ich", true); say(ich); feld.innerHTML = `<button class="pri">${z + 1 < D.zeilen.length ? "Weiter" : "Fertig"}</button>`; unten();
    await new Promise(res => $(".pri", feld).onclick = res); if (!alive()) return;
  }
  const neu = [...stand], n = bauen ? 1 : 0; neu[n] = Math.max(neu[n], gut); S.dia[D.key] = neu;
  const end = S.fig; if (end === 7) { S.kings++; S.fig = 0; }
  const note = touchDay(), ms = newMs(), frei = !bauen && neu[0] >= 5; save();
  show(`<div class="scr end"><h1>${gut === 6 ? L.bravo : "Gespräch geschafft!"}</h1><p class="soft">${gut} von 6 Antworten auf Anhieb ${bauen ? "selbst gebaut" : "richtig"}</p>
    <div class="disc">${bild(ti, (neu[0] + neu[1]) * 2, vorher)}<div class="pet hop">${figure(end)}</div></div>
    <div class="gain">${[end === 7 ? L.kings(S.kings) : `Dein Tier ist jetzt: ${STAGE_NAMES[end]}.`, frei ? "Ab jetzt baust du deine Antworten selbst." : "", note, ms.length ? (ms.length > 1 ? "Meilensteine: " : "Meilenstein: ") + ms.join(", ") : ""].filter(Boolean).map(p => `<p>${p}</p>`).join("")}</div>
    <div class="opts"><button class="pri" id="more">${frei ? "Jetzt selbst antworten" : gut === 6 && DIA[d + 1] ? `Weiter mit „${DIA[d + 1].name}“` : "Nochmal"}</button><button class="sec" id="fin">Fertig für jetzt</button></div></div>`);
  chime([523, 659, 784]); on("#more", () => gespraech(!frei && gut === 6 && DIA[d + 1] ? d + 1 : d)); on("#fin", home);
}

/* ---------- Blitzrunde: 45 Sekunden, zwei Antworten ---------- */
function blitz() {
  let pool = ITEMS.filter(x => S.w[x.id]?.[2]); const few = pool.length < 8; if (few) pool = [...new Set([...pool, ...ofTopic(0)])];
  show(`<div class="scr">${top()}<div class="q"><h1 style="font-size:40px">Blitzrunde</h1><p>45 Sekunden, zwei Antworten, so viele Treffer wie möglich.</p><p class="soft">${few ? `Zum Warmwerden mit dem Thema „${TOPICS[0].name}“.` : "Mit allen Wörtern, die du schon gelernt hast."}</p>${S.blitz ? `<p class="tip">Dein Rekord: ${num(S.blitz, "Treffer", "Treffer")}</p>` : ""}</div><button class="pri" id="go">Los</button></div>`);
  on("#back", home); on("#go", () => play(pool));
}
function play(pool) {
  let hits = 0, tries = 0, bag = [], last, lock = false; const end = Date.now() + 45000;
  const me = show(`<div class="scr"><div class="row"><button class="x" id="quit" aria-label="Blitzrunde beenden">×</button><div class="clock"><b></b></div><b id="hits" style="min-width:44px;text-align:right;font-size:22px">0</b></div><div id="stage" style="flex:1;display:flex;flex-direction:column"></div></div>`);
  on("#quit", home);
  const next = () => {
    lock = false; if (!bag.length) bag = shuffle(pool); let x = bag.pop(); if (x === last && bag.length) { bag.unshift(x); x = bag.pop(); } last = x;
    const o = shuffle([x, others(x, 1, "de")[0]]), st = $("#stage");
    st.innerHTML = `<div class="q"><div class="${cls(x.pl)}" ${P}>${x.pl}</div></div><div class="opts">${o.map(y => `<button class="opt" style="min-height:84px;font-size:21px">${y.de}</button>`).join("")}</div>`;
    $$(".opt", st).forEach((b, i) => b.onclick = () => { if (lock) return; lock = true; tries++; const ok = o[i] === x; if (ok) { hits++; $("#hits").textContent = hits; b.classList.add("yes"); chime([784]); } else { b.classList.add("no", "shake"); $$(".opt", st)[1 - i].classList.add("yes"); chime([200]); } setTimeout(() => run === me && next(), ok ? 160 : 900); });
  };
  next();
  const tick = setInterval(() => {
    if (run !== me) return clearInterval(tick);
    const l = end - Date.now(); $(".clock b").style.width = Math.max(0, l / 450) + "%"; if (l > 0) return;
    clearInterval(tick); const rec = hits > S.blitz, old = S.blitz; S.blitz = Math.max(S.blitz, hits); const note = tries ? touchDay() : ""; save(); const ms = newMs();
    show(`<div class="scr end"><div class="q"><p class="soft">Zeit um</p><div class="big" style="font-size:112px;color:var(--red)">${hits}</div><h1>${rec ? "Neuer Rekord!" : "Treffer"}</h1><p class="soft">${rec ? old ? `Vorher waren es ${old}.` : "Den gilt es jetzt zu schlagen." : `Dein Rekord steht bei ${S.blitz}.`}</p><div class="gain">${[note, ...ms.map(m => "Meilenstein: " + m)].filter(Boolean).map(p => `<p>${p}</p>`).join("")}</div></div><div class="opts"><button class="pri" id="more">Nochmal</button><button class="sec" id="fin">Fertig für jetzt</button></div></div>`);
    chime(rec ? [523, 659, 784, 1047] : [523, 659]); on("#more", () => play(pool)); on("#fin", home);
  }, 100);
}
home();
// Nach und nach alle Aufnahmen dieser Sprache fürs Üben ohne Netz ablegen, veraltete löschen
if ("serviceWorker" in navigator && window.caches) setTimeout(async () => {
  try {
    for (const t of ALLE) await holeTon(tonUrl(t));
    const gut = new Set(ALLE.map(t => new URL(tonUrl(t), document.baseURI).href)), lager = await caches.open("babbeln-ton");
    for (const k of await lager.keys()) if (k.url.includes(`/sprachen/${L.code}/ton/`) && !gut.has(k.url)) await lager.delete(k);
  } catch {}
}, 2500);
}
