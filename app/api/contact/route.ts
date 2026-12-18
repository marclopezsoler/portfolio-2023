import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITS = { name: 200, email: 320, message: 5000 };

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildHtmlEmail(name: string, email: string, message: string): string {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r\n|\r|\n/g, "<br>");

  const mono =
    "font-family:'Courier New',Courier,monospace;";
  const sans =
    "font-family:Helvetica,Arial,sans-serif;";

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"></head>
<body style="margin:0;padding:0;background-color:#ffffff;color:#000000;color-scheme:light;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#ffffff;">
  <tr>
    <td align="center" style="padding:32px 16px;background-color:#ffffff;">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px;background-color:#ffffff;border:1px solid #cccccc;">
        <tr>
          <td style="${mono}font-size:12px;color:#999999;padding:10px 0 0 12px;background-color:#ffffff;">+</td>
          <td style="${mono}font-size:12px;color:#777777;padding:10px 12px 0 12px;text-align:right;background-color:#ffffff;">marc@barcelona:~/contact</td>
          <td style="${mono}font-size:12px;color:#999999;padding:10px 12px 0 0;text-align:right;background-color:#ffffff;">+</td>
        </tr>
        <tr>
          <td colspan="3" style="padding:28px 36px 0 36px;background-color:#ffffff;">
            <div style="${mono}font-size:13px;color:#777777;letter-spacing:1px;">// new contact</div>
            <div style="${sans}font-size:34px;line-height:1.1;font-weight:bold;color:#000000;letter-spacing:-1px;margin-top:10px;">${safeName} <span style="color:#000000;">&#9608;</span></div>
          </td>
        </tr>
        <tr>
          <td colspan="3" style="padding:24px 36px 0 36px;background-color:#ffffff;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #cccccc;">
              <tr>
                <td width="90" style="${mono}font-size:12px;color:#777777;padding:10px 0;border-bottom:1px solid #e5e5e5;background-color:#ffffff;">name</td>
                <td style="${mono}font-size:13px;color:#000000;padding:10px 0;border-bottom:1px solid #e5e5e5;background-color:#ffffff;">${safeName}</td>
              </tr>
              <tr>
                <td width="90" style="${mono}font-size:12px;color:#777777;padding:10px 0;border-bottom:1px solid #e5e5e5;background-color:#ffffff;">email</td>
                <td style="${mono}font-size:13px;padding:10px 0;border-bottom:1px solid #e5e5e5;background-color:#ffffff;"><a href="mailto:${safeEmail}" style="color:#000000;text-decoration:underline;">${safeEmail}</a></td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td colspan="3" style="padding:24px 36px 0 36px;background-color:#ffffff;">
            <div style="${mono}font-size:12px;color:#777777;letter-spacing:1px;">// message</div>
            <div style="${sans}font-size:16px;line-height:1.6;color:#111111;margin-top:12px;padding-left:16px;border-left:1px solid #cccccc;">${safeMessage}</div>
          </td>
        </tr>
        <tr>
          <td colspan="3" style="padding:32px 36px 8px 36px;background-color:#ffffff;">
            <div style="border-top:1px solid #cccccc;padding-top:16px;${mono}font-size:12px;color:#777777;">reply to this email to answer ${safeName}</div>
          </td>
        </tr>
        <tr>
          <td style="${mono}font-size:12px;color:#999999;padding:0 0 10px 12px;background-color:#ffffff;">+</td>
          <td style="${mono}font-size:12px;color:#777777;padding:0 12px 10px 12px;text-align:right;background-color:#ffffff;"><a href="https://marclopez.xyz" style="color:#777777;text-decoration:none;">marclopez.xyz</a></td>
          <td style="${mono}font-size:12px;color:#999999;padding:0 12px 10px 0;text-align:right;background-color:#ffffff;">+</td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

function buildTextEmail(name: string, email: string, message: string): string {
  return [
    "// new contact",
    "----------------------------------------",
    `name:  ${name}`,
    `email: ${email}`,
    "----------------------------------------",
    "",
    message,
    "",
    "----------------------------------------",
    `reply to this email to answer ${name}`,
    "marclopez.xyz",
  ].join("\n");
}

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

  const cleanName = name.trim().replace(/[\r\n]+/g, " ").replace(/\s+/g, " ");
  const cleanEmail = email.trim();
  const cleanMessage = message.trim();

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
        replyTo: { email: cleanEmail, name: cleanName },
        subject: `New contact from ${cleanName}`,
        htmlContent: buildHtmlEmail(cleanName, cleanEmail, cleanMessage),
        textContent: buildTextEmail(cleanName, cleanEmail, cleanMessage),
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
