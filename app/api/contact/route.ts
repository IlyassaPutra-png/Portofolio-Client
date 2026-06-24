import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const { name, email, message } = body ?? {};

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    const to = "hendrikprasetya770@gmail.com";

    if (!apiKey) {
      return NextResponse.json({ error: "Missing RESEND_API_KEY" }, { status: 500 });
    }
    if (!from) {
      return NextResponse.json({ error: "Missing RESEND_FROM_EMAIL" }, { status: 500 });
    }

    const resend = new Resend(apiKey);

    const subject = `New Contact Inquiry from ${name}`;
    const text = `You received a new message:\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.5;">
        <h2 style="margin:0 0 12px;">New Contact Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <pre style="background:#f5f5f5;padding:12px;border-radius:8px;white-space:pre-wrap;">${message}</pre>
      </div>
    `;

    const result = await resend.emails.send({
      from,
      to,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true, id: (result as any)?.id ?? null }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message ?? "Failed to send email" },
      { status: 500 }
    );
  }
}

