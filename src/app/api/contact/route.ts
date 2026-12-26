import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const limits = { name: 100, email: 200, company: 150, message: 5000 } as const;
type Field = keyof typeof limits;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: NextRequest) {
  let body: Record<string, unknown> | null;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Hidden field that people never see. Bots fill it in.
  if (body?.website) return NextResponse.json({ message: "Email sent successfully" });

  const fields = {} as Record<Field, string>;
  for (const key of Object.keys(limits) as Field[]) {
    const value = body?.[key];
    if (typeof value !== "string" || !value.trim() || value.length > limits[key]) {
      return NextResponse.json({ error: `Check the ${key} field` }, { status: 400 });
    }
    fields[key] = value.trim();
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return NextResponse.json({ error: "Check the email field" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: "ReucStack Contact Form <onboarding@resend.dev>",
      to: ["info@reucstack.com"],
      replyTo: fields.email,
      subject: `Interview enquiry from ${fields.name.replace(/[\r\n]+/g, " ")}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; color: #0d2342;">
          <h2>New enquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(fields.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(fields.email)}</p>
          <p><strong>Company:</strong> ${escapeHtml(fields.company)}</p>
          <p style="line-height: 1.6;">${escapeHtml(fields.message).replace(/\n/g, "<br>")}</p>
        </div>`,
    });
    if (error) throw error;
    return NextResponse.json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
