// Alles, was diese Sprache von den anderen unterscheidet.
const L = {
  key: "babbeln1", code: "pl", tts: "pl-PL", name: "Polnisch", hi: "Cześć!", oops: "Oj!", bravo: "Brawo!", done: "Fertig! Wspaniale!",
  yes: ["Dobrze!", "Super!", "Świetnie!", "Brawo!", "Tak jest!", "Pięknie!"],
  cut: "Scherenschnitt", layer: "Lage", empty: "Jedes gelernte Wort ist eine Lage Papier",
  inks: ["#d3203b", "#0e8a4f", "#ffc21a", "#ef3e8c", "#1c62c4", "#f47a1f", "#6d2c91"],
  stay: "Der König bleibt auf dem Thron!", king1: "Ersten Königshahn großgezogen", king10: "10 Königshähne großgezogen",
  kings: n => `Königshahn großgezogen! ${n > 1 ? `Schon ${n} in deinem Hof.` : "Der erste in deinem Hof."}`,
  extra: "aeioąęłśćższk", spellMax: 10,
  sounds: [ // Aussprachetipp zum ersten auffälligen Buchstaben
  [/szcz/i, "„szcz“ klingt wie „schtsch“."], [/ś|si(?=[aeouąę])/i, "„ś“ (vor Vokal „si“) ist ein weiches, helles „sch“."], [/ć|ci(?=[aeouąę])/i, "„ć“ (vor Vokal „ci“) ist ein weiches, helles „tsch“."],
  [/dź|dzi/i, "„dź“ und „dzi“ klingen wie ein weiches „dj“ in „Django“."], [/sz/i, "„sz“ klingt wie „sch“."], [/cz/i, "„cz“ klingt wie „tsch“."],
  [/[pkt]rz/i, "„rz“ klingt nach p, t und k wie „sch“."], [/rz|ż/i, "„ż“ und „rz“ klingen wie das „j“ in „Journal“, am Wortende wie „sch“."], [/ł/i, "„ł“ klingt wie das englische „w“ in „water“."],
  [/ą/i, "„ą“ klingt nasal, etwa wie „on“ in „Bonbon“."], [/ń|ni(?=[aeouąę])/i, "„ń“ (vor Vokal „ni“) klingt wie „nj“ in „Anja“."], [/ó/i, "„ó“ wird wie „u“ gesprochen."],
  [/ę$|ę\b/i, "„ę“ am Wortende klingt fast wie ein kurzes „e“."], [/w/i, "„w“ klingt wie im Deutschen, am Wortende wie „f“."], [/y/i, "„y“ klingt wie das kurze „i“ in „bitte“."], [/c(?![hiz])/i, "„c“ klingt immer wie „z“ in „Zeit“."],
],
};
