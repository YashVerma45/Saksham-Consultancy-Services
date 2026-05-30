import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { CallbackRequest } from "@/lib/models/CallbackRequest";
import { callbackSchema } from "@/lib/validations/callbackSchema";
import { sendAdminNotification } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = callbackSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: parsed.error.errors[0]?.message },
        { status: 400 }
      );
    }

    await connectDB();
    await CallbackRequest.create(parsed.data);

    await sendAdminNotification(
      "New Callback Request — Saksham Consultancy",
      `<h2>New callback request</h2>
       <p><strong>Name:</strong> ${parsed.data.name}</p>
       <p><strong>Phone:</strong> ${parsed.data.phone}</p>
       <p><strong>Query for:</strong> ${parsed.data.queryFor}</p>`
    );

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}
