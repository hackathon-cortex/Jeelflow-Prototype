import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ensureSeeded, prisma } from "@/lib/db";
import { loginSchema } from "@/lib/auth-validation";
import { createSession, type UserRole } from "@/server/auth/session";
import {
  checkLoginRateLimit,
  extractClientIp,
} from "@/server/auth/rate-limit";

const IS_DEV = process.env.NODE_ENV !== "production";

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch (err) {
    if (IS_DEV) {
      console.error("[POST /api/auth/login] Invalid JSON body:", err);
    }
    return NextResponse.json(
      {
        error: IS_DEV
          ? "Request body must be valid JSON."
          : "Invalid login input.",
      },
      { status: 400 }
    );
  }

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message ?? "Invalid login input.";
    return NextResponse.json(
      { error: IS_DEV ? firstIssue : "Invalid login input." },
      { status: 400 }
    );
  }

  try {
    await ensureSeeded();

    const email = parsed.data.email.toLowerCase();
    const { password, portal } = parsed.data;
    const expectedRole: UserRole = portal === "admin" ? "ADMIN" : "CUSTOMER";

    // In-memory rate limit: max 5 attempts/min per IP + email
    const ip = extractClientIp(request);
    const rate = checkLoginRateLimit(ip, email);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many sign-in attempts. Please wait a minute before trying again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const validPassword = await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (user.role !== expectedRole) {
      const actualPortal =
        user.role === "ADMIN" ? "R. K. Irrigation Admin" : "Customer";
      return NextResponse.json(
        {
          error: `This account cannot sign in through the ${portal} portal. Please use the ${actualPortal} portal.`,
        },
        { status: 403 }
      );
    }

    await createSession({
      id: user.id,
      role: user.role as UserRole,
      customerId: user.customerId,
    });

    return NextResponse.json({
      ok: true,
      user: {
        userId: user.id,
        id: user.id,
        customerId: user.customerId,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role as UserRole,
        createdAt: user.createdAt.toISOString(),
      },
    });
  } catch (err) {
    console.error("[POST /api/auth/login] Server error:", err);
    return NextResponse.json(
      {
        error: IS_DEV
          ? "Something went wrong, check server logs"
          : "Unable to process sign-in request.",
      },
      { status: 500 }
    );
  }
}
