import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const CONTACT_EMAIL = "contact@ambitiousbees.co.uk";

const subjectLabels: Record<string, string> = {
  "family-day": "SEN Family Day",
  "sports-club": "After-School Sports Club",
  birthday: "SEN Birthday Party",
  "other-event": "Other SEN Event",
  partnership: "Partnership Enquiry",
  general: "General Enquiry",
};

export async function POST(request: Request) {
  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

  if (!gmailUser || !gmailAppPassword) {
    return NextResponse.json(
      { error: "Email service is not configured yet." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const subjectLabel = subjectLabels[subject] ?? "General Enquiry";

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `"Ambitious Bees Website" <${gmailUser}>`,
      to: CONTACT_EMAIL,
      replyTo: email,
      subject: `New enquiry: ${subjectLabel}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Enquiry type: ${subjectLabel}`,
        "",
        message,
      ].join("\n"),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { error: "Failed to send your message. Please try again." },
      { status: 500 }
    );
  }
}
