// Minidialoge. Je Zeile: [was die andere Person sagt|deutsch, passende Antwort|deutsch, zwei unpassende Antworten|deutsch]
// Aufnahmen in ton/<key>.mp3 abwechselnd: andere Person, Antwort. Ein key endet nie auf eine Ziffer.
const DIALOGE = [
  { key: "danruf", name: "Wegen des Zimmers anrufen", can: "Du rufst wegen eines WG-Zimmers an.", zeilen: [
    ["Halo, słucham?|Hallo, ja bitte?", "Dzień dobry, dzwonię w sprawie pokoju.|Guten Tag, ich rufe wegen des Zimmers an.", "Dobranoc!|Gute Nacht!", "Tak, jutro mi pasuje.|Ja, morgen passt mir."],
    ["Tak, pokój jest jeszcze wolny.|Ja, das Zimmer ist noch frei.", "Super! Ile wynosi czynsz?|Super! Wie hoch ist die Miete?", "Boli mnie ząb.|Ich habe Zahnschmerzen.", "Dziękuję, do widzenia!|Danke, auf Wiedersehen!"],
    ["Tysiąc dwieście złotych miesięcznie.|1200 Złoty im Monat.", "Czy opłaty są wliczone?|Sind die Nebenkosten dabei?", "To moja siostra.|Das ist meine Schwester.", "Dzień dobry, dzwonię w sprawie pokoju.|Guten Tag, ich rufe wegen des Zimmers an."],
    ["Tak, wszystko jest w cenie.|Ja, alles ist im Preis drin.", "Kiedy mogę obejrzeć pokój?|Wann kann ich das Zimmer ansehen?", "Super! Ile wynosi czynsz?|Super! Wie hoch ist die Miete?", "Jest czerwony.|Er ist rot."],
    ["Może jutro o piątej?|Vielleicht morgen um fünf?", "Tak, jutro mi pasuje.|Ja, morgen passt mir.", "W zeszłym roku.|Letztes Jahr.", "Czy opłaty są wliczone?|Sind die Nebenkosten dabei?"],
    ["Świetnie, to do jutra!|Super, dann bis morgen!", "Dziękuję, do widzenia!|Danke, auf Wiedersehen!", "Dzień dobry, dzwonię w sprawie pokoju.|Guten Tag, ich rufe wegen des Zimmers an.", "Kiedy mogę obejrzeć pokój?|Wann kann ich das Zimmer ansehen?"]] },
  { key: "dbesuch", name: "Die Zimmerbesichtigung", can: "Du schaust dir das Zimmer an und lernst die WG kennen.", zeilen: [
    ["Cześć, wejdź! To jest ten pokój.|Hi, komm rein! Das ist das Zimmer.", "Ładny i jasny!|Schön und hell!", "Od pierwszego lutego.|Ab dem ersten Februar.", "Poproszę rachunek.|Die Rechnung, bitte."],
    ["Skąd jesteś?|Woher kommst du?", "Z Niemiec. Jestem tu na semestr.|Aus Deutschland. Ich bin für ein Semester hier.", "Ładny i jasny!|Schön und hell!", "W zeszłym roku.|Letztes Jahr."],
    ["Lubisz gotować?|Kochst du gern?", "Tak, gotuję prawie codziennie.|Ja, ich koche fast jeden Tag.", "Z Niemiec. Jestem tu na semestr.|Aus Deutschland. Ich bin für ein Semester hier.", "Od pierwszego lutego.|Ab dem ersten Februar."],
    ["Masz jakieś pytania?|Hast du Fragen?", "Tak, ile osób tu mieszka?|Ja, wie viele Leute wohnen hier?", "Jest czerwony.|Er ist rot.", "Z Niemiec. Jestem tu na semestr.|Aus Deutschland. Ich bin für ein Semester hier."],
    ["Trzy. Wszyscy są bardzo mili.|Drei. Alle sind sehr nett.", "Brzmi świetnie. Biorę ten pokój!|Klingt super. Ich nehme das Zimmer!", "Boli mnie ząb.|Ich habe Zahnschmerzen.", "Tak, ile osób tu mieszka?|Ja, wie viele Leute wohnen hier?"],
    ["Super! Od kiedy chcesz się wprowadzić?|Super! Ab wann willst du einziehen?", "Od pierwszego lutego.|Ab dem ersten Februar.", "Tak, gotuję prawie codziennie.|Ja, ich koche fast jeden Tag.", "W zeszłym roku.|Letztes Jahr."]] },
  { key: "dkueche", name: "In der WG-Küche", can: "Du planst mit deinem Mitbewohner den Abend.", zeilen: [
    ["Hej, jak minął dzień?|Hey, wie war dein Tag?", "Dobrze, dziękuję. A tobie?|Gut, danke. Und deiner?", "Tak, poproszę chleb i mleko.|Ja, Brot und Milch, bitte.", "Jest pod stołem.|Es ist unter dem Tisch."],
    ["Też dobrze. Chcesz herbaty?|Auch gut. Willst du Tee?", "Chętnie, bez cukru.|Gern, ohne Zucker.", "Ja. Ty sprzątasz jutro.|Ich. Du putzt morgen.", "Jadę pociągiem.|Ich fahre mit dem Zug."],
    ["Idę zaraz do sklepu. Coś ci kupić?|Ich gehe gleich einkaufen. Soll ich dir was mitbringen?", "Tak, poproszę chleb i mleko.|Ja, Brot und Milch, bitte.", "To moja siostra.|Das ist meine Schwester.", "Dobrze, dziękuję. A tobie?|Gut, danke. Und deiner?"],
    ["Jasne. Gotujemy coś razem?|Klar. Kochen wir was zusammen?", "Dobry pomysł! Może makaron?|Gute Idee! Vielleicht Nudeln?", "Ja. Ty sprzątasz jutro.|Ich. Du putzt morgen.", "Mam sto lat.|Ich bin hundert Jahre alt."],
    ["Super. Kto dzisiaj sprząta?|Super. Wer putzt heute?", "Ja. Ty sprzątasz jutro.|Ich. Du putzt morgen.", "Chętnie, bez cukru.|Gern, ohne Zucker.", "Jest pod stołem.|Es ist unter dem Tisch."],
    ["No dobra, zgoda.|Na gut, einverstanden.", "To do zobaczenia wieczorem!|Dann bis heute Abend!", "Wesołych Świąt!|Frohe Weihnachten!", "Chętnie, bez cukru.|Gern, ohne Zucker."]] },
  { key: "dparty", name: "Auf der WG-Party", can: "Du lernst jemanden auf einer Party kennen.", zeilen: [
    ["Cześć, jestem Kasia. A ty?|Hi, ich bin Kasia. Und du?", "Cześć, miło mi! Jestem Alex.|Hi, freut mich! Ich bin Alex.", "W zeszłym roku.|Letztes Jahr.", "Chętnie, poproszę piwo.|Gern, ein Bier bitte."],
    ["Skąd znasz Olę?|Woher kennst du Ola?", "Mieszkamy razem.|Wir wohnen zusammen.", "Chętnie, poproszę piwo.|Gern, ein Bier bitte.", "Jest czerwony.|Er ist rot."],
    ["Dobrze mówisz po polsku!|Du sprichst gut Polnisch!", "Dzięki, dopiero się uczę.|Danke, ich lerne noch.", "Jest pod stołem.|Es ist unter dem Tisch.", "Cześć, miło mi! Jestem Alex.|Hi, freut mich! Ich bin Alex."],
    ["Co studiujesz?|Was studierst du?", "Architekturę. A ty?|Architektur. Und du?", "Jadę pociągiem.|Ich fahre mit dem Zug.", "Mieszkamy razem.|Wir wohnen zusammen."],
    ["Informatykę. Chcesz coś do picia?|Informatik. Willst du was trinken?", "Chętnie, poproszę piwo.|Gern, ein Bier bitte.", "Architekturę. A ty?|Architektur. Und du?", "To moja siostra.|Das ist meine Schwester."],
    ["Proszę. Na zdrowie!|Bitte. Prost!", "Na zdrowie!|Prost!", "Dobranoc!|Gute Nacht!", "Architekturę. A ty?|Architektur. Und du?"]] },
  { key: "dtreffen", name: "Sich verabreden", can: "Du machst etwas fürs Wochenende aus.", zeilen: [
    ["Masz plany na weekend?|Hast du Pläne fürs Wochenende?", "Jeszcze nie. A co?|Noch nicht. Warum?", "Do soboty!|Bis Samstag!", "Jest czerwony.|Er ist rot."],
    ["W sobotę idziemy na koncert. Idziesz z nami?|Am Samstag gehen wir auf ein Konzert. Kommst du mit?", "Brzmi świetnie! O której?|Klingt super! Um wie viel Uhr?", "Poproszę rachunek.|Die Rechnung, bitte.", "Jasne, zaraz napiszę.|Klar, ich schreibe sie dir gleich."],
    ["O ósmej.|Um acht.", "Gdzie się spotykamy?|Wo treffen wir uns?", "To moja siostra.|Das ist meine Schwester.", "Jeszcze nie. A co?|Noch nicht. Warum?"],
    ["Przed klubem. Znasz drogę?|Vor dem Club. Kennst du den Weg?", "Nie, wyślij mi adres.|Nein, schick mir die Adresse.", "Do soboty!|Bis Samstag!", "Mam dwa koty.|Ich habe zwei Katzen."],
    ["Dobrze. Dasz mi swój numer?|Gut. Gibst du mir deine Nummer?", "Jasne, zaraz napiszę.|Klar, ich schreibe sie dir gleich.", "Gdzie się spotykamy?|Wo treffen wir uns?", "Nie lubię zupy.|Ich mag keine Suppe."],
    ["Super, to do soboty!|Super, dann bis Samstag!", "Do soboty!|Bis Samstag!", "Nie, wyślij mi adres.|Nein, schick mir die Adresse.", "W zeszłym roku.|Letztes Jahr."]] },
  { key: "dcafe", name: "Im Café bestellen", can: "Du bestellst Kaffee und Kuchen.", zeilen: [
    ["Dzień dobry, co podać?|Guten Tag, was darf es sein?", "Poproszę kawę z mlekiem.|Einen Kaffee mit Milch, bitte.", "Kartą, proszę.|Mit Karte, bitte.", "W zeszłym roku.|Letztes Jahr."],
    ["Dużą czy małą?|Einen großen oder kleinen?", "Małą, proszę.|Einen kleinen, bitte.", "To moja siostra.|Das ist meine Schwester.", "Na miejscu.|Zum Hieressen."],
    ["Coś do jedzenia?|Etwas zu essen?", "Tak, kawałek sernika.|Ja, ein Stück Käsekuchen.", "Kartą, proszę.|Mit Karte, bitte.", "Jest czerwony.|Er ist rot."],
    ["Na miejscu czy na wynos?|Zum Hieressen oder zum Mitnehmen?", "Na miejscu.|Zum Hieressen.", "Kartą, proszę.|Mit Karte, bitte.", "Mam dwa koty.|Ich habe zwei Katzen."],
    ["Kartą czy gotówką?|Mit Karte oder bar?", "Kartą, proszę.|Mit Karte, bitte.", "Tak, kawałek sernika.|Ja, ein Stück Käsekuchen.", "Małą, proszę.|Einen kleinen, bitte."],
    ["Dziękuję. Smacznego!|Danke. Guten Appetit!", "Dziękuję bardzo!|Vielen Dank!", "Boli mnie ząb.|Ich habe Zahnschmerzen.", "Małą, proszę.|Einen kleinen, bitte."]] },
  { key: "dbaecker", name: "Beim Bäcker", can: "Du kaufst Brot und einen Krapfen.", zeilen: [
    ["Dzień dobry, słucham.|Guten Tag, was darf es sein?", "Poproszę chleb i dwie bułki.|Ein Brot und zwei Brötchen, bitte.", "Dziękuję, miłego dnia!|Danke, schönen Tag!", "W zeszłym roku.|Letztes Jahr."],
    ["Pokroić chleb?|Soll ich das Brot schneiden?", "Tak, poproszę.|Ja, bitte.", "Z różą, proszę.|Mit Rosenmarmelade, bitte.", "Jadę pociągiem.|Ich fahre mit dem Zug."],
    ["Coś jeszcze?|Noch etwas?", "Tak, jeden pączek.|Ja, einen Krapfen.", "Dziękuję, miłego dnia!|Danke, schönen Tag!", "Jest czerwony.|Er ist rot."],
    ["Z różą czy z czekoladą?|Mit Rosenmarmelade oder Schokolade?", "Z różą, proszę.|Mit Rosenmarmelade, bitte.", "Proszę, dwadzieścia.|Bitte, zwanzig.", "Mam sto lat.|Ich bin hundert Jahre alt."],
    ["Osiemnaście złotych.|18 Złoty.", "Proszę, dwadzieścia.|Bitte, zwanzig.", "Z różą, proszę.|Mit Rosenmarmelade, bitte.", "Jest pod stołem.|Es ist unter dem Tisch."],
    ["Dwa złote reszty. Do widzenia!|Zwei Złoty zurück. Auf Wiedersehen!", "Dziękuję, miłego dnia!|Danke, schönen Tag!", "Poproszę chleb i dwie bułki.|Ein Brot und zwei Brötchen, bitte.", "Boli mnie ząb.|Ich habe Zahnschmerzen."]] },
  { key: "dweg", name: "Nach dem Weg fragen", can: "Du findest zum Bahnhof.", zeilen: [
    ["Mogę w czymś pomóc?|Kann ich helfen?", "Tak, szukam dworca.|Ja, ich suche den Bahnhof.", "W zeszłym roku.|Letztes Jahr.", "Rozumiem. Ile to minut?|Ich verstehe. Wie viele Minuten sind das?"],
    ["To niedaleko. Prosto, a potem w lewo.|Das ist nicht weit. Geradeaus und dann links.", "Przepraszam, proszę wolniej.|Entschuldigung, bitte langsamer.", "Tak, szukam dworca.|Ja, ich suche den Bahnhof.", "Poproszę rachunek.|Die Rechnung, bitte."],
    ["Prosto, potem w lewo.|Geradeaus, dann links.", "Rozumiem. Ile to minut?|Ich verstehe. Wie viele Minuten sind das?", "Wesołych Świąt!|Frohe Weihnachten!", "Tak, szukam dworca.|Ja, ich suche den Bahnhof."],
    ["Pieszo około dziesięciu.|Zu Fuß etwa zehn.", "Czy jedzie tam tramwaj?|Fährt eine Straßenbahn dorthin?", "To moja siostra.|Das ist meine Schwester.", "Tak, szukam dworca.|Ja, ich suche den Bahnhof."],
    ["Tak, numer cztery. Przystanek jest tam.|Ja, die Nummer vier. Die Haltestelle ist dort.", "Gdzie kupię bilet?|Wo kaufe ich eine Fahrkarte?", "Czy jedzie tam tramwaj?|Fährt eine Straßenbahn dorthin?", "Nie lubię zupy.|Ich mag keine Suppe."],
    ["W automacie w tramwaju.|Am Automaten in der Straßenbahn.", "Dziękuję za pomoc!|Danke für die Hilfe!", "Tak, szukam dworca.|Ja, ich suche den Bahnhof.", "Mam sto lat.|Ich bin hundert Jahre alt."]] },
  { key: "dnachbar", name: "Smalltalk im Treppenhaus", can: "Du plauderst mit dem Nachbarn.", zeilen: [
    ["Dzień dobry! Nowi sąsiedzi?|Guten Tag! Neue Nachbarn?", "Tak, mieszkam tu od tygodnia.|Ja, ich wohne seit einer Woche hier.", "Poproszę rachunek.|Die Rechnung, bitte.", "Tak, i chyba będzie padać.|Ja, und es wird wohl regnen."],
    ["I jak się podoba?|Und, wie gefällt es?", "Bardzo! Okolica jest piękna.|Sehr! Die Gegend ist schön.", "W zeszłym roku.|Letztes Jahr.", "Nawzajem, do widzenia!|Ebenso, auf Wiedersehen!"],
    ["Ale dziś zimno, prawda?|Ganz schön kalt heute, oder?", "Tak, i chyba będzie padać.|Ja, und es wird wohl regnen.", "Z Niemiec. Uczę się polskiego.|Aus Deutschland. Ich lerne Polnisch.", "To moja siostra.|Das ist meine Schwester."],
    ["Niestety. Skąd ten akcent?|Leider. Woher kommt der Akzent?", "Z Niemiec. Uczę się polskiego.|Aus Deutschland. Ich lerne Polnisch.", "Tak, i chyba będzie padać.|Ja, und es wird wohl regnen.", "Nie lubię zupy.|Ich mag keine Suppe."],
    ["Bardzo dobrze idzie!|Das klappt sehr gut!", "Dziękuję, to miłe.|Danke, das ist nett.", "Z Niemiec. Uczę się polskiego.|Aus Deutschland. Ich lerne Polnisch.", "Jest pod stołem.|Es ist unter dem Tisch."],
    ["To miłego dnia!|Dann schönen Tag!", "Nawzajem, do widzenia!|Ebenso, auf Wiedersehen!", "Dobranoc!|Gute Nacht!", "Tak, mieszkam tu od tygodnia.|Ja, ich wohne seit einer Woche hier."]] },
  { key: "dproblem", name: "Kleine WG-Probleme", can: "Du klärst, was in der WG gerade nicht klappt.", zeilen: [
    ["Hej, coś się stało?|Hey, ist etwas passiert?", "Tak, nie działa internet.|Ja, das Internet geht nicht.", "Ja mogę iść do sklepu.|Ich kann einkaufen gehen.", "Chętnie! Zrobię popcorn.|Gern! Ich mache Popcorn."],
    ["Znowu? Zaraz sprawdzę.|Schon wieder? Ich schaue gleich nach.", "Dzięki! I nie ma papieru toaletowego.|Danke! Und es gibt kein Toilettenpapier.", "Trochę. Możesz ją ściszyć?|Ein bisschen. Kannst du sie leiser machen?", "Mam sto lat.|Ich bin hundert Jahre alt."],
    ["Ojej. Kto robi dzisiaj zakupy?|Oje. Wer kauft heute ein?", "Ja mogę iść do sklepu.|Ich kann einkaufen gehen.", "Nie ma sprawy.|Kein Ding.", "Tak, nie działa internet.|Ja, das Internet geht nicht."],
    ["Super. Muzyka nie jest za głośna?|Super. Ist die Musik nicht zu laut?", "Trochę. Możesz ją ściszyć?|Ein bisschen. Kannst du sie leiser machen?", "Ja mogę iść do sklepu.|Ich kann einkaufen gehen.", "Mam dwa koty.|Ich habe zwei Katzen."],
    ["Jasne, przepraszam.|Klar, entschuldige.", "Nie ma sprawy.|Kein Ding.", "Chętnie! Zrobię popcorn.|Gern! Ich mache Popcorn.", "Jadę pociągiem.|Ich fahre mit dem Zug."],
    ["Wieczorem oglądamy film. Chcesz?|Heute Abend schauen wir einen Film. Willst du?", "Chętnie! Zrobię popcorn.|Gern! Ich mache Popcorn.", "Tak, nie działa internet.|Ja, das Internet geht nicht.", "Jest czerwony.|Er ist rot."]] },
];
