import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, contactNumber, message } = body ?? {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, "");
    const smtpPort = Number(process.env.SMTP_PORT?.trim()) || 587;
    const smtpSecure =
      smtpPort === 465 ? true : process.env.SMTP_SECURE?.trim() === "true";
    const emailTo = process.env.EMAIL_TO?.trim() || smtpUser;

    if (!smtpHost || !smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet (SMTP_* env vars missing). Please email rajpriyanshu07sep@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    const cleanSubject =
      typeof subject === "string" && subject.trim()
        ? subject.trim()
        : `Portfolio Inquiry from ${name.trim()}`;

    const cleanPhone =
      typeof contactNumber === "string" && contactNumber.trim()
        ? contactNumber.trim()
        : "";

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeSubject = escapeHtml(cleanSubject);
    const safePhone = cleanPhone ? escapeHtml(cleanPhone) : "";
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br>");

    await transporter.sendMail({
      from: smtpUser,
      to: emailTo,
      replyTo: email.trim(),
      subject: `[Portfolio] ${cleanSubject}`,
      text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n${cleanPhone ? `Phone: ${cleanPhone}\n` : ""}Subject: ${cleanSubject}\n\nMessage:\n${message.trim()}`,
      html: `
        <h3>New Portfolio Contact Message</h3>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        ${safePhone ? `<p><strong>Phone:</strong> ${safePhone}</p>` : ""}
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
    });

    return NextResponse.json(
      { message: "Email sent successfully." },
      { status: 200 }
    );
  } catch (error: unknown) {
    const err = error as {
      code?: string;
      responseCode?: number;
      command?: string;
      message?: string;
    };
    console.error("Error sending email:", {
      code: err?.code,
      responseCode: err?.responseCode,
      command: err?.command,
      message: err?.message,
    });

    let userMessage = "Failed to send email. Please try again later.";
    if (err?.code === "EAUTH" || err?.responseCode === 535 || err?.responseCode === 534) {
      userMessage =
        "SMTP authentication failed (check SMTP_USER and Gmail App Password without spaces).";
    } else if (err?.code === "ESOCKET" || err?.code === "ECONNECTION") {
      userMessage =
        "Could not connect to the SMTP server (check SMTP_HOST, SMTP_PORT=587, and SMTP_SECURE=false).";
    } else if (err?.code === "ETIMEDOUT") {
      userMessage = "SMTP connection timed out. Please try again.";
    }

    return NextResponse.json({ error: userMessage }, { status: 500 });
  }
}
