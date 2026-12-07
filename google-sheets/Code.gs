// Avanta contact form -> Google Sheet (and email alert)
// Paste this whole file into Extensions > Apps Script, from inside your Google Sheet.

var SHEET_NAME = 'Leads';              // tab name, created automatically
var NOTIFY_EMAIL = '';                 // optional: your email for an alert on each lead, e.g. 'sales@yourdomain.com'
var HEADERS = ['Timestamp', 'Name', 'Company', 'Email', 'Phone', 'Products needed', 'Page'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var p = (e && e.parameter) || {};
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    // stop spreadsheet formulas being injected through form input
    var safe = function (v) { v = String(v || '').trim().slice(0, 2000); return /^[=+\-@]/.test(v) ? "'" + v : v; };
    var row = [new Date(), safe(p.name), safe(p.company), safe(p.email), safe(p.phone), safe(p.message), safe(p.page)];
    sh.appendRow(row);
    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, 'New Avanta enquiry from ' + row[1],
        'Name: ' + row[1] + '\nCompany: ' + row[2] + '\nEmail: ' + row[3] + '\nPhone: ' + row[4] + '\n\nProducts needed:\n' + row[5]);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return ContentService.createTextOutput('Avanta lead form endpoint is running.'); }
