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
    "highlight": "Ein Satz, was am besten war",
    "rezension": "Der Text der Rezension. Eine Leerzeile wird mit \n\n geschrieben.",
    "fotos": ["fotos/dateiname.jpg"]
  },
```

3. Wichtig: Zwischen zwei Einträgen steht ein Komma, nach dem letzten Eintrag keines.
4. Unten auf „Commit changes“ klicken. Nach ca. einer Minute ist die Seite aktualisiert.

**Fotos:** Im Ordner `fotos` auf „Add file → Upload files“ klicken und das Bild hochladen. Dann den Dateinamen bei `fotos` eintragen.

**Bewertung:** Vier Kategorien (Ambiente, Geschmack, Service, Preis-Leistung) von 0 bis 10. Die Gesamtnote rechnet die Seite automatisch als Durchschnitt.
