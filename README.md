# FreiRaum

**Lern- und Projekträume für Studierende in Bern und Zürich. Von Studierenden für Studierende.**

FreiRaum ist eine studentische Initiative: Studierende aller Schweizer Hochschulen sollen
stundenweise einen ruhigen Raum zum Lernen oder für Gruppenarbeiten buchen können.
Die Buchungen laufen über das [Timify](https://www.timify.com/) Buchungs-Widget.

## 🌐 Live-Ansicht
Die Website wird über GitHub Pages gehostet:
👉 **https://freiraumler.github.io/FreiRaum/ (bis die eigene Domain eingerichtet ist)**

## 📁 Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Hero, Problem, Ablauf, Standorte und Räume, FAQ, Über uns |
| `styles.css` | Gesamtes Design. Farben stehen ganz oben unter `:root` |
| `script.js` | Einstellungen (Tally-Formular, Zähler) ganz oben, dazu Menü, Stadt-Filter und Aktionsleiste |
| `impressum.html` | Impressum (Vorlage, muss noch ausgefüllt werden) |
| `datenschutz.html` | Datenschutzerklärung (Vorlage, muss noch geprüft werden) |
| `favicon.svg` | Logo-Icon für den Browser-Tab |

Die Seite ist bewusst reines HTML/CSS ohne Build-Schritt: Jede Änderung auf `main` ist nach 1–2 Minuten live.

## 🛠️ Anpassungen vornehmen

### Einen Raum hinzufügen
1. In `index.html` nach `room-card` suchen.
2. Einen ganzen `<article class="room-card"> … </article>`-Block kopieren und darunter einfügen.
3. Name, Personenzahl, Beschreibung und Ausstattung anpassen.

### Einen Standort hinzufügen
1. In `index.html` einen ganzen `<div class="location" …> … </div>`-Block kopieren.
2. `data-city` auf `bern` oder `zuerich` setzen (für den Filter), Name, Adresse und Öffnungszeiten anpassen.
3. Für eine neue Stadt zusätzlich einen Filter-Button in `<div class="filter">` ergänzen.

### Farben ändern
In `styles.css` ganz oben die Variablen unter `:root` anpassen, z. B. `--color-accent`.

## 📝 Interessensliste (Mitmachen) einrichten

Der Bereich «Mitmachen» bettet ein [Tally](https://tally.so)-Formular ein (gratis, unbegrenzte Antworten).

1. Auf tally.so ein Konto erstellen und ein neues Formular anlegen.
2. Vorgeschlagene Fragen:
   - **Hochschule** (Dropdown, Pflicht): Uni Bern, Uni Zürich, ETH Zürich, BFH, ZHAW, PH Bern, PHZH, … Andere
   - **Studienrichtung** (Kurzantwort, optional)
   - **In welcher Stadt würdest du FreiRaum nutzen?** (Mehrfachauswahl, Pflicht): Bern, Zürich, Basel, Luzern, St. Gallen, Andere
   - **Wie oft würdest du einen Raum buchen?** (Einfachauswahl, Pflicht): Mehrmals pro Woche, Etwa einmal pro Woche, Ein paar Mal pro Semester, Nur in der Prüfungsphase
   - **Wofür?** (Mehrfachauswahl, optional): Allein lernen, Gruppenarbeiten, Online-Prüfungen/Calls, Anderes
   - **E-Mail für Neuigkeiten** (E-Mail, optional)
   - **Einwilligung** (Checkbox, Pflicht): «Ich bin einverstanden, dass FreiRaum meine Angaben gemäss Datenschutzerklärung verwendet.»
3. Formular veröffentlichen und die ID aus dem Link kopieren (bei `https://tally.so/r/w4Xyz9` ist es `w4Xyz9`).
4. In `script.js` ganz oben bei `tallyFormId` eintragen.

**Zähler:** In `script.js` die Werte `anmeldungen` und `hochschulen` von Zeit zu Zeit aus Tally abschreiben. Der Zähler erscheint auf der Seite erst ab 50 Anmeldungen.

## ✅ Offene Punkte
- [ ] Echte Räume und Standorte eintragen (aktuell sind es Beispiel-Räume)
- [ ] In Timify jeden Raum als eigene Ressource anlegen und pro Button verknüpfen
- [ ] Tally-Formular erstellen und ID in `script.js` eintragen
- [ ] Echte Kontakt-E-Mail eintragen (aktuell `kontakt@example.ch`)
- [ ] Impressum und Datenschutz ausfüllen bzw. prüfen lassen
- [ ] Regeln im FAQ (max. Buchungsdauer, No-Shows, Kosten) im Team bestätigen
