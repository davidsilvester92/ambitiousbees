import { Resend } from "resend";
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
  if (!process.env.RESEND_API_KEY) {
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

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from:
        process.env.RESEND_FROM_EMAIL ??
        "Ambitious Bees <onboarding@resend.dev>",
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

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send your message. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
