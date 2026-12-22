// Wortschatz. Format je Eintrag: "griechisch|deutsch|Hinweis (optional)|gesprochener Text (optional)".
// Neue Einträge nur hinten anhängen: der Lernstand hängt an Thema (key) + Position.
// art bestimmt das Muster des Tellers und bleibt je Thema gleich, auch wenn sich die Reihenfolge ändert.
// Weitere Felder je Eintrag: |gesprochener Text|andere richtige Wortstellungen, mit / getrennt. satz: true = Kapitel aus ganzen Sätzen.
const TOPICS = [
  { key: "abc", art: 0, abc: true, name: "Das Alphabet", can: "Du kennst alle 24 griechischen Buchstaben.", words: [
    "Α α|Alpha · a|Wie in „Affe“.|άλφα", "Β β|Beta · w|Griechen sagen „Wita“. Es klingt wie „w“, nie wie „b“.|βήτα", "Γ γ|Gamma · weiches g oder j|Vor e und i klingt es wie „j“, sonst wie ein weich gehauchtes „g“.|γάμμα", "Δ δ|Delta · th wie in „this“|Die Zunge berührt leicht die Zähne.|δέλτα",
    "Ε ε|Epsilon · e|Kurzes „e“ wie in „Bett“.|έψιλον", "Ζ ζ|Zeta · s wie in „Sonne“|Stimmhaft und summend, nie wie das deutsche „z“.|ζήτα", "Η η|Eta · i|Sieht aus wie H und n, klingt aber wie „i“.|ήτα", "Θ θ|Theta · th wie in „think“|Die scharfe Schwester von Delta.|θήτα",
    "Ι ι|Iota · i|Eines von drei einzelnen „i“: η, ι und υ.|γιώτα", "Κ κ|Kappa · k||κάππα", "Λ λ|Lambda · l|Sieht aus wie ein Zelt.|λάμδα", "Μ μ|My · m|Griechen sagen „Mi“.|μι",
    "Ν ν|Ny · n|Das kleine ν sieht aus wie „v“, klingt aber wie „n“.|νι", "Ξ ξ|Xi · x|Wie in „Taxi“.|ξι", "Ο ο|Omikron · o|Das „kleine o“, wörtlich o mikron.|όμικρον", "Π π|Pi · p|Kennst du aus Mathe.|πι",
    "Ρ ρ|Rho · gerolltes r|Sieht aus wie „P“, ist aber ein „r“.|ρο", "Σ σ ς|Sigma · scharfes s|Am Wortende schreibt man ς.|σίγμα", "Τ τ|Tau · t||ταυ", "Υ υ|Ypsilon · i|Klingt allein auch wie „i“.|ύψιλον",
    "Φ φ|Phi · f|Griechen sagen „Fi“.|φι", "Χ χ|Chi · ch|Vor e und i wie in „ich“, sonst wie in „ach“.|χι", "Ψ ψ|Psi · ps|Sieht aus wie ein Dreizack.|ψι", "Ω ω|Omega · o|Das „große o“, klingt genauso wie ο.|ωμέγα"] },
  { key: "lesen", art: 1, read: true, name: "Erste Wörter lesen", can: "Du kannst griechische Wörter lesen, die du schon kennst.", words: [
    "ταξί|Taxi", "σαλάτα|Salat", "πίτσα|Pizza", "μπανάνα|Banane|μπ am Anfang klingt wie „b“.", "λεμόνι|Zitrone", "σοκολάτα|Schokolade", "μουσική|Musik|ου klingt wie „u“.", "τηλέφωνο|Telefon",
    "πάρτι|Party", "ιδέα|Idee", "κιθάρα|Gitarre", "θέατρο|Theater", "σινεμά|Kino", "ραδιόφωνο|Radio", "μουσείο|Museum|ει klingt wie „i“.", "σχολείο|Schule",
    "φωτογραφία|Foto", "μπάλα|Ball", "πρόβλημα|Problem", "πρόγραμμα|Programm", "ελέφαντας|Elefant", "Ευρώπη|Europa|ευ klingt hier wie „ew“.", "δημοκρατία|Demokratie", "φιλοσοφία|Philosophie"] },
  { key: "hallo", art: 2, name: "Hallo und Tschüss", can: "Du kannst jemanden begrüßen und dich verabschieden.", words: [
    "Γεια σου!|Hallo!|Zu jemandem, den du duzt. Heißt auch Tschüss.", "Καλημέρα!|Guten Morgen!", "Καλησπέρα!|Guten Abend!", "Καληνύχτα!|Gute Nacht!", "Αντίο!|Auf Wiedersehen!", "Τα λέμε!|Bis bald!", "ναι|ja|Vorsicht, klingt fast wie „nee“.", "όχι|nein",
    "παρακαλώ|bitte", "ευχαριστώ|danke", "συγγνώμη|Entschuldigung", "Χαίρω πολύ.|Freut mich.", "Καλώς ήρθες!|Willkommen!", "Ευχαριστώ πολύ.|Vielen Dank.", "Δεν κάνει τίποτα.|Gern geschehen.", "κύριος|Herr",
    "κυρία|Dame", "Δεν πειράζει.|Macht nichts.", "φυσικά|natürlich", "ίσως|vielleicht", "εντάξει|okay", "Να προσέχεις!|Pass auf dich auf!", "Καλή τύχη!|Viel Glück!", "Καλό ταξίδι!|Gute Reise!"] },
  { key: "ichdu", art: 3, name: "Ich und du", can: "Du kannst dich vorstellen und nachfragen, wenn es zu schnell geht.", words: [
    "Πώς σε λένε;|Wie heißt du?|Das griechische Fragezeichen sieht aus wie unser Strichpunkt.", "Τι κάνεις;|Wie geht’s?", "Όλα καλά.|Alles gut.", "Εσύ;|Und du?", "Είμαι από τη Γερμανία.|Ich bin aus Deutschland.", "Δεν καταλαβαίνω.|Ich verstehe nicht.", "Δεν ξέρω.|Ich weiß nicht.", "Μιλάω λίγο ελληνικά.|Ich spreche ein bisschen Griechisch.",
    "Μαθαίνω ελληνικά.|Ich lerne Griechisch.", "Πιο αργά, παρακαλώ.|Langsamer, bitte.", "Άλλη μία φορά.|Noch einmal.", "Πώς το λένε;|Wie sagt man das?", "Από πού είσαι;|Woher kommst du?", "Πού μένεις;|Wo wohnst du?", "Μένω στο Βερολίνο.|Ich wohne in Berlin.", "Πόσων χρονών είσαι;|Wie alt bist du?",
    "Μιλάς γερμανικά;|Sprichst du Deutsch?", "Καταλαβαίνω.|Ich verstehe.", "Τι σημαίνει αυτό;|Was bedeutet das?", "Έχεις δίκιο.|Du hast recht.", "Κανένα πρόβλημα.|Kein Problem.", "Τι κάνεις εδώ;|Was machst du hier?", "Μπορείς να με βοηθήσεις;|Kannst du mir helfen?", "Είμαι εδώ πρώτη φορά.|Ich bin zum ersten Mal hier."] },
  { key: "taverne", art: 4, name: "In der Taverne", can: "Du kannst in der Taverne bestellen und bezahlen.", words: [
    "νερό|Wasser", "κρασί|Wein", "μπίρα|Bier", "καφές|Kaffee", "τσάι|Tee", "χυμός|Saft", "Στην υγειά μας!|Prost!", "Έναν καφέ, παρακαλώ.|Einen Kaffee, bitte.",
    "Τον λογαριασμό, παρακαλώ.|Die Rechnung, bitte.", "Και για μένα.|Für mich auch.", "γάλα|Milch", "ζάχαρη|Zucker", "παγάκια|Eiswürfel", "ποτήρι|Glas", "πιάτο|Teller", "κατάλογος|Speisekarte",
    "σερβιτόρος|Kellner", "τραπέζι|Tisch", "πρωινό|Frühstück", "Χωρίς ζάχαρη.|Ohne Zucker.", "Με γάλα.|Mit Milch.", "Τίποτα άλλο;|Noch etwas?", "Αυτά είναι όλα.|Das ist alles.", "Ένα τραπέζι για δύο, παρακαλώ.|Einen Tisch für zwei, bitte."] },
  { key: "karte", art: 18, name: "Taverne: Die Speisekarte", can: "Du kannst eine griechische Speisekarte lesen.", words: [
    "μουσακάς|Moussaka|Auflauf mit Auberginen und Hackfleisch.", "σουβλάκι|Fleischspieß", "γύρος|Gyros|Wörtlich „Drehung“, wegen des Spießes.", "τζατζίκι|Tsatsiki", "χωριάτικη σαλάτα|Bauernsalat|Mit Tomate, Gurke, Zwiebel, Oliven und Feta.", "φέτα|Feta|Heißt auch einfach „Scheibe“.", "ντολμάδες|gefüllte Weinblätter", "κεφτέδες|Hackbällchen",
    "παστίτσιο|Nudelauflauf", "γεμιστά|gefülltes Gemüse|Meist Tomaten und Paprika mit Reis.", "σαγανάκι|gebratener Käse", "χταπόδι|Oktopus", "καλαμάρια|Tintenfischringe", "γαρίδες|Garnelen", "παϊδάκια|Lammkoteletts", "μπριζόλα|Kotelett",
    "μελιτζάνα|Aubergine", "κολοκυθάκια|Zucchini", "χόρτα|Wildgemüse", "φάβα|gelbes Erbsenpüree", "σπανακόπιτα|Spinat im Blätterteig", "τυρόπιτα|Käse im Blätterteig", "μπακλαβάς|Baklava", "γιαούρτι με μέλι|Joghurt mit Honig"] },
  { key: "tisch", art: 19, name: "Taverne: Tisch und Getränke", can: "Du kennst alles, was auf den Tisch kommt.", words: [
    "ορεκτικό|Vorspeise", "κυρίως πιάτο|Hauptgericht", "επιδόρπιο|Nachtisch", "μεζέδες|kleine Häppchen|Viele kleine Teller, die sich alle teilen.", "μπουκάλι|Flasche", "κανάτα|Karaffe", "φλιτζάνι|Tasse", "μαχαιροπίρουνα|Besteck|Aus „Messer“ und „Gabel“ zusammengesetzt.",
    "χαρτοπετσέτα|Serviette", "πιπέρι|Pfeffer", "ξίδι|Essig", "σκόρδο|Knoblauch", "ρίγανη|Oregano", "μέλι|Honig", "παγωτό|Eis", "λευκό κρασί|Weißwein",
    "κόκκινο κρασί|Rotwein", "ούζο|Ouzo", "τσίπουρο|Tresterschnaps", "νερό βρύσης|Leitungswasser", "ανθρακούχο νερό|Sprudelwasser", "ελληνικός καφές|griechischer Kaffee|Der Kaffeesatz bleibt in der Tasse.", "φραπέ|Frappé|Kalter, aufgeschäumter Kaffee.", "πορτοκαλάδα|Orangenlimonade"] },
  { key: "bestellen", art: 20, name: "Taverne: Bestellen", can: "Du kannst einen Tisch bekommen und alles bestellen, was du möchtest.", words: [
    "Έχετε ένα τραπέζι;|Haben Sie einen Tisch frei?", "Είμαστε τέσσερις.|Wir sind zu viert.", "Τον κατάλογο, παρακαλώ.|Die Speisekarte, bitte.", "Τι προτείνετε;|Was empfehlen Sie?", "Θα πάρω το ψάρι.|Ich nehme den Fisch.", "Για μένα μια σαλάτα.|Für mich einen Salat.", "Δύο μπίρες, παρακαλώ.|Zwei Bier, bitte.", "Ένα μπουκάλι νερό, παρακαλώ.|Eine Flasche Wasser, bitte.",
    "Μισό κιλό κρασί, παρακαλώ.|Einen halben Liter Wein, bitte.|Offenen Wein bestellt man in Griechenland nach Kilo.", "Κι άλλο ψωμί, παρακαλώ.|Noch mehr Brot, bitte.", "Το ίδιο για μένα.|Das Gleiche für mich.", "Μια στιγμή, παρακαλώ.|Einen Moment, bitte.", "Θα ήθελα ένα σουβλάκι.|Ich hätte gern einen Fleischspieß.", "Τι έχετε σήμερα;|Was gibt es heute?", "Είμαστε έτοιμοι.|Wir sind so weit.", "Μπορούμε να καθίσουμε έξω;|Können wir draußen sitzen?",
    "Έχουμε κάνει κράτηση.|Wir haben reserviert.", "Θα ήθελα να κλείσω τραπέζι.|Ich möchte einen Tisch reservieren.", "Να το μοιραστούμε;|Wollen wir uns das teilen?", "Χωρίς κρεμμύδι, παρακαλώ.|Ohne Zwiebeln, bitte.", "Είναι πικάντικο;|Ist das scharf?", "Τι έχει μέσα;|Was ist da drin?", "Είμαι χορτοφάγος.|Ich esse vegetarisch.|Gilt für Männer und Frauen.", "Έχω αλλεργία στους ξηρούς καρπούς.|Ich bin gegen Nüsse allergisch."] },
  { key: "bezahlen", art: 21, name: "Taverne: Loben und Bezahlen", can: "Du kannst das Essen loben, bezahlen und freundlich reklamieren.", words: [
    "Ήταν πεντανόστιμο!|Es war köstlich!", "Μου άρεσε πολύ.|Es hat mir sehr geschmeckt.", "Χόρτασα.|Ich bin satt.", "Μπορώ να πληρώσω;|Kann ich zahlen?", "Όλα μαζί, παρακαλώ.|Alles zusammen, bitte.", "Πληρώνουμε χωριστά.|Wir zahlen getrennt.", "Παίρνετε κάρτα;|Nehmen Sie Karte?", "Πληρώνω μετρητά.|Ich zahle bar.",
    "Κρατήστε τα ρέστα.|Stimmt so.|Wörtlich „Behalten Sie das Wechselgeld“.", "Κερνάω εγώ!|Ich gebe einen aus!", "λογαριασμός|Rechnung", "απόδειξη|Quittung", "φιλοδώρημα|Trinkgeld", "κέρασμα|Gratis-Gruß vom Wirt|Oft Obst, Süßes oder ein Schnaps nach dem Essen.", "Συγχαρητήρια στον μάγειρα!|Kompliment an den Koch!", "Άλλον έναν γύρο!|Noch eine Runde!",
    "Λείπει ένα πιρούνι.|Es fehlt eine Gabel.", "Αυτό είναι κρύο.|Das ist kalt.", "Αυτό δεν το παρήγγειλα.|Das habe ich nicht bestellt.", "Νομίζω ότι υπάρχει ένα λάθος.|Ich glaube, da ist ein Fehler.", "Μπορώ να το πάρω πακέτο;|Kann ich das einpacken lassen?", "Τι ώρα κλείνετε;|Wann schließen Sie?", "Ευχαριστούμε για όλα.|Danke für alles.", "Θα ξανάρθουμε!|Wir kommen wieder!"] },
  { key: "feiern", art: 22, name: "Feiern gehen", can: "Du kannst ausgehen, tanzen und nach dem besten Lokal fragen.", words: [
    "γλέντι|Fest|Mit Essen, Musik und viel Tanz.", "μπαρ|Bar", "χορός|Tanz", "μπουζούκια|Lokal mit griechischer Livemusik|Benannt nach dem Instrument Bouzouki.",
    "ποτό|Drink", "σφηνάκι|Shot|Wörtlich „kleiner Keil“.", "συναυλία|Konzert", "ουρά|Warteschlange|Heißt auch „Schwanz“ bei Tieren.",
    "ξενύχτι|durchgemachte Nacht", "παρέα|Freundesrunde", "τραγούδι|Lied", "Βγαίνουμε απόψε;|Gehen wir heute Abend aus?",
    "Πάμε για ποτό;|Gehen wir was trinken?", "Χορεύεις μαζί μου;|Tanzt du mit mir?", "Πάμε να χορέψουμε!|Lass uns tanzen!", "Τι θα πιεις;|Was möchtest du trinken?",
    "Άσπρο πάτο!|Auf ex!|Wörtlich „weißer Boden“.", "Τι ωραίο τραγούδι!|Was für ein schönes Lied!", "Πόσο κάνει η είσοδος;|Was kostet der Eintritt?", "Πού είναι το καλύτερο μπαρ;|Wo ist die beste Bar?",
    "Δεν πίνω αλκοόλ.|Ich trinke keinen Alkohol.", "Περνάω τέλεια!|Ich amüsiere mich super!", "Παίρνουμε ταξί;|Nehmen wir ein Taxi?", "Πάμε σπίτι;|Gehen wir nach Hause?"] },
  { key: "jugend", art: 23, name: "Jugendsprache", can: "Du verstehst, was junge Leute in Griechenland schreiben und sagen.", words: [
    "Τι φάση;|Was geht ab?", "Τι λέει;|Alles fit?|Wörtlich „Was sagt es?“", "Έλα ρε!|Ach komm!|„ρε“ sagt man nur unter Freunden, bei Fremden klingt es unhöflich.", "φίλε|Alter|Lockere Anrede, wörtlich „Freund“.",
    "μπρο|Bro", "κολλητός|bester Kumpel|Wörtlich „angeklebt“.", "άραγμα|gemütliches Abhängen|Kommt vom Ankern der Schiffe.", "Χαλαρά.|Ganz entspannt.",
    "φοβερό|mega|Wörtlich „furchtbar“, aber als Lob gemeint.", "τρελό|krass|Wörtlich „verrückt“.", "Τα σπάει!|Das rockt!|Wörtlich „Es zerschlägt sie“.", "Έγινε!|Geht klar!",
    "κριντζ|zum Fremdschämen|Vom englischen „cringe“.", "φλεξάρω|ich gebe an|Vom englischen „flex“.", "σκρολάρω|ich scrolle", "μπιφάρω|ich ziehe über jemanden her|Vom englischen „beef“.",
    "γκαφρά|Kohle|„φράγκα“ mit vertauschten Silben, lockeres Wort für Geld.", "τέπο|nie im Leben|„ποτέ“ mit vertauschten Silben.", "φασαίος|Szenetyp", "ξενέρωτος|Spaßbremse",
    "Πλάκα κάνεις;|Machst du Witze?", "Σοβαρά;|Echt jetzt?", "Δεν παίζει!|Keine Chance!|Wörtlich „Es spielt nicht“.", "Δεν την παλεύω.|Ich packe das nicht mehr."] },
  { key: "strand", art: 5, name: "Strand und Urlaub", can: "Du kommst am Strand und im Urlaub gut zurecht.", words: [
    "θάλασσα|Meer", "παραλία|Strand", "ήλιος|Sonne", "άμμος|Sand", "νησί|Insel", "κύμα|Welle", "διακοπές|Urlaub", "Πάμε για μπάνιο!|Gehen wir baden!",
    "πετσέτα|Handtuch", "μαγιό|Badeanzug", "αντηλιακό|Sonnencreme", "ομπρέλα|Sonnenschirm|Heißt auch Regenschirm.", "ξαπλώστρα|Liege", "καπέλο|Hut", "γυαλιά ηλίου|Sonnenbrille", "πισίνα|Pool",
    "βάρκα|Boot", "πλοίο|Schiff", "λιμάνι|Hafen", "Πού είναι η παραλία;|Wo ist der Strand?", "Το νερό είναι κρύο.|Das Wasser ist kalt.", "Τι ωραία θέα!|Was für eine schöne Aussicht!", "Μου αρέσει εδώ.|Mir gefällt es hier.", "Καλές διακοπές!|Schönen Urlaub!"] },
  { key: "liebe", art: 6, name: "Für uns zwei", can: "Du kannst auf Griechisch sagen, was dir wichtig ist.", words: [
    "Σ’ αγαπώ.|Ich liebe dich.", "Μου λείπεις.|Ich vermisse dich.", "αγάπη μου|mein Schatz|Wörtlich „meine Liebe“.", "καρδιά|Herz", "μαζί|zusammen", "Μου αρέσεις.|Du gefällst mir.", "Σε σκέφτομαι.|Ich denke an dich.", "Δώσε μου ένα φιλί.|Gib mir einen Kuss.",
    "Είσαι γλυκός.|Du bist süß.|So sagst du es zu einem Mann. Zu einer Frau: „γλυκιά“.", "Είσαι όμορφη.|Du bist schön.|So sagst du es zu einer Frau. Zu einem Mann: „όμορφος“.", "Έλα εδώ.|Komm her.", "Όνειρα γλυκά.|Träum süß.", "αγάπη|Liebe", "ευτυχία|Glück", "όνειρο|Traum", "φιλάκι|Küsschen",
    "χαμόγελο|Lächeln", "ραντεβού|Date", "Πάρε με αγκαλιά.|Nimm mich in den Arm.", "Είσαι τα πάντα για μένα.|Du bist alles für mich.", "Για πάντα μαζί.|Für immer zusammen.", "Πάρε με τηλέφωνο.|Ruf mich an.", "Περνάω καλά μαζί σου.|Ich habe es schön mit dir.", "Πάμε μια βόλτα;|Gehen wir spazieren?"] },
  { key: "zahlen", art: 7, name: "Zahlen", can: "Du kannst zählen und nach dem Preis fragen.", words: [
    "ένα|eins", "δύο|zwei", "τρία|drei", "τέσσερα|vier", "πέντε|fünf", "έξι|sechs", "επτά|sieben", "οκτώ|acht",
    "εννέα|neun", "δέκα|zehn", "εκατό|hundert", "Πόσο κάνει;|Wie viel kostet das?", "μηδέν|null", "έντεκα|elf", "δώδεκα|zwölf", "είκοσι|zwanzig",
    "τριάντα|dreißig", "πενήντα|fünfzig", "χίλια|tausend", "μισό|halb", "πρώτος|erster", "δεύτερος|zweiter", "τελευταίος|letzter", "Ποιος είναι ο αριθμός σου;|Wie ist deine Nummer?"] },
  { key: "essen", art: 8, name: "Essen", can: "Du kannst über Essen reden und es loben.", words: [
    "ψωμί|Brot", "τυρί|Käse", "βούτυρο|Butter", "αυγό|Ei", "κρέας|Fleisch", "ψάρι|Fisch", "μήλο|Apfel", "πατάτες|Kartoffeln",
    "σούπα|Suppe", "Πεινάω.|Ich habe Hunger.", "Καλή όρεξη!|Guten Appetit!", "Είναι πολύ νόστιμο.|Das ist sehr lecker.", "ντομάτα|Tomate", "αγγούρι|Gurke", "κρεμμύδι|Zwiebel", "ελιές|Oliven",
    "λάδι|Öl", "φράουλα|Erdbeere", "κοτόπουλο|Hähnchen", "ρύζι|Reis", "αλάτι|Salz", "μεσημεριανό|Mittagessen", "βραδινό|Abendessen", "Δεν τρώω κρέας.|Ich esse kein Fleisch."] },
  { key: "familie", art: 9, name: "Familie", can: "Du kannst deine Familie vorstellen.", words: [
    "μαμά|Mama", "μπαμπάς|Papa", "αδελφή|Schwester", "αδελφός|Bruder", "γιαγιά|Oma", "παππούς|Opa", "κόρη|Tochter", "γιος|Sohn",
    "παιδί|Kind", "οικογένεια|Familie", "φίλη|Freundin", "Αυτός είναι ο φίλος μου.|Das ist mein Freund.", "γονείς|Eltern", "άντρας|Ehemann|Heißt auch einfach „Mann“.", "γυναίκα|Ehefrau|Heißt auch einfach „Frau“.", "θεία|Tante",
    "θείος|Onkel", "ξαδέλφη|Cousine", "εγγονός|Enkel", "εγγονή|Enkelin", "πεθερά|Schwiegermutter", "σκύλος|Hund", "γάτα|Katze", "Έχεις αδέλφια;|Hast du Geschwister?"] },
  { key: "verben", art: 10, name: "Was ich tue", can: "Du kannst sagen, was du willst, kannst und gerade tust.", words: [
    "θέλω|ich will", "μπορώ|ich kann", "πρέπει|müssen|Bleibt für alle Personen gleich.", "έχω|ich habe", "είμαι|ich bin", "πάω|ich gehe", "τρώω|ich esse", "πίνω|ich trinke",
    "κοιμάμαι|ich schlafe", "διαβάζω|ich lese", "δουλεύω|ich arbeite", "βλέπω|ich sehe", "μιλάω|ich spreche", "γράφω|ich schreibe", "ακούω|ich höre", "ψάχνω|ich suche",
    "περιμένω|ich warte", "αγοράζω|ich kaufe", "μαγειρεύω|ich koche", "βοηθάω|ich helfe", "παίζω|ich spiele", "τραγουδάω|ich singe", "χορεύω|ich tanze", "τρέχω|ich renne"] },
  { key: "gefuehl", art: 11, name: "Wie es mir geht", can: "Du kannst sagen, wie du dich fühlst.", words: [
    "Είμαι κουρασμένη.|Ich bin müde.|So sagt es eine Frau. Ein Mann sagt „κουρασμένος“.", "Είμαι χαρούμενη.|Ich bin fröhlich.|So sagt es eine Frau. Ein Mann sagt „χαρούμενος“.", "Κρυώνω.|Mir ist kalt.", "Ζεσταίνομαι.|Mir ist heiß.", "Διψάω.|Ich habe Durst.", "Έχω πονοκέφαλο.|Ich habe Kopfschmerzen.", "Χαίρομαι.|Ich freue mich.", "Βαριέμαι.|Mir ist langweilig.",
    "Δεν έχω χρόνο.|Ich habe keine Zeit.", "Θέλω ένα παγωτό.|Ich will ein Eis.", "Είμαι καλά.|Mir geht es gut.", "Δεν είμαι καλά.|Mir geht es nicht gut.", "Είμαι λυπημένη.|Ich bin traurig.|So sagt es eine Frau. Ein Mann sagt „λυπημένος“.", "Είμαι άρρωστη.|Ich bin krank.|So sagt es eine Frau. Ein Mann sagt „άρρωστος“.", "Είμαι θυμωμένη.|Ich bin wütend.|So sagt es eine Frau. Ein Mann sagt „θυμωμένος“.", "Είμαι περήφανη.|Ich bin stolz.|So sagt es eine Frau. Ein Mann sagt „περήφανος“.",
    "Είμαι ήρεμη.|Ich bin ruhig.|So sagt es eine Frau. Ein Mann sagt „ήρεμος“.", "Είμαι απασχολημένη.|Ich bin beschäftigt.|So sagt es eine Frau. Ein Mann sagt „απασχολημένος“.", "Φοβάμαι.|Ich habe Angst.", "Ανησυχώ.|Ich mache mir Sorgen.", "Πονάει η κοιλιά μου.|Ich habe Bauchschmerzen.", "Πονάει το δόντι μου.|Ich habe Zahnschmerzen.", "Νυστάζω.|Mir fallen die Augen zu.", "Χρειάζομαι ένα διάλειμμα.|Ich brauche eine Pause."] },
  { key: "zeit", art: 12, name: "Heute und morgen", can: "Du kannst dich verabreden.", words: [
    "σήμερα|heute", "αύριο|morgen", "χθες|gestern", "τώρα|jetzt", "αργότερα|später", "το πρωί|morgens", "το βράδυ|abends", "μέρα|Tag",
    "εβδομάδα|Woche", "χρόνος|Jahr|Heißt auch Zeit.", "Τι ώρα είναι;|Wie spät ist es?", "Τα λέμε αύριο!|Bis morgen!", "ώρα|Stunde", "λεπτό|Minute", "νύχτα|Nacht", "μεσημέρι|Mittag",
    "σε λίγο|gleich", "πάντα|immer", "συχνά|oft", "μερικές φορές|manchmal", "ποτέ|niemals", "το Σαββατοκύριακο|am Wochenende", "Τι ώρα;|Um wie viel Uhr?", "Έχεις χρόνο αύριο;|Hast du morgen Zeit?"] },
  { key: "tage", art: 13, name: "Tage und Jahreszeiten", can: "Du kannst alle Wochentage, Monate und Jahreszeiten nennen.", words: [
    "Δευτέρα|Montag", "Τρίτη|Dienstag", "Τετάρτη|Mittwoch", "Πέμπτη|Donnerstag", "Παρασκευή|Freitag", "Σάββατο|Samstag", "Κυριακή|Sonntag", "μήνας|Monat",
    "άνοιξη|Frühling", "καλοκαίρι|Sommer", "φθινόπωρο|Herbst", "χειμώνας|Winter", "Ιανουάριος|Januar", "Φεβρουάριος|Februar", "Μάρτιος|März", "Απρίλιος|April",
    "Μάιος|Mai", "Ιούνιος|Juni", "Ιούλιος|Juli", "Αύγουστος|August", "Σεπτέμβριος|September", "Οκτώβριος|Oktober", "Νοέμβριος|November", "Δεκέμβριος|Dezember"] },
  { key: "weg", art: 14, name: "Unterwegs", can: "Du findest dich in einer griechischen Stadt zurecht.", words: [
    "αριστερά|links", "δεξιά|rechts", "ευθεία|geradeaus", "δρόμος|Straße", "λεωφορείο|Bus", "τρένο|Zug", "σταθμός|Bahnhof", "αεροδρόμιο|Flughafen",
    "εισιτήριο|Fahrkarte", "Πού είναι η τουαλέτα;|Wo ist die Toilette?", "Είναι μακριά;|Ist das weit?", "Ψάχνω ένα ξενοδοχείο.|Ich suche ein Hotel.", "αυτοκίνητο|Auto", "ποδήλατο|Fahrrad", "μηχανάκι|Moped", "αεροπλάνο|Flugzeug",
    "στάση|Haltestelle", "πόλη|Stadt", "χωριό|Dorf", "βουνό|Berg", "είσοδος|Eingang", "έξοδος|Ausgang", "Χάθηκα.|Ich habe mich verlaufen.", "Τι ώρα φεύγει το πλοίο;|Wann fährt das Schiff ab?"] },
  { key: "architektur", art: 24, name: "Architektur", can: "Du kannst über Tempel, Häuser und Baustoffe sprechen.", words: [
    "αρχιτεκτονική|Architektur", "κτίριο|Gebäude", "πολυκατοικία|Mehrfamilienhaus|Prägt mit seinen vielen Balkonen ganz Athen.", "ουρανοξύστης|Wolkenkratzer|Wörtlich „Himmelskratzer“.",
    "ναός|Tempel", "κίονας|Säule", "Ακρόπολη|Akropolis|Wörtlich „Oberstadt“.", "Παρθενώνας|Parthenon",
    "αρχαίο θέατρο|antikes Theater", "κάστρο|Burg", "εκκλησία|Kirche", "τρούλος|Kuppel",
    "πύργος|Turm", "γέφυρα|Brücke", "πλατεία|Platz", "αυλή|Innenhof",
    "στέγη|Dach", "όροφος|Stockwerk", "μάρμαρο|Marmor", "πέτρα|Stein",
    "τσιμέντο|Zement", "Ποιος το σχεδίασε;|Wer hat das entworfen?", "Από ποιον αιώνα είναι;|Aus welchem Jahrhundert ist das?", "Μου αρέσει αυτό το κτίριο.|Mir gefällt dieses Gebäude."] },
  { key: "laden", art: 15, name: "Einkaufen", can: "Du kommst in jedem Laden durch.", words: [
    "μαγαζί|Laden", "ανοιχτό|geöffnet", "κλειστό|geschlossen", "λεφτά|Geld", "μετρητά|Bargeld", "τσάντα|Tasche", "φτηνό|billig", "ακριβό|teuer",
    "Απλώς κοιτάω.|Ich schaue nur.", "Θα το πάρω.|Ich nehme das.", "Είναι πολύ ακριβό.|Das ist zu teuer.", "Μπορώ να πληρώσω με κάρτα;|Kann ich mit Karte zahlen?", "τιμή|Preis", "ταμείο|Kasse", "φούρνος|Bäckerei|Heißt auch Backofen.", "φαρμακείο|Apotheke",
    "ρούχα|Kleidung", "παπούτσια|Schuhe", "φόρεμα|Kleid", "παντελόνι|Hose", "πουκάμισο|Hemd", "μέγεθος|Größe", "Πού είναι το ταμείο;|Wo ist die Kasse?", "Μπορώ να το δοκιμάσω;|Kann ich das anprobieren?"] },
  { key: "zuhause", art: 16, name: "Zu Hause", can: "Du kannst deine Wohnung beschreiben.", words: [
    "σπίτι|Haus", "διαμέρισμα|Wohnung", "κουζίνα|Küche", "μπάνιο|Badezimmer", "δωμάτιο|Zimmer", "κρεβάτι|Bett", "καναπές|Sofa", "καρέκλα|Stuhl",
    "παράθυρο|Fenster", "πόρτα|Tür", "κλειδί|Schlüssel", "Είμαι στο σπίτι.|Ich bin zu Hause.", "λάμπα|Lampe", "καθρέφτης|Spiegel", "ντουλάπα|Schrank", "ψυγείο|Kühlschrank",
    "τοίχος|Wand", "σκάλα|Treppe", "κήπος|Garten", "μπαλκόνι|Balkon", "κουτάλι|Löffel", "πιρούνι|Gabel", "μαχαίρι|Messer", "Σαν στο σπίτι σου!|Fühl dich wie zu Hause!"] },
  { key: "farben", art: 17, name: "Farben und Wetter", can: "Du kannst über das Wetter plaudern.", words: [
    "μπλε|blau", "άσπρο|weiß", "κόκκινο|rot", "μαύρο|schwarz", "πράσινο|grün", "κίτρινο|gelb", "Κάνει ζέστη.|Es ist heiß.", "Κάνει κρύο.|Es ist kalt.",
    "Έχει ήλιο.|Die Sonne scheint.", "Βρέχει.|Es regnet.", "ουρανός|Himmel", "σύννεφο|Wolke", "ροζ|rosa", "γκρι|grau", "καφέ|braun|Wie „Kaffee“.", "μωβ|lila",
    "πορτοκαλί|orange", "βροχή|Regen", "χιόνι|Schnee", "αέρας|Wind", "καταιγίδα|Gewitter", "ομίχλη|Nebel", "Χιονίζει.|Es schneit.", "Τι καιρό κάνει;|Wie ist das Wetter?"] },
  { key: "koerper", art: 26, name: "Körper", can: "Du kannst sagen, wo es zwickt.", words: [
    "κεφάλι|Kopf", "πρόσωπο|Gesicht", "μάτι|Auge", "αυτί|Ohr",
    "μύτη|Nase", "στόμα|Mund", "δόντι|Zahn", "γλώσσα|Zunge",
    "μαλλιά|Haare", "λαιμός|Hals", "ώμος|Schulter", "μπράτσο|Arm",
    "χέρι|Hand", "δάχτυλο|Finger", "πλάτη|Rücken", "κοιλιά|Bauch",
    "πόδι|Bein", "γόνατο|Knie", "πέλμα|Fußsohle", "δέρμα|Haut",
    "αίμα|Blut", "κόκαλο|Knochen", "γένια|Bart", "μυαλό|Gehirn"] },
  { key: "arzt", art: 27, name: "Beim Arzt", can: "Du kannst beim Arzt und in der Apotheke erklären, was dir fehlt.", words: [
    "γιατρός|Arzt", "νοσοκομείο|Krankenhaus", "φάρμακο|Medikament", "χάπι|Tablette",
    "συνταγή|Rezept", "πυρετός|Fieber", "βήχας|Husten", "συνάχι|Schnupfen",
    "γρίπη|Grippe", "πόνος|Schmerz", "πληγή|Wunde", "τσιρότο|Pflaster",
    "επίδεσμος|Verband", "εμβόλιο|Impfstoff", "οδοντίατρος|Zahnarzt", "αλλεργία|Allergie",
    "Χρειάζομαι γιατρό.|Ich brauche einen Arzt.", "Καλέστε ασθενοφόρο!|Rufen Sie einen Krankenwagen!", "Πού πονάει;|Wo tut es weh?", "Πονάει εδώ.|Es tut hier weh.",
    "Έχω πυρετό.|Ich habe Fieber.", "Περαστικά!|Gute Besserung!", "Βοήθεια!|Hilfe!", "Νιώθω καλύτερα.|Ich fühle mich besser."] },
  { key: "obst", art: 28, name: "Obst und Gemüse", can: "Du kannst auf dem Markt einkaufen.", words: [
    "φρούτα|Obst", "λαχανικά|Gemüse", "αχλάδι|Birne", "πορτοκάλι|Apfelsine",
    "σταφύλια|Weintrauben", "κεράσι|Kirsche", "ροδάκινο|Pfirsich", "βερίκοκο|Aprikose",
    "δαμάσκηνο|Pflaume", "καρπούζι|Wassermelone", "πεπόνι|Honigmelone", "σμέουρο|Himbeere",
    "ανανάς|Ananas", "σύκο|Feige", "ρόδι|Granatapfel", "πιπεριά|Paprika",
    "λάχανο|Kohl", "μαρούλι|Kopfsalat", "σπανάκι|Spinat", "μανιτάρια|Pilze",
    "φασόλια|Bohnen", "αρακάς|Erbsen", "καλαμπόκι|Mais", "κολοκύθα|Kürbis"] },
  { key: "tiere", art: 29, name: "Tiere", can: "Du kannst Tiere im Zoo und auf dem Bauernhof benennen.", words: [
    "ζώο|Tier", "άλογο|Pferd", "αγελάδα|Kuh", "γουρούνι|Schwein",
    "πρόβατο|Schaf", "κατσίκα|Ziege", "κότα|Huhn", "πουλί|Vogel",
    "ποντίκι|Maus", "κουνέλι|Kaninchen", "αρκούδα|Bär", "λύκος|Wolf",
    "αλεπού|Fuchs", "λιοντάρι|Löwe", "μαϊμού|Affe", "σκαντζόχοιρος|Igel",
    "βάτραχος|Frosch", "φίδι|Schlange", "χελώνα|Schildkröte", "δελφίνι|Delfin",
    "μέλισσα|Biene", "πεταλούδα|Schmetterling", "αράχνη|Spinne", "κουνούπι|Mücke"] },
  { key: "natur", art: 30, name: "Natur", can: "Du kannst erzählen, was du draußen siehst.", words: [
    "φύση|Natur", "δέντρο|Baum", "λουλούδι|Blume", "φύλλο|Blatt",
    "γρασίδι|Gras", "δάσος|Wald", "λιβάδι|Wiese", "χωράφι|Feld",
    "ποτάμι|Fluss", "λίμνη|See", "καταρράκτης|Wasserfall", "γη|Erde",
    "κόσμος|Welt", "σκιά|Schatten", "φωτιά|Feuer", "φεγγάρι|Mond",
    "τριαντάφυλλο|Rose", "ρίζα|Wurzel", "κοιλάδα|Tal", "λόφος|Hügel",
    "σπηλιά|Höhle", "ακτή|Küste", "μονοπάτι|Pfad", "ουράνιο τόξο|Regenbogen"] },
  { key: "kleidung", art: 31, name: "Kleidung", can: "Du kannst sagen, was du trägst.", words: [
    "μπλουζάκι|T-Shirt", "πουλόβερ|Pullover", "μπουφάν|Jacke", "παλτό|Mantel",
    "φούστα|Rock", "τζιν|Jeans", "κάλτσες|Socken", "εσώρουχα|Unterwäsche",
    "μπότες|Stiefel", "σανδάλια|Sandalen", "αθλητικά παπούτσια|Turnschuhe", "κασκόλ|Schal",
    "σκούφος|Mütze", "γάντια|Handschuhe", "ζώνη|Gürtel", "γραβάτα|Krawatte",
    "κοστούμι|Anzug", "δαχτυλίδι|Ring", "κολιέ|Halskette", "σκουλαρίκια|Ohrringe",
    "ρολόι|Armbanduhr", "γυαλιά|Brille", "φερμουάρ|Reißverschluss", "Σου πάει πολύ.|Das steht dir gut."] },
  { key: "beruf", art: 32, name: "Berufe", can: "Du kannst sagen, was jemand beruflich macht.", words: [
    "επάγγελμα|Beruf", "δασκάλα|Lehrerin", "νοσοκόμα|Krankenschwester", "μάγειρας|Koch",
    "φούρναρης|Bäcker", "αστυνομικός|Polizist", "πυροσβέστης|Feuerwehrmann", "αρχιτέκτονας|Architekt",
    "μηχανικός|Ingenieur", "δικηγόρος|Anwalt", "πωλήτρια|Verkäuferin", "κομμώτρια|Friseurin",
    "τεχνίτης|Handwerker", "ηλεκτρολόγος|Elektriker", "μαραγκός|Tischler", "καλλιτέχνιδα|Künstlerin",
    "μουσικός|Musiker", "ηθοποιός|Schauspieler", "δημοσιογράφος|Journalist", "οδηγός|Fahrer",
    "αγρότης|Bauer", "φοιτήτρια|Studentin", "Τι δουλειά κάνεις;|Was machst du beruflich?", "Ψάχνω δουλειά.|Ich suche Arbeit."] },
  { key: "arbeit", art: 33, name: "Arbeit und Büro", can: "Du kannst dich im Büro verständigen.", words: [
    "δουλειά|Arbeit", "γραφείο|Büro", "αφεντικό|Chef", "συνάδελφος|Kollege",
    "πελάτης|Kunde", "σύσκεψη|Besprechung", "έργο|Projekt", "εργασία|Aufgabe",
    "συμβόλαιο|Vertrag", "μισθός|Gehalt", "εταιρεία|Firma", "εκτυπωτής|Drucker",
    "στυλό|Kugelschreiber", "ντοσιέ|Ordner", "ημερολόγιο|Kalender", "διάλειμμα|Pause",
    "προθεσμία|Frist", "επιτυχία|Erfolg", "σχέδιο|Plan", "λάθος|Fehler",
    "ερώτηση|Frage", "απάντηση|Antwort", "Είμαι στο γραφείο.|Ich bin im Büro.", "Σήμερα δουλεύω από το σπίτι.|Heute arbeite ich zu Hause."] },
  { key: "schule", art: 34, name: "Schule und Lernen", can: "Du kannst über Unterricht und Lernen sprechen.", words: [
    "πανεπιστήμιο|Universität", "τάξη|Klasse", "μάθημα|Unterricht", "άσκηση|Übung",
    "τετράδιο|Heft", "βιβλίο|Buch", "σελίδα|Seite", "μολύβι|Bleistift",
    "γόμα|Radiergummi", "ψαλίδι|Schere", "χάρακας|Lineal", "πίνακας|Tafel",
    "λέξη|Wort", "πρόταση|Satz", "γράμμα|Buchstabe", "λεξικό|Wörterbuch",
    "γραμματική|Grammatik", "παράδειγμα|Beispiel", "σημασία|Bedeutung", "εξέταση|Prüfung",
    "βαθμός|Note", "ιστορία|Geschichte", "μαθηματικά|Mathematik", "Έχω μια ερώτηση.|Ich habe eine Frage."] },
  { key: "hobby", art: 35, name: "Freizeit und Sport", can: "Du kannst erzählen, was du in deiner Freizeit machst.", words: [
    "χόμπι|Hobby", "αθλητισμός|Sport", "ποδόσφαιρο|Fußball", "μπάσκετ|Basketball",
    "τένις|Tennis", "κολύμπι|Schwimmen", "πεζοπορία|Wanderung", "γυμναστήριο|Fitnessstudio",
    "ομάδα|Mannschaft", "παιχνίδι|Spiel", "χαρτιά|Spielkarten", "ταινία|Film",
    "μυθιστόρημα|Roman", "ζωγραφιά|Gemälde", "κάμερα|Kamera", "ψάρεμα|Angeln",
    "τέχνη|Kunst", "εφημερίδα|Zeitung", "πιάνο|Klavier", "νίκη|Sieg",
    "σκάκι|Schach", "Τι σου αρέσει να κάνεις;|Was machst du gern?", "Μου αρέσει να παίζω ποδόσφαιρο.|Ich spiele gern Fußball.", "Ποιος κέρδισε;|Wer hat gewonnen?"] },
  { key: "adjektive", art: 36, name: "Eigenschaften", can: "Du kannst Dinge genau beschreiben.", words: [
    "μεγάλο|groß", "μικρό|klein", "μακρύ|lang", "κοντό|kurz",
    "παλιό|alt", "καινούριο|neu", "νέος|jung", "γρήγορο|schnell",
    "αργό|langsam", "δυνατός|stark", "αδύναμος|schwach", "ελαφρύ|leicht",
    "βαρύ|schwer", "γεμάτο|voll", "άδειο|leer", "καθαρό|sauber",
    "βρώμικο|schmutzig", "θορυβώδες|laut", "ήσυχο|leise", "όμορφο|schön",
    "άσχημο|hässlich", "εύκολο|einfach", "δύσκολο|schwierig", "σημαντικό|wichtig"] },
  { key: "menschen", art: 37, name: "Menschen beschreiben", can: "Du kannst erzählen, wie jemand ist.", words: [
    "άνθρωπος|Mensch", "όνομα|Name", "γείτονας|Nachbar", "ευγενικός|höflich",
    "αστείος|lustig", "έξυπνος|klug", "ειλικρινής|ehrlich", "θαρραλέος|mutig",
    "ντροπαλός|schüchtern", "τεμπέλης|faul", "εργατικός|fleißig", "περίεργος|neugierig",
    "υπομονετικός|geduldig", "γενναιόδωρος|großzügig", "πλούσιος|reich", "διάσημος|berühmt",
    "ωραίος|hübsch", "αδύνατος|schlank", "ξανθός|blond", "Αυτός είναι πολύ καλός.|Er ist sehr nett.",
    "Αυτή είναι αστεία.|Sie ist lustig.", "Πώς είναι αυτή;|Wie ist sie so?", "Αυτός έχει μπλε μάτια.|Er hat blaue Augen.", "Ταιριάζουμε πολύ.|Wir passen gut zusammen."] },
  { key: "mehrverben", art: 38, name: "Mehr Verben", can: "Du kannst noch mehr von deinem Tag erzählen.", words: [
    "έρχομαι|ich komme", "μένω|ich bleibe", "οδηγώ|ich fahre", "πετάω|ich fliege",
    "κολυμπάω|ich schwimme", "μαθαίνω|ich lerne", "ξέρω|ich weiß", "σκέφτομαι|ich denke",
    "πιστεύω|ich glaube", "ρωτάω|ich frage", "απαντάω|ich antworte", "ανοίγω|ich öffne",
    "κλείνω|ich schließe", "παίρνω|ich nehme", "δίνω|ich gebe", "φέρνω|ich bringe",
    "βρίσκω|ich finde", "χάνω|ich verliere", "ξεχνάω|ich vergesse", "θυμάμαι|ich erinnere mich",
    "αρχίζω|ich beginne", "γελάω|ich lache", "κλαίω|ich weine", "ονειρεύομαι|ich träume"] },
  { key: "technik", art: 39, name: "Handy und Internet", can: "Du kannst über Handy und Computer reden.", words: [
    "κινητό|Handy", "υπολογιστής|Computer", "λάπτοπ|Laptop", "οθόνη|Bildschirm",
    "πληκτρολόγιο|Tastatur", "φορτιστής|Ladegerät", "μπαταρία|Akku", "ακουστικά|Kopfhörer",
    "μήνυμα|Nachricht", "ιμέιλ|E-Mail", "κωδικός|Passwort", "ίντερνετ|Internet",
    "ιστοσελίδα|Webseite", "εφαρμογή|App", "αρχείο|Datei", "σύνδεσμος|Link",
    "βίντεο|Video", "ηχείο|Lautsprecher", "πρίζα|Steckdose", "τηλεόραση|Fernseher",
    "Έχετε ίντερνετ;|Haben Sie Internet?", "Δεν έχω μπαταρία.|Mein Akku ist leer.", "Στείλε μου μια φωτογραφία.|Schick mir ein Foto.", "Θα σου γράψω αργότερα.|Ich schreibe dir später."] },
  { key: "reise", art: 40, name: "Reisen und Hotel", can: "Du kannst im Hotel einchecken und unterwegs zurechtkommen.", words: [
    "βαλίτσα|Koffer", "σακίδιο|Rucksack", "διαβατήριο|Reisepass", "ταυτότητα|Ausweis",
    "ξενοδοχείο|Hotel", "ρεσεψιόν|Rezeption", "μονόκλινο|Einzelzimmer", "δίκλινο|Doppelzimmer",
    "ασανσέρ|Aufzug", "αποσκευές|Gepäck", "ταξίδι|Reise", "χάρτης|Landkarte",
    "σύνορα|Grenze", "άφιξη|Ankunft", "αναχώρηση|Abfahrt", "καθυστέρηση|Verspätung",
    "σκηνή|Zelt", "εκδρομή|Ausflug", "ενθύμιο|Andenken", "καρτ ποστάλ|Postkarte",
    "ταξιδιωτικός οδηγός|Reiseführer", "Έχετε ελεύθερο δωμάτιο;|Haben Sie ein freies Zimmer?", "Τι ώρα έχει πρωινό;|Wann gibt es Frühstück?", "Θα μείνουμε δύο βράδια.|Wir bleiben zwei Nächte."] },
  { key: "haushalt", art: 41, name: "Kochen und Putzen", can: "Du kannst dich im Haushalt absprechen.", words: [
    "κατσαρόλα|Topf", "τηγάνι|Pfanne", "μπολ|Schüssel", "πλυντήριο πιάτων|Spülmaschine",
    "πλυντήριο|Waschmaschine", "ηλεκτρική σκούπα|Staubsauger", "σκούπα|Besen", "σαπούνι|Seife",
    "σαμπουάν|Shampoo", "οδοντόβουρτσα|Zahnbürste", "οδοντόκρεμα|Zahnpasta", "χαρτί υγείας|Toilettenpapier",
    "κάδος|Mülleimer", "κουβέρτα|Decke", "μαξιλάρι|Kissen", "χαλί|Teppich",
    "κουρτίνα|Vorhang", "ντους|Dusche", "αλεύρι|Mehl", "μακαρόνια|Nudeln",
    "Μαγειρεύεις σήμερα;|Kochst du heute?", "Συμμαζεύω.|Ich räume auf.", "Μπορείς να βγάλεις τα σκουπίδια;|Kannst du den Müll rausbringen?", "Το νερό βράζει.|Das Wasser kocht."] },
  { key: "saetze", art: 25, satz: true, name: "Sätze bauen", can: "Du kannst eigene ganze Sätze bilden.", words: [
    "Πού είναι το κλειδί μου;|Wo ist mein Schlüssel?|Das „mein“ steht hinten: το κλειδί μου.", "Περιμένω το λεωφορείο.|Ich warte auf den Bus.", "Ο αδελφός μου έχει έναν σκύλο.|Mein Bruder hat einen Hund.", "Η αδελφή μου πίνει τσάι.|Meine Schwester trinkt Tee.",
    "Θέλω έναν καφέ με γάλα.|Ich will einen Kaffee mit Milch.", "Δεν έχω χρόνο σήμερα.|Ich habe heute keine Zeit.|||Σήμερα δεν έχω χρόνο/Δεν έχω σήμερα χρόνο", "Πάω τώρα στο μαγαζί.|Ich gehe jetzt in den Laden.|||Τώρα πάω στο μαγαζί/Πάω στο μαγαζί τώρα", "Πρέπει να δουλέψω αύριο.|Ich muss morgen arbeiten.|Nach „πρέπει να“ ändert sich das Verb: „δουλεύω“ wird zu „δουλέψω“.||Αύριο πρέπει να δουλέψω",
    "Τι κάνεις το Σαββατοκύριακο;|Was machst du am Wochenende?|||Το Σαββατοκύριακο τι κάνεις", "Μου αρέσει ο καφές χωρίς ζάχαρη.|Ich mag Kaffee ohne Zucker.", "Μένω σε ένα μικρό διαμέρισμα.|Ich wohne in einer kleinen Wohnung.", "Χθες ήμουν στο σπίτι.|Gestern war ich zu Hause.|||Ήμουν χθες στο σπίτι/Ήμουν στο σπίτι χθες",
    "Η οικογένειά σου είναι πολύ καλή.|Deine Familie ist sehr nett.|||Είναι πολύ καλή η οικογένειά σου", "Θέλεις να πάμε σινεμά;|Willst du mit mir ins Kino gehen?|Wörtlich „Willst du, dass wir ins Kino gehen?“", "Ψάχνω ένα δώρο για τη μαμά μου.|Ich suche ein Geschenk für meine Mama.|||Ψάχνω για τη μαμά μου ένα δώρο", "Το Σάββατο πάμε στη θάλασσα.|Am Samstag fahren wir ans Meer.|||Πάμε στη θάλασσα το Σάββατο/Πάμε το Σάββατο στη θάλασσα",
    "Αγόρασα ψωμί, τυρί και ντομάτες.|Ich habe Brot, Käse und Tomaten gekauft.", "Νομίζω ότι έχεις δίκιο.|Ich glaube, dass du recht hast.", "Δεν ξέρω πού είναι ο σταθμός.|Ich weiß nicht, wo der Bahnhof ist.", "Χαίρομαι που είσαι εδώ.|Ich freue mich, dass du hier bist.",
    "Μπορείς να μιλάς πιο αργά;|Kannst du langsamer sprechen?", "Είμαι κουρασμένη, γιατί δουλεύω πολύ.|Ich bin müde, weil ich viel arbeite.|„γιατί“ heißt „weil“ und auch „warum“.||Είμαι κουρασμένη γιατί πολύ δουλεύω", "Αν έχεις χρόνο, πάρε με τηλέφωνο.|Wenn du Zeit hast, ruf mich an.|||Πάρε με τηλέφωνο αν έχεις χρόνο", "Θα ήθελα να μιλάω καλύτερα ελληνικά.|Ich würde gern besser Griechisch sprechen.|||Θα ήθελα να μιλάω ελληνικά καλύτερα"] },
];
if (typeof module !== "undefined") module.exports = TOPICS;
