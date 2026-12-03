# FreiRaum

**Lern- und Projekträume für Studierende in Bern und Zürich. Von Studierenden für Studierende.**

FreiRaum ist eine studentische Initiative: Studierende aller Schweizer Hochschulen sollen
stundenweise einen ruhigen Raum zum Lernen oder für Gruppenarbeiten buchen können.
Die Buchungen laufen über das [Timify](https://www.timify.com/) Buchungs-Widget.

## 🌐 Live-Ansicht
Die Website wird über GitHub Pages gehostet:
👉 **https://gllswn.github.io/FreiRaum/**

## 📁 Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Hero, Problem, Ablauf, Standorte und Räume, FAQ, Über uns |
| `styles.css` | Gesamtes Design. Farben stehen ganz oben unter `:root` |
| `script.js` | Stadt-Filter bei den Räumen und Tastaturbedienung der Buchungs-Buttons |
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

## ✅ Offene Punkte
- [ ] Echte Räume und Standorte eintragen (aktuell sind es Beispiel-Räume)
- [ ] In Timify jeden Raum als eigene Ressource anlegen und pro Button verknüpfen
- [ ] Echte Kontakt-E-Mail eintragen (aktuell `kontakt@example.ch`)
- [ ] Impressum und Datenschutz ausfüllen bzw. prüfen lassen
- [ ] Regeln im FAQ (max. Buchungsdauer, No-Shows, Kosten) im Team bestätigen
