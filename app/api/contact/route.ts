import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ContactSubmission } from "@/lib/models/ContactSubmission";
import { contactSchema } from "@/lib/validations/contactSchema";
import { sendAdminNotification } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: parsed.error.errors[0]?.message },
        { status: 400 }
      );
    }

    await connectDB();
    await ContactSubmission.create(parsed.data);

    await sendAdminNotification(
      "New Contact Form Submission — Saksham Consultancy",
      `<h2>New contact submission</h2>
       <p><strong>Name:</strong> ${parsed.data.name}</p>
       <p><strong>Email:</strong> ${parsed.data.email}</p>
       <p><strong>Phone:</strong> ${parsed.data.phone}</p>
       <p><strong>Service:</strong> ${parsed.data.serviceNeeded}</p>
       <p><strong>Message:</strong> ${parsed.data.message}</p>`
    );

    return NextResponse.json({
      success: true,
      message: "Submitted successfully",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}
