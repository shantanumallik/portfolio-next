import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message, recaptchaToken } = body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
    }

    // Verify reCAPTCHA
    const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
    if (recaptchaSecret) {
      const verifyRes = await fetch("https://www.google.com/recaptcha/api/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `secret=${recaptchaSecret}&response=${recaptchaToken ?? ""}`,
      });
      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        return NextResponse.json({ error: "reCAPTCHA verification failed. Please try again." }, { status: 400 });
      }
    }

    await prisma.contactMessage.create({
      data: { name: name.trim(), email: email.trim(), subject: subject?.trim() ?? "", message: message.trim() },
    });

    // Fire-and-forget Resend email
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      setImmediate(async () => {
        try {
          const resend = new Resend(resendKey);
          await resend.emails.send({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: ["me@shantanumallik.com"],
            subject: `Portfolio contact: ${subject || name}`,
            text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "(none)"}\n\n${message}`,
          });
        } catch {
          // Swallow — don't fail the request if email fails
        }
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
