import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITS = { name: 200, email: 320, message: 5000 };

export async function POST(req: NextRequest) {
  const apiKey = process.env.BREVO_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL;
  if (!apiKey || !contactEmail) {
    console.error("contact: missing BREVO_API_KEY or CONTACT_EMAIL env var");
    return NextResponse.json(
      { error: "Server misconfiguration.", code: "missing_env" },
      { status: 500 }
    );
  }

  let body: { name?: unknown; email?: unknown; message?: unknown; company?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, message, company } = body;

  // Honeypot: real visitors never see or fill this field.
  if (typeof company === "string" && company.trim()) {
    return NextResponse.json({ ok: true });
  }

  if (
    typeof name !== "string" || !name.trim() ||
    typeof email !== "string" || !email.trim() ||
    typeof message !== "string" || !message.trim()
  ) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    message.length > LIMITS.message
  ) {
    return NextResponse.json({ error: "Message is too long." }, { status: 400 });
  }

  if (!EMAIL_RE.test(email.trim())) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  let res: Response;
  try {
    res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        sender: {
          name: "Marc López",
          email: process.env.CONTACT_SENDER_EMAIL || "contact@marclopez.xyz",
        },
        to: [{ email: contactEmail }],
        replyTo: { email: email.trim(), name: name.trim() },
        subject: `New contact from ${name.trim()}`,
        textContent: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
      }),
    });
  } catch (err) {
    console.error("contact: Brevo request failed", err);
    return NextResponse.json(
      { error: "Failed to send message.", code: "brevo_unreachable" },
      { status: 500 }
    );
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error(`contact: Brevo error ${res.status}: ${detail}`);
    return NextResponse.json(
      { error: "Failed to send message.", code: `brevo_${res.status}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
