// Wortschatz. Format je Eintrag: "griechisch|deutsch|Hinweis (optional)|gesprochener Text (optional)".
// Neue Einträge nur hinten anhängen: der Lernstand hängt an Thema (key) + Position.
// art bestimmt das Muster des Tellers und bleibt je Thema gleich, auch wenn sich die Reihenfolge ändert.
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
];
if (typeof module !== "undefined") module.exports = TOPICS;
