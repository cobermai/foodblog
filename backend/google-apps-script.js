/**
 * Foodblog – Likes & Kommentare
 *
 * Diesen Code in einer Google-Tabelle unter „Erweiterungen → Apps Script“
 * einfügen und als Web-App bereitstellen (Zugriff: „Jeder“).
 * Anleitung: siehe README.md im Repository.
 *
 * Die Tabelle bekommt automatisch zwei Blätter:
 *   „Likes“       – Restaurant-ID | Anzahl
 *   „Kommentare“  – Zeitpunkt | Restaurant-ID | Name | Text
 * Einen Kommentar entfernen: einfach die Zeile im Blatt „Kommentare“ löschen.
 */

const LIKES = "Likes";
const KOMMENTARE = "Kommentare";
const MAX_TEXT = 1000;
const MAX_NAME = 40;

function blatt(name, kopf) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(name);
  if (!s) {
    s = ss.insertSheet(name);
    s.appendRow(kopf);
    s.setFrozenRows(1);
  }
  return s;
}

function antwort(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// Text so speichern, dass die Tabelle ihn nie als Formel ausführt
function sicher(text) {
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function alles() {
  const likes = {};
  blatt(LIKES, ["Restaurant-ID", "Anzahl"]).getDataRange().getValues().slice(1)
    .forEach(([id, n]) => { if (id) likes[id] = Math.max(0, Number(n) || 0); });

  const kommentare = {};
  blatt(KOMMENTARE, ["Zeitpunkt", "Restaurant-ID", "Name", "Text"]).getDataRange().getValues().slice(1)
    .forEach(([zeit, id, name, text]) => {
      if (!id || !text) return;
      (kommentare[id] = kommentare[id] || []).push({
        zeit: zeit && typeof zeit.toISOString === "function" ? zeit.toISOString() : String(zeit),
        name: String(name || "Anonym"),
        text: String(text)
      });
    });

  return { likes, kommentare };
}

function doGet() {
  return antwort(alles());
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return antwort({ fehler: "Ungültige Anfrage" }); }

  const id = String(d.id || "");
  if (!/^[a-z0-9-]{1,100}$/.test(id)) return antwort({ fehler: "Ungültige Restaurant-ID" });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (d.action === "like") {
      const delta = d.delta === -1 ? -1 : 1;
      const s = blatt(LIKES, ["Restaurant-ID", "Anzahl"]);
      const werte = s.getDataRange().getValues();
      const zeile = werte.findIndex((z, i) => i > 0 && z[0] === id);
      if (zeile > 0) {
        s.getRange(zeile + 1, 2).setValue(Math.max(0, (Number(werte[zeile][1]) || 0) + delta));
      } else if (delta > 0) {
        s.appendRow([id, 1]);
      }
    } else if (d.action === "kommentar") {
      if (d.website) return antwort(alles()); // Spam-Falle: unsichtbares Feld wurde ausgefüllt
      const text = String(d.text || "").trim().slice(0, MAX_TEXT);
      if (!text) return antwort({ fehler: "Der Kommentar ist leer." });
      const name = String(d.name || "").trim().slice(0, MAX_NAME) || "Anonym";
      blatt(KOMMENTARE, ["Zeitpunkt", "Restaurant-ID", "Name", "Text"])
        .appendRow([new Date(), id, sicher(name), sicher(text)]);
    } else {
      return antwort({ fehler: "Unbekannte Aktion" });
    }
  } finally {
    lock.releaseLock();
  }
  return antwort(alles());
}
