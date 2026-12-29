import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Body = { name?: string; email?: string; phone?: string; consent?: boolean };

const CONSENT =
  "I agree to be contacted about this sample request.";

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const consent = body.consent ?? "";

  if (!name || !email || !phone || body.consent !== true) {
    return NextResponse.json(
      { ok: false, error: "Please fill in name, email, phone and consent." },
      { status: 400 },
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email." }, { status: 400 });
  }

  const apiKey = process.env["RESEND_API_KEY"];
  const to = process.env["CONTACT_EMAIL"] ?? process.env["EMAIL_TO"];
  if (!apiKey || !to) {
    return NextResponse.json(
      { ok: false, error: "Email is not configured. Set RESEND_API_KEY and CONTACT_EMAIL." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env["EMAIL_FROM"] ?? "Limecoats <onboarding@resend.dev>",
        to: [to],
        subject: `Sample request — ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${CONSENT}`,
      }),
    });
    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: "Could not send the request. Please try again." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not send the request. Please try again." },
      { status: 502 },
    );
  }
}