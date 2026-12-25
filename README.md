# Babbeln

Kleine Sprachlern-App fürs Handy: Polnisch, Griechisch und Holländisch in einer installierbaren Web-App, die auch offline läuft.

- `start.js` merkt sich die gewählte Sprache und lädt nur deren Ordner aus `sprachen/`.
- `polnisch/` und `griechisch/` sind Hüllen um dieselbe App unter den alten Adressen, damit schon installierte Apps ihren Lernstand behalten.
- Wortschatz: `sprachen/<code>/data.js`, je Thema 24 Einträge. Der Lernstand hängt an Thema (`key`) + Position, deshalb darf kein `key` auf eine Ziffer enden.
- Grammatik und Gespräche: `sprachen/<code>/grammatik.js` und `dialoge.js`, bisher nur Polnisch. Welche Zusatzdateien eine Sprache hat, steht in `start.js` unter `mehr`. Das Format erklärt der Kopf jeder Datei. In Gesprächen spricht die andere Person mit der Stimme Piper `gosia`, die eigene Antwort mit `mc_speech` (beide CC0).

Nach jeder Änderung `python3 werkzeug/bauen.py` ausführen, damit installierte Apps die neue Version laden.

Audio: Polnisch und Holländisch mit Piper-Stimmen (CC0-Trainingsdaten), Griechisch mit Supertonic 3. Schriften: SIL Open Font License.
