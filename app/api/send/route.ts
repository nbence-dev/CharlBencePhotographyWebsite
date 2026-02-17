import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  const { name, email, message } = await request.json();
  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const data = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "nicholasbence1@gmail.com",
      subject: `CB Photography Form Submission from ${name}`,
      html: `<h1>New message from ${name}</h1><p><strong>From:</strong> ${email}</p><p><strong>Message:</strong></p><p>${message}</p>`,
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ err }, { status: 500 });
  }
}
