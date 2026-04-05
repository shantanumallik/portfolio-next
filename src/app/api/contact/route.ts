import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
    }

    await prisma.contactMessage.create({
      data: { name: name.trim(), email: email.trim(), subject: subject?.trim() ?? "", message: message.trim() },
    });

    // Fire-and-forget email
    setImmediate(async () => {
      try {
        const mailUser = process.env.MAIL_USER;
        const mailPass = process.env.MAIL_PASSWORD;
        if (!mailUser || !mailPass) return;

        const transporter = nodemailer.createTransport({
          host: "smtp.gmail.com",
          port: 587,
          secure: false,
          auth: { user: mailUser, pass: mailPass },
          connectionTimeout: 10000,
        });

        await transporter.sendMail({
          from: mailUser,
          to: "me@shantanumallik.com",
          subject: `Portfolio contact: ${subject || name}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "(none)"}\n\n${message}`,
        });
      } catch {
        // Swallow — don't fail the request if email fails
      }
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
