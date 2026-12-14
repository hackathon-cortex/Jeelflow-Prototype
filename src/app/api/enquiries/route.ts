import { NextResponse } from "next/server";
import { ensureSeeded, prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const body = (await request.json()) as {
      type?: string;
      name?: string;
      company?: string;
      email?: string;
      phone?: string;
      city?: string;
      message?: string;
    };

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const message = (body.message ?? "").trim();
    const type = body.type || "GENERAL";

    if (name.length < 2 || !email.includes("@") || phone.length < 8 || message.length < 6) {
      return NextResponse.json(
        { error: "Please fill in valid name, email, phone, and enquiry message." },
        { status: 400 }
      );
    }

    const enquiry = await prisma.enquiry.create({
      data: {
        type,
        name,
        company: body.company?.trim() || null,
        email,
        phone,
        city: body.city?.trim() || null,
        message,
        status: "NEW",
      },
    });

    return NextResponse.json({ ok: true, enquiry }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit enquiry." },
      { status: 400 }
    );
  }
}
