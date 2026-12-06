# Foodblog

Unsere Restaurant-Rezensionen, veröffentlicht mit GitHub Pages.

## Neue Rezension selbst eintragen (ohne Claude)

1. Auf github.com die Datei `rezensionen.json` öffnen und auf den Stift (✏️ Bearbeiten) klicken.
2. Nach der Zeile mit der ersten `[` einen neuen Eintrag einfügen. Am einfachsten einen bestehenden Eintrag kopieren und anpassen:

```json
  {
    "name": "Name des Lokals",
    "datum": "2027-01-15",
    "ort": "Linz",
    "adresse": "Straße 1, 4020 Linz",
    "kueche": "Italienisch",
    "preisklasse": "€€",
    "punkte": {
      "ambiente": 8.0,
      "geschmack": 8.5,
      "service": 7.5,
      "preisLeistung": 7.0
    },
    "gegessen": ["Vorspeise", "Hauptspeise"],
    "bezahlt": "60 € für 2 Personen",
    "highlight": "Ein Satz, was am besten war",
    "rezension": "Der Text der Rezension. Eine Leerzeile wird mit \n\n geschrieben.",
    "fotos": ["fotos/dateiname.jpg"]
  },
```

3. Wichtig: Zwischen zwei Einträgen steht ein Komma, nach dem letzten Eintrag keines.
4. Unten auf „Commit changes“ klicken. Nach ca. einer Minute ist die Seite aktualisiert.

**Fotos:** Im Ordner `fotos` auf „Add file → Upload files“ klicken und das Bild hochladen. Dann den Dateinamen bei `fotos` eintragen.

**Karte:** Die Seite sucht den Standort automatisch über die Adresse. Falls ein Lokal falsch oder gar nicht auf der Karte erscheint, kannst du die Koordinaten selbst eintragen (in Google Maps rechts auf den Ort klicken, dann werden sie angezeigt): `"lat": 47.9186, "lng": 13.7985`

## Likes & Kommentare

Besucher können jede Rezension anonym liken und kommentieren (Name optional). Gespeichert wird alles kostenlos in einer Google-Tabelle.

**Einmalig einrichten (ca. 5 Minuten):**

1. Auf [sheets.new](https://sheets.new) eine neue Google-Tabelle anlegen, z. B. „Foodblog Likes & Kommentare“.
2. Menü **Erweiterungen → Apps Script**. Den vorhandenen Code löschen und den kompletten Inhalt von `backend/google-apps-script.js` einfügen. Speichern (💾).
3. Rechts oben **Bereitstellen → Neue Bereitstellung**. Beim Zahnrad „Web-App“ wählen.
   - Ausführen als: **Ich**
   - Zugriff: **Jeder**
4. **Bereitstellen** klicken und den Zugriff erlauben (Google warnt „App nicht überprüft“ → „Erweitert“ → „Zu … wechseln (unsicher)“ – das ist dein eigenes Skript).
5. Die angezeigte **Web-App-URL** kopieren (endet auf `/exec`).
6. In `index.html` die Zeile `const INTERAKTION_URL = "";` suchen und die URL zwischen die Anführungszeichen setzen. Committen – fertig.

**Kommentar löschen:** In der Google-Tabelle im Blatt „Kommentare“ die Zeile löschen.

**Wichtig:** Die Zuordnung läuft über den Restaurantnamen. Wird ein Name später geändert, beginnen Likes und Kommentare dort von vorne – außer man setzt im Eintrag `"id": "alter-name-klein-mit-bindestrichen"`.

Wenn du den Code in Apps Script später änderst: **Bereitstellen → Bereitstellungen verwalten → ✏️ → Version „Neue Version“**, damit die URL gleich bleibt.

**Bewertung:** Vier Kategorien (Ambiente, Geschmack, Service, Preis-Leistung) von 0 bis 10. Die Gesamtnote rechnet die Seite automatisch als Durchschnitt.
