// ============================================================
//  Code.gs  —  Google Apps Script backend
//  Serves the index.html file as a public web app
// ============================================================

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Scroll Notification Banner')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
