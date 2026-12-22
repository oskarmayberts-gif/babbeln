// Alles, was diese Sprache von den anderen unterscheidet.
const VOWEL = "αεηιουωάέήίόύώ", SOFT = "(?=[εηιυέήίύ]|α[ιί]|ο[ιί])";
const LAT = [ // Lautschrift für deutsche Leser, von oben nach unten angewendet
  [/μπαμπ/g, "bab"], [/μπτ/g, "mpt"], [/γγν/g, "gn"], [/γυ(?=[αά])/g, "j"], [/γ[ει]ι?(?=[αάοό])/g, "j"], [/γγ|(?<=.)γκ/g, "ng"], [/γκ/g, "g"], [/γχ/g, "nch"], [/(?<=[a-zά-ώ])μπ/g, "mb"], [/μπ/g, "b"], [/(?<=[a-zά-ώ])ντ/g, "nd"], [/ντ/g, "d"], [/τσ/g, "ts"], [/τζ/g, "ds"],
  [new RegExp("γ" + SOFT, "g"), "j"],
  [/αύ(?=[θκξπσςτφχψ]|$)/g, "áf"], [/αυ(?=[θκξπσςτφχψ]|$)/g, "af"], [/αύ/g, "áw"], [/αυ/g, "aw"], [/εύ(?=[θκξπσςτφχψ]|$)/g, "éf"], [/ευ(?=[θκξπσςτφχψ]|$)/g, "ef"], [/εύ/g, "éw"], [/ευ/g, "ew"],
  [/ού/g, "ú"], [/ου/g, "u"], [/αί/g, "é"], [/αι/g, "e"], [/εί|οί|υί/g, "í"], [/ει|οι|υι/g, "i"], [/(.)\1(?=[^a-z]|$)/g, "$1"], [/σσ/g, "ss"], [/(?<=[a-zά-ώ])σ(?=[αεηιουωάέήίόύώa-zíéú])/g, "ss"],
];
const ONE = { α: "a", β: "w", γ: "g", δ: "dh", ε: "e", ζ: "s", η: "i", θ: "th", ι: "i", κ: "k", λ: "l", μ: "m", ν: "n", ξ: "x", ο: "o", π: "p", ρ: "r", σ: "s", ς: "s", τ: "t", υ: "i", φ: "f", χ: "ch", ψ: "ps", ω: "o", ά: "á", έ: "é", ή: "í", ί: "í", ό: "ó", ύ: "í", ώ: "ó", ϊ: "i", ϋ: "i", ΐ: "í", ";": "?" };
const L = {
  key: "babbeln-gr1", code: "el", tts: "el-GR", name: "Griechisch", hi: "Γεια σου!", oops: "Ωχ!", bravo: "Μπράβο!", done: "Fertig! Τέλεια!",
  yes: ["Μπράβο!", "Σούπερ!", "Τέλεια!", "Πολύ καλά!", "Σωστά!", "Ωραία!"],
  cut: "Teller", layer: "Reihe", empty: "Jedes gelernte Wort bemalt den Teller",
  inks: ["#0b5cad", "#d9622b", "#4aa3df", "#f3b53f", "#123a6b", "#7c9a3d", "#2f7fc4"],
  stay: "Die Weise bleibt auf dem Olymp!", king1: "Erste Eule der Athene großgezogen", king10: "10 Eulen der Athene großgezogen",
  kings: n => `Eule der Athene großgezogen! ${n > 1 ? `Schon ${n} auf deinem Olymp.` : "Die erste auf deinem Olymp."}`,
  extra: "αεηιοωσρνλκτ", spellMax: 8,
  lat: s => { s = s.toLowerCase(); for (const [a, b] of LAT) s = s.replace(a, b); return [...s].map(c => ONE[c] ?? c).join(""); },
  sounds: [
    [/μπ/i, "„μπ“ klingt am Wortanfang wie „b“, im Wort oft wie „mb“."], [/ντ/i, "„ντ“ klingt am Wortanfang wie „d“, im Wort oft wie „nd“."], [/γγ|γκ/i, "„γγ“ und „γκ“ klingen wie „ng“, am Wortanfang wie „g“."], [/ου|ού/i, "„ου“ klingt wie „u“."],
    [/αυ|αύ|ευ|εύ/i, "„αυ“ und „ευ“ klingen wie „aw“ und „ew“, vor harten Lauten wie „af“ und „ef“."], [/αι|αί/i, "„αι“ klingt wie „e“."], [/ει|εί|οι|οί/i, "„ει“ und „οι“ klingen beide wie „i“."], [/δ/i, "„δ“ klingt wie „th“ im englischen „this“. In der Lautschrift steht „dh“."],
    [/θ/i, "„θ“ klingt wie „th“ im englischen „think“."], [/γ/i, "„γ“ klingt vor e und i wie „j“, sonst weich gehaucht."], [/χ/i, "„χ“ klingt wie „ch“."], [/β/i, "„β“ klingt wie „w“."], [/ζ/i, "„ζ“ klingt wie das summende „s“ in „Sonne“."],
    [/η|ή/i, "„η“ klingt wie „i“."], [/υ|ύ/i, "„υ“ klingt allein wie „i“."], [/ρ/i, "„ρ“ ist ein gerolltes „r“."], [/ς/, "„ς“ ist das „s“ am Wortende."], [/[άέήίόύώ]/i, "Der Strich über dem Vokal zeigt, welche Silbe betont wird."],
  ],
};
if (typeof module !== "undefined") module.exports = L;
