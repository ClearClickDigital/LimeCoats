import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Body = {
  name?: string;
  email?: string;
  phone?: string;
  interest?: string;
  details?: string;
};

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
  const interest = (body.interest ?? "").trim();
  const details = (body.details ?? "").trim();

  if (!name || !email || !details) {
    return NextResponse.json(
      { ok: false, error: "Please fill in name, email and project details." },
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
      { ok: false, error: `Email is not configured. Please email us at connect@limecoats.com.` },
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
        subject: `Enquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "—"}\nInterested in: ${interest || "—"}\n\n${details}`,
      }),
    });
    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: "Could not send the enquiry. Please try again." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not send the enquiry. Please try again." },
      { status: 502 },
    );
  }
}
