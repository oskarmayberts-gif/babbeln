// Alles, was diese Sprache von den anderen unterscheidet.
const L = {
  key: "babbeln-nl1", code: "nl", tts: "nl-NL", name: "Holländisch", hi: "Hoi!", oops: "Oeps!", bravo: "Goed zo!", done: "Fertig! Geweldig!",
  yes: ["Goed zo!", "Super!", "Prima!", "Lekker bezig!", "Klopt!", "Mooi!"],
  cut: "Blumenkranz", layer: "Blütenreihe", empty: "Jedes gelernte Wort bringt Blüten in den Kranz",
  inks: ["#e8590c", "#1f4e9c", "#f7b32b", "#e2417f", "#2e8b57", "#c2255c", "#5b8def"],
  stay: "Die Majestät bleibt auf dem Nest!", king1: "Ersten Königsstorch großgezogen", king10: "10 Königsstörche großgezogen",
  kings: n => `Königsstorch großgezogen! ${n > 1 ? `Schon ${n} auf deinem Dach.` : "Der erste auf deinem Dach."}`,
  extra: "aeioudgjknrst", spellMax: 10,
  sounds: [ // Aussprachetipp zum ersten auffälligen Buchstaben
    [/sch(?=[aeiouylr])/i, "„sch“ spricht man als „s“ und „ch“ getrennt, wie in „Häuschen“."], [/ui/i, "„ui“ klingt etwa wie „öi“."], [/ij|ei/i, "„ij“ und „ei“ klingen gleich, etwa wie „äi“."], [/eeuw|ieuw/i, "„eeuw“ und „ieuw“ klingen wie „eeu“ und „ieu“, das „w“ ist kaum zu hören."],
    [/oe/i, "„oe“ klingt wie „u“."], [/eu/i, "„eu“ klingt wie „ö“."], [/ou|au/i, "„ou“ und „au“ klingen beide wie „au“."], [/uu/i, "„uu“ klingt wie „ü“."],
    [/(?<!n)g/i, "„g“ klingt meist wie das „ch“ in „Bach“."], [/z/i, "„z“ klingt wie das summende „s“ in „Sonne“."], [/v/i, "„v“ klingt wie ein weiches „f“."], [/ie/i, "„ie“ klingt wie ein „i“ in „Igel“."], [/en$/i, "Das „n“ am Ende von „-en“ hört man oft nicht."],
  ],
};
