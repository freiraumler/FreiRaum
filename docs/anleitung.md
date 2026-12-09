# Anleitung für das Team

Diese Anleitung erklärt, wie die Website aufgebaut ist und wie man Inhalte ändert.
Alle Änderungen auf dem Branch `main` werden über GitHub Pages automatisch veröffentlicht, meist innert 1–2 Minuten.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite mit allen Bereichen: Einstieg, Problem, Ablauf, Standorte und Räume, Mitmachen, FAQ, Über uns |
| `styles.css` | Gesamtes Design. Farben und Abstände stehen ganz oben unter `:root` |
| `script.js` | Einstellungen (Tally-Formular, Zähler) ganz oben, dazu Menü, Stadt-Filter und Aktionsleiste |
| `impressum.html` | Impressum |
| `datenschutz.html` | Datenschutzerklärung |
| `favicon.svg` | Logo für den Browser-Tab |
| `CNAME` | Eigene Domain für GitHub Pages |

## Inhalte ändern

### Raum hinzufügen
1. In `index.html` nach `room-card` suchen.
2. Einen ganzen `<article class="room-card"> … </article>`-Block kopieren und darunter einfügen.
3. Name, Personenzahl, Beschreibung und Ausstattung anpassen.

### Standort hinzufügen
1. In `index.html` einen ganzen `<div class="location" …> … </div>`-Block kopieren.
2. `data-city` auf `bern` oder `zuerich` setzen, damit der Stadt-Filter funktioniert. Name, Adresse und Öffnungszeiten anpassen.
3. Für eine neue Stadt zusätzlich einen Filter-Button in `<div class="filter">` ergänzen.

### Farben ändern
In `styles.css` ganz oben die Variablen unter `:root` anpassen, zum Beispiel `--color-accent`.

## Buchungen (Timify)

Jeder Buchungs-Button ist ein Element mit der Klasse `timify-button` und der Konto-ID von Timify (`data-account-id`).
Im Moment öffnen alle Buttons denselben Kalender. Sobald in Timify jeder Raum als eigene Ressource angelegt ist, können die Buttons auf den jeweiligen Raum verweisen.

## Interessensliste (Tally)

Der Bereich «Mitmachen» bettet ein Formular von [Tally](https://tally.so) ein (kostenlos, unbegrenzte Antworten).

1. Auf tally.so ein Konto erstellen und ein Formular anlegen.
2. Vorgeschlagene Fragen:
   - **Hochschule** (Dropdown, Pflicht): Uni Bern, Uni Zürich, ETH Zürich, BFH, ZHAW, PH Bern, PHZH, Andere
   - **Studienrichtung** (Kurzantwort, optional)
   - **In welcher Stadt würdest du FreiRaum nutzen?** (Mehrfachauswahl, Pflicht): Bern, Zürich, Basel, Luzern, St. Gallen, Andere
   - **Wie oft würdest du einen Raum buchen?** (Einfachauswahl, Pflicht): Mehrmals pro Woche, Etwa einmal pro Woche, Ein paar Mal pro Semester, Nur in der Prüfungsphase
   - **Wofür?** (Mehrfachauswahl, optional): Allein lernen, Gruppenarbeiten, Online-Prüfungen und Calls, Anderes
   - **E-Mail für Neuigkeiten** (E-Mail, optional)
   - **Einwilligung** (Checkbox, Pflicht): «Ich bin einverstanden, dass FreiRaum meine Angaben gemäss Datenschutzerklärung verwendet.»
3. Formular veröffentlichen und die ID aus dem Link kopieren. Bei `https://tally.so/r/w4Xyz9` ist es `w4Xyz9`.
4. In `script.js` ganz oben bei `tallyFormId` eintragen.

**Zähler:** In `script.js` die Werte `anmeldungen` und `hochschulen` regelmässig aus Tally übernehmen. Der Zähler erscheint auf der Website erst ab 50 Anmeldungen.

## Lokal ansehen

Die Website braucht keinen Build-Schritt. `index.html` im Browser öffnen genügt.

## Offene Punkte

- Echte Räume und Standorte eintragen (im Moment sind es Beispielräume)
- In Timify jeden Raum als eigene Ressource anlegen und mit seinem Button verknüpfen
- Tally-Formular erstellen und die ID in `script.js` eintragen
- Echte Kontakt-E-Mail eintragen (im Moment `kontakt@example.ch`)
- Impressum ausfüllen und Datenschutzerklärung prüfen lassen
- Regeln im FAQ (maximale Buchungsdauer, Nichterscheinen, Kosten) im Team bestätigen
- DNS-Eintrag bei iWay: CNAME `freiraum` auf `freiraumler.github.io`
