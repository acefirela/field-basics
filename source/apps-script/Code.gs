/**
 * @OnlyCurrentDoc
 * Limits this script to the spreadsheet it lives in; it cannot touch any other file.
 */

/**
 * ACE Field Basics: test results.
 *
 * The training app (acefirela.github.io/field-basics) sends each finished final test here,
 * and this script adds one row to the "Results" tab of this spreadsheet.
 * There are two recorded tests: Preliminary (25 questions) and Final (40 questions).
 *
 * Deployed as a web app: Execute as "Me", Who has access "Anyone".
 * After changing this file: Deploy > Manage deployments > edit > Version "New version" > Deploy.
 * That keeps the same web address, so the app does not need to change.
 */
var SHEET = 'Results';
var HEAD = ['Date and time', 'Name', 'Test', 'Score', 'Out of', 'Percent', 'Result', 'Minutes', 'Language', 'Missed', 'Attempt ID'];
var PASS = 0.8; // 80% to pass

/** Run once from the editor to create the Results tab and approve access. */
function setup() {
  resultsSheet_();
}

function resultsSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET);
  if (!sh) sh = ss.insertSheet(SHEET, 0);
  if (sh.getLastRow() === 0) {
    ss.setSpreadsheetTimeZone('America/Los_Angeles');
    sh.appendRow(HEAD);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold');
    sh.getRange('A:A').setNumberFormat('mmm d, yyyy h:mm am/pm');
    sh.getRange('F:F').setNumberFormat('0%');
    sh.setColumnWidth(1, 170);
    sh.setColumnWidth(2, 200);
    sh.setColumnWidth(10, 420);
  } else if (sh.getRange(1, 3).getValue() !== 'Test') {
    // Sheet from before there were two tests: add the Test column; every earlier row was a final test.
    sh.insertColumnAfter(2);
    sh.getRange(1, 3).setValue('Test').setFontWeight('bold');
    if (sh.getLastRow() > 1) sh.getRange(2, 3, sh.getLastRow() - 1, 1).setValue('Final');
  }
  return sh;
}

// One line of plain text, never a formula.
function clean_(value, max) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').replace(/^[=+\-@\s]+/, '').trim().slice(0, max);
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return reply_({ ok: true, app: 'ACE Field Basics results' });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse(e.postData.contents);
    var name = clean_(d.name, 80);
    var total = Math.round(Number(d.total));
    var score = Math.round(Number(d.score));
    if (name.length < 2) return reply_({ ok: false, error: 'name missing' });
    if (!(total > 0 && total <= 200 && score >= 0 && score <= total)) return reply_({ ok: false, error: 'score not valid' });
    var id = clean_(d.id, 40);
    var sh = resultsSheet_();

    // The app sends a result again if it never heard back. Do not write it twice.
    var last = sh.getLastRow();
    if (id && last > 1) {
      var ids = sh.getRange(2, HEAD.length, last - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === id) return reply_({ ok: true, duplicate: true });
      }
    }

    var minutes = Math.round(Number(d.minutes));
    sh.appendRow([
      new Date(),
      name,
      d.test === 'prelim' ? 'Preliminary' : 'Final',
      score,
      total,
      score / total,
      score / total >= PASS ? 'PASS' : 'FAIL',
      minutes > 0 && minutes < 600 ? minutes : '',
      d.lang === 'es' ? 'Spanish' : 'English',
      clean_(d.missed, 3000),
      id
    ]);
    sh.getRange(sh.getLastRow(), 1).setNumberFormat('mmm d, yyyy h:mm am/pm');
    return reply_({ ok: true });
  } catch (err) {
    return reply_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}
