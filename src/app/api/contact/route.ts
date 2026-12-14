import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const name = String(data.name ?? "").trim().slice(0, 120);
  const email = String(data.email ?? "").trim().slice(0, 200);
  const message = String(data.message ?? "").trim().slice(0, 5000);

  // Hidden "website" field: real people leave it empty, bots fill it in. Pretend success so they move on.
  if (data.website) return NextResponse.json({ ok: true });

  if (!name || !message || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Please fill in your name, a valid email and a message." }, { status: 400 });
  }

  const saved = await saveToSheet(name, email, message);
  if (saved === null) {
    console.error("Contact form: set GOOGLE_SHEET_WEBHOOK_URL (or CONTACT_FORM_URL) in .env.local and restart the dev server.");
    return NextResponse.json({ ok: false, error: "The contact form isn't set up yet." }, { status: 500 });
  }
  if (!saved) {
    return NextResponse.json({ ok: false, error: "Couldn't send your message. Please try again in a moment." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

/** Appends a row to the Google Sheet through the Apps Script web app. Returns null when it isn't configured. */
async function saveToSheet(name: string, email: string, message: string) {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL ?? process.env.CONTACT_FORM_URL;
  if (!url) return null;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // avoids a CORS-style preflight Apps Script can't answer
      body: JSON.stringify({ secret: process.env.GOOGLE_SHEET_SECRET ?? "", name, email, message }),
    });
    // The Apps Script saves the row, then replies in whatever format it likes. Treat the save as done unless
    // Google answered with an error status, a sign-in page, or the script itself reported a failure.
    const text = await res.text();
    let failed = !res.ok || /accounts\.google\.com|ServiceLogin/i.test(text);
    try {
      const j = JSON.parse(text) as { ok?: boolean; result?: string; status?: string; error?: string };
      if (j.ok === false || j.error || j.result === "error" || j.status === "error") failed = true;
    } catch {
      /* not JSON: fine */
    }
    if (failed) console.error("Google Sheet save failed:", res.status, text.slice(0, 300));
    return !failed;
  } catch (err) {
    console.error("Google Sheet save error:", err);
    return false;
  }
}
