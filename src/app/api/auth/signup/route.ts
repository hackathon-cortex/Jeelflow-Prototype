import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ensureSeeded, prisma } from "@/lib/db";
import { signupSchema } from "@/lib/auth-validation";
import { createSession } from "@/server/auth/session";

async function generateNextCustomerId(): Promise<string> {
  const existing = await prisma.user.findMany({
    where: { customerId: { startsWith: "JF-C-" } },
    select: { customerId: true },
  });

  let maxNum = 0;
  for (const row of existing) {
    const num = parseInt(row.customerId.replace("JF-C-", ""), 10);
    if (Number.isFinite(num) && num > maxNum) {
      maxNum = num;
    }
  }
  return `JF-C-${String(maxNum + 1).padStart(5, "0")}`;
}

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const raw = await request.json();
    const parsed = signupSchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "Please check your details.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists. Please sign in." },
        { status: 409 }
      );
    }

    const customerId = await generateNextCustomerId();
    const passwordHash = await bcrypt.hash(parsed.data.password, 10);

    // Public signup creates CUSTOMER accounts only; ADMIN accounts are seed-only.
    const user = await prisma.user.create({
      data: {
        customerId,
        name: parsed.data.name,
        email,
        phone: parsed.data.phone,
        passwordHash,
        role: "CUSTOMER",
      },
    });

    await createSession({
      id: user.id,
      role: "CUSTOMER",
      customerId: user.customerId,
    });

    return NextResponse.json(
      {
        ok: true,
        user: {
          userId: user.id,
          id: user.id,
          customerId: user.customerId,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: "CUSTOMER" as const,
          createdAt: user.createdAt.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/auth/signup] Server error:", err);
    return NextResponse.json(
      {
        error:
          process.env.NODE_ENV !== "production"
            ? "Something went wrong, check server logs"
            : "Unable to create account right now.",
      },
      { status: 500 }
    );
  }
}
