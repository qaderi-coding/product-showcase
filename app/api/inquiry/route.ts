import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, company, email, quantity, message, productName, productSlug } = body;

    if (!name || !company || !email || !quantity) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const toEmail = process.env.INQUIRY_TO_EMAIL ?? "info@samoontech.af";
    const fromEmail = process.env.INQUIRY_FROM_EMAIL ?? "noreply@samoontech.af";

    await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      reply_to: email,
      subject: `New Inquiry: ${productName} — ${company}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1B4F72; border-bottom: 2px solid #F39C12; padding-bottom: 8px;">
            New Product Inquiry — Samoon Technology
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
            <tr><td style="padding: 8px; background: #f8f9fa; font-weight: 600; width: 140px;">Product</td><td style="padding: 8px;">${productName}</td></tr>
            <tr><td style="padding: 8px; font-weight: 600;">Name</td><td style="padding: 8px;">${name}</td></tr>
            <tr><td style="padding: 8px; background: #f8f9fa; font-weight: 600;">Company</td><td style="padding: 8px; background: #f8f9fa;">${company}</td></tr>
            <tr><td style="padding: 8px; font-weight: 600;">Email</td><td style="padding: 8px;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding: 8px; background: #f8f9fa; font-weight: 600;">Quantity</td><td style="padding: 8px; background: #f8f9fa;">${quantity} units</td></tr>
            ${message ? `<tr><td style="padding: 8px; font-weight: 600;">Notes</td><td style="padding: 8px;">${message}</td></tr>` : ""}
          </table>
          <p style="margin-top: 24px; color: #666; font-size: 12px;">
            Product page: /products/${productSlug}
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Inquiry email error:", error);
    return NextResponse.json({ error: "Failed to send inquiry" }, { status: 500 });
  }
}
