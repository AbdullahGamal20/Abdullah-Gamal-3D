// Google Apps Script: saves each portfolio contact-form message as a new row in this spreadsheet.
// Setup steps are in docs/google-sheet-setup.md

const SECRET = "CHANGE-ME-TO-A-LONG-RANDOM-STRING"; // must match GOOGLE_SHEET_SECRET in .env.local

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== SECRET) return out({ ok: false, error: "forbidden" });

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Date", "Name", "Email", "Message"]);
      sheet.getRange(1, 1, 1, 4).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date(), data.name, data.email, data.message]);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
