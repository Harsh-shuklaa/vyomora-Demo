/**
 * Google Apps Script Web App for Vyomora Lead Qualification Microsite.
 *
 * Setup:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this code and Save.
 * 3. Click Deploy -> New deployment -> Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL and paste it into `googleSheetWebhookUrl` in `src/data/projectData.js`.
 */
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    // Create header row automatically if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Submitted At',
        'Reference ID',
        'Full Name',
        'Mobile',
        'City',
        'Configuration',
        'Budget Range',
        'Buying Timeline',
        'Purpose',
        'Site Visit',
        'Trigger Source',
      ]);
      sheet.getRange(1, 1, 1, 11).setFontWeight('bold');
    }

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.referenceId || '',
      data.fullName || '',
      data.mobile || '',
      data.city || 'Delhi NCR',
      data.configuration || '',
      data.budgetRange || '',
      data.timeline || '',
      data.purpose || '',
      data.siteVisit || 'N/A',
      data.triggerSource || '',
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: 'success' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
