import { NextResponse } from "next/server";

export interface LeadPayload {
  formType: "plan" | "contact" | "booking";
  referenceId?: string;
  fullName: string;
  phone: string;
  email: string;
  departureCity?: string;
  destination?: string;
  packageTitle?: string;
  travelStyle?: string;
  travelDate?: string;
  travellers?: string;
  roomTier?: string;
  distanceKm?: number | string;
  tripType?: string;
  ratePerKm?: number | string;
  roadFareInr?: number | string;
  estimatedTotal?: number | string;
  message?: string;
}

function buildSummaryText(row: Record<string, string | number | boolean>): string {
  const lines = [
    `Form Type: ${row.formType}`,
    row.referenceId ? `Reference ID: ${row.referenceId}` : "",
    `Name: ${row.fullName}`,
    `Phone: ${row.phone}`,
    `Email: ${row.email}`,
    row.departureCity ? `Departure City: ${row.departureCity}` : "",
    row.destination ? `Destination: ${row.destination}` : "",
    row.packageTitle ? `Package: ${row.packageTitle}` : "",
    row.travelStyle ? `Travel Style: ${row.travelStyle}` : "",
    row.travelDate ? `Travel Date: ${row.travelDate}` : "",
    row.travellers ? `Travellers: ${row.travellers}` : "",
    row.roomTier ? `Hotel Category: ${row.roomTier}` : "",
    row.distanceKm ? `Road Distance: ~${row.distanceKm} km (${row.tripType || "route"} @ ₹${row.ratePerKm || 11}/km)` : "",
    row.roadFareInr ? `Road Fare Estimate (INR): ${row.roadFareInr}` : "",
    row.estimatedTotal ? `Estimated Total (INR): ${row.estimatedTotal}` : "",
    row.message ? `Notes: ${row.message}` : "",
    `Submitted At: ${row.timestamp}`,
  ].filter(Boolean);
  return lines.join("\n");
}

async function sendResendEmail(
  apiKey: string,
  from: string,
  to: string,
  subject: string,
  text: string
): Promise<boolean> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], subject, text }),
  });
  return res.ok;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<LeadPayload>;

    const fullName = (body.fullName || "").trim();
    const phone = (body.phone || "").trim();
    const email = (body.email || "").trim();

    if (fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Full name is required." },
        { status: 400 }
      );
    }
    if (phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { ok: false, error: "Valid 10-digit mobile number is required." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Valid email address is required." },
        { status: 400 }
      );
    }

    const notifyEmail = (
      process.env.ALERT_TO_EMAIL ||
      process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
      ""
    ).trim();
    const resendApiKey = (process.env.RESEND_API_KEY || "").trim();
    const fromEmail = (
      process.env.ALERT_FROM_EMAIL ||
      "Shubhra Tours & Travels <onboarding@resend.dev>"
    ).trim();

    const row = {
      timestamp: new Date().toISOString(),
      formType: body.formType || "plan",
      referenceId: body.referenceId || "",
      fullName,
      phone,
      email,
      departureCity: (body.departureCity || "").trim(),
      destination: (body.destination || "").trim(),
      packageTitle: (body.packageTitle || "").trim(),
      travelStyle: (body.travelStyle || "").trim(),
      travelDate: (body.travelDate || "").trim(),
      travellers: (body.travellers || "").toString().trim(),
      roomTier: (body.roomTier || "").trim(),
      distanceKm: body.distanceKm ?? "",
      tripType: (body.tripType || "").trim(),
      ratePerKm: body.ratePerKm ?? "",
      roadFareInr: body.roadFareInr ?? "",
      estimatedTotal: body.estimatedTotal ?? "",
      message: (body.message || "").trim(),
      notifyEmail,
      skipAppsScriptEmail: Boolean(resendApiKey),
    };

    let emailAlertSent = false;
    let emailProvider: "resend" | "apps-script" | "none" = "none";

    if (resendApiKey) {
      const summary = buildSummaryText(row);
      const customerSubject = row.referenceId
        ? `Shubhra Tours & Travels — Booking Request Received (${row.referenceId})`
        : "Shubhra Tours & Travels — We Received Your Travel Enquiry";
      const customerBody = [
        `Dear ${fullName},`,
        "",
        "Thank you for contacting Shubhra Tours & Travels.",
        "We have received your request and our travel planner will get back to you shortly.",
        "",
        summary,
        "",
        "Your Journey... Our Responsibility...",
      ].join("\n");

      const sentCustomer = await sendResendEmail(
        resendApiKey,
        fromEmail,
        email,
        customerSubject,
        customerBody
      );

      let sentAdmin = true;
      if (notifyEmail && !notifyEmail.endsWith(".example")) {
        sentAdmin = await sendResendEmail(
          resendApiKey,
          fromEmail,
          notifyEmail,
          `New ${row.formType} enquiry from ${fullName}`,
          summary
        );
      }
      emailAlertSent = sentCustomer && sentAdmin;
      emailProvider = "resend";
    }

    const webhookUrl = (process.env.GOOGLE_SHEETS_WEBHOOK_URL || "").trim();

    if (!webhookUrl) {
      return NextResponse.json({
        ok: true,
        syncedToSheets: false,
        emailAlertSent,
        emailProvider,
        notice:
          "GOOGLE_SHEETS_WEBHOOK_URL is not configured yet. Set it in .env.local or Vercel Environment Variables to append rows to Google Sheets (and send built-in Apps Script email alerts).",
      });
    }

    const sheetRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
      redirect: "follow",
    });

    if (!sheetRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: `Google Sheets webhook returned status ${sheetRes.status}.`,
        },
        { status: 502 }
      );
    }

    if (!resendApiKey) {
      emailAlertSent = true;
      emailProvider = "apps-script";
    }

    return NextResponse.json({
      ok: true,
      syncedToSheets: true,
      emailAlertSent,
      emailProvider,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process form submission." },
      { status: 400 }
    );
  }
}
