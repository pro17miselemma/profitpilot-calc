Google Sheets Webhook for ProfitPilot

Overview
- This Apps Script endpoint accepts POST requests and appends rows to the provided Google Sheet.

Apps Script code

```javascript
// Replace the SHEET_ID with your spreadsheet ID if different
function doPost(e) {
  try {
    const SHEET_ID = '199sKn2OIEBYMSDSS_DvWee9wov6SC29JpYC6pPyivns';
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheets()[0]; // or use getSheetByName('Sheet1')

    const payload = JSON.parse(e.postData.contents || '{}');
    const email = payload.email || '';
    const tab = payload.tab || '';
    const timestamp = payload.timestamp || new Date().toISOString();

    // Append a row: [timestamp, email, tab]
    sheet.appendRow([timestamp, email, tab]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

Deployment steps
1. Open your Google Sheet and copy the spreadsheet ID from the URL (already provided above).
2. In the Google Sheets menu: Extensions → Apps Script.
3. In the Apps Script editor, replace the default code with the script above.
4. Save the project (give it a name like "ProfitPilot Webhook").
5. Deploy → New deployment → Select "Web app" as the type.
   - Execute as: `Me`
   - Who has access: `Anyone`
6. Click Deploy and grant permissions. Copy the Web app URL.

Usage in the app
- Set an environment variable in your Vite app: `VITE_GOOGLE_SHEETS_WEBHOOK` with the Web app URL.
  Example `.env` entry:

```
VITE_GOOGLE_SHEETS_WEBHOOK="https://script.google.com/macros/s/XXX/exec"
```

- The code in `src/components/PremiumModal.jsx` will POST JSON: `{ email, tab, timestamp }` to that URL when a user requests a PDF.

Notes and security
- Deploying with "Anyone" allows anonymous POSTs. To avoid abuse, add a simple secret parameter:
  - In the Apps Script, check for a matching `payload.secret` or a URL query param and reject mismatches.
  - In the app, include the secret in the POST body.
- Apps Script has quotas; for very high volume consider a proper backend or Google Cloud function.

Troubleshooting
- If you get CORS errors, ensure you've deployed the web app correctly and are using the correct URL.
- Test the endpoint with `curl` or Postman before wiring it into the app:

```
curl -X POST -H "Content-Type: application/json" -d '{"email":"test@example.com","tab":"basic","timestamp":"2026-06-01T12:00:00Z"}' "https://script.google.com/macros/s/XXX/exec"
```
