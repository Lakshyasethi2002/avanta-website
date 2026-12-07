# Send contact form leads to Google Sheets

1. Go to sheets.google.com and create a new blank sheet. Name it "Avanta Leads".
2. In the sheet open Extensions > Apps Script.
3. Delete any code in the editor, paste in the whole of `Code.gs` from this folder, and click Save.
   Optional: put your email in NOTIFY_EMAIL (top of the file) to get an email for every new lead.
4. Click Deploy > New deployment. Click the gear icon, choose Web app.
   - Execute as: Me
   - Who has access: Anyone
   Click Deploy and approve the permissions when Google asks (Advanced > Go to project > Allow).
5. Copy the Web app URL (it ends in /exec).
6. Open `js/main.js` and paste it between the quotes of `SHEETS_ENDPOINT`. Commit the change on GitHub.
7. Open your live site, submit a test enquiry on the Contact page, and check the "Leads" tab in the sheet.

If you edit Code.gs later: Deploy > Manage deployments > pencil icon > Version: New version > Deploy.
The URL stays the same.
