# Google Sheets & Email Alert Integration Setup

All website forms (`/plan-your-trip`, `/contact`, and `/booking`) submit JSON payloads to `POST /api/leads` (`src/app/api/leads/route.ts`).

The Google Apps Script below saves every submission to your Google Sheet **and** automatically sends email alerts via Google's built-in `MailApp.sendEmail` (no extra API key or SMTP setup required):
1. **Confirmation email to the customer** (`data.email`).
2. **Instant lead alert email to your Travel Desk** (`OWNER_EMAIL` or `ALERT_TO_EMAIL`).

## 1. Create the Google Sheet & Apps Script

1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet (e.g., **Shubhra Tours Enquiries**).
2. In the top menu, click **Extensions → Apps Script**.
3. Replace `Code.gs` with the following script (update `OWNER_EMAIL` or leave blank to use `Session.getEffectiveUser().getEmail()` / `data.notifyEmail`):

```javascript
var OWNER_EMAIL = ""; // Optional: put your travel desk email here

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
  var data = JSON.parse(raw);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp",
      "Form Type",
      "Reference ID",
      "Full Name",
      "Phone",
      "Email",
      "Departure City",
      "Destination",
      "Package",
      "Travel Style",
      "Travel Date",
      "Travellers",
      "Room Tier",
      "Estimated INR",
      "Message / Notes"
    ]);
  }

  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.formType || "",
    data.referenceId || "",
    data.fullName || "",
    data.phone || "",
    data.email || "",
    data.departureCity || "",
    data.destination || "",
    data.packageTitle || "",
    data.travelStyle || "",
    data.travelDate || "",
    data.travellers || "",
    data.roomTier || "",
    data.estimatedTotal || "",
    data.message || ""
  ]);

  if (!data.skipAppsScriptEmail) {
    var summary = [
      "Form Type: " + (data.formType || "enquiry"),
      data.referenceId ? ("Reference ID: " + data.referenceId) : "",
      "Name: " + (data.fullName || ""),
      "Phone: " + (data.phone || ""),
      "Email: " + (data.email || ""),
      data.departureCity ? ("Departure City: " + data.departureCity) : "",
      data.destination ? ("Destination: " + data.destination) : "",
      data.packageTitle ? ("Package: " + data.packageTitle) : "",
      data.travelStyle ? ("Travel Style: " + data.travelStyle) : "",
      data.travelDate ? ("Travel Date: " + data.travelDate) : "",
      data.travellers ? ("Travellers: " + data.travellers) : "",
      data.roomTier ? ("Hotel Category: " + data.roomTier) : "",
      data.distanceKm ? ("Road Distance: ~" + data.distanceKm + " km (" + (data.tripType || "route") + " @ ₹" + (data.ratePerKm || 11) + "/km)") : "",
      data.roadFareInr ? ("Road Fare Estimate (INR): " + data.roadFareInr) : "",
      data.estimatedTotal ? ("Estimated INR: " + data.estimatedTotal) : "",
      data.message ? ("Notes: " + data.message) : ""
    ].filter(Boolean).join("\n");

    // 1. Alert the customer's email
    if (data.email) {
      var customerSubject = data.referenceId
        ? "Shubhra Tours & Travels — Booking Request Received (" + data.referenceId + ")"
        : "Shubhra Tours & Travels — Enquiry Confirmation";
      MailApp.sendEmail({
        to: data.email,
        subject: customerSubject,
        body: "Dear " + (data.fullName || "Traveller") + ",\n\n" +
              "Thank you for contacting Shubhra Tours & Travels. We have received your details and our team will reach out shortly.\n\n" +
              summary + "\n\n" +
              "Your Journey... Our Responsibility..."
      });
    }

    // 2. Alert your Travel Desk email
    var deskEmail = OWNER_EMAIL || (data.notifyEmail && data.notifyEmail.indexOf(".example") === -1 ? data.notifyEmail : "") || Session.getEffectiveUser().getEmail();
    if (deskEmail) {
      MailApp.sendEmail({
        to: deskEmail,
        subject: "New Lead (" + (data.formType || "enquiry") + "): " + (data.fullName || "Traveller"),
        body: "A new form was submitted on the Shubhra Tours & Travels website:\n\n" + summary
      });
    }
  }

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Optional: select "testDoPost" in the editor dropdown and click Run to test
function testDoPost() {
  doPost({
    postData: {
      contents: JSON.stringify({
        formType: "plan",
        fullName: "Test Traveller",
        phone: "+91 98765 43210",
        email: Session.getEffectiveUser().getEmail(),
        destination: "Kashmir",
        travelDate: "2026-12-20",
        travellers: "2"
      })
    }
  });
}
```

## 2. Deploy as a Web App

1. Click **Deploy → New deployment**.
2. Select type **Web app**.
3. Set **Execute as**: `Me` and **Who has access**: `Anyone`.
4. Click **Deploy**, authorize both **Google Sheets** and **Send Email** permissions, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## 3. Add Environment Variables

Add to `.env.local` (and **Vercel → Project Settings → Environment Variables**):

```env
GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
ALERT_TO_EMAIL="your-travel-desk@example.com"
```

### Optional: Direct Email via Resend (Alternative to Apps Script Email)
If you prefer sending emails directly from Next.js via Resend instead of Apps Script, set `RESEND_API_KEY` and `ALERT_FROM_EMAIL` in `.env.local` / Vercel. When `RESEND_API_KEY` is present, Next.js sends both emails directly and sets `skipAppsScriptEmail: true` so no duplicate emails are sent.
