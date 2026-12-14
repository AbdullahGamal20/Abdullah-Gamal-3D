# Save contact-form messages to a Google Sheet

1. Create a new Google Sheet (sheets.new). Name it e.g. "Portfolio messages".
2. In the sheet open **Extensions → Apps Script**. Delete the sample code and paste in everything from `docs/google-sheet-script.gs`.
3. Change `SECRET` to a long random string (keep it private).
4. Click **Deploy → New deployment → type: Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click Deploy, authorize when asked, then copy the **Web app URL**.
5. In the project root create `.env.local` with:

   ```
   GOOGLE_SHEET_WEBHOOK_URL=<the Web app URL from step 4>
   GOOGLE_SHEET_SECRET=<the same string you put in SECRET>
   ```

6. Restart `npm run dev`. If you deploy the site (Vercel, etc.), add the same two variables in the host's environment settings.

Every message sent from the contact form is now added as a row: Date, Name, Email, Message.
After editing the script later, use **Deploy → Manage deployments → Edit → New version** so the change goes live.
