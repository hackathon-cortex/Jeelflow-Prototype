import { NextResponse } from "next/server";
import { DEMO_USER_COOKIE } from "@/lib/auth";
import { ensureSeeded, prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const body = (await request.json()) as {
      customerCode?: string;
      logout?: boolean;
    };

    if (body.logout) {
      const res = NextResponse.json({ ok: true, user: null });
      res.cookies.set(DEMO_USER_COOKIE, "guest", {
        path: "/",
        httpOnly: false,
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 30,
      });
      return res;
    }

    const code = body.customerCode?.trim();
    if (!code) {
      return NextResponse.json(
        { error: "customerCode is required" },
        { status: 400 }
      );
    }

    const customer = await prisma.customer.findUnique({
      where: { customerCode: code },
    });

    if (!customer) {
      return NextResponse.json(
        { error: `Demo account "${code}" not found.` },
        { status: 404 }
      );
    }

    const res = NextResponse.json({
      ok: true,
      user: {
        id: customer.id,
        customerCode: customer.customerCode,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        role: customer.role,
        tier: customer.tier,
        tierDiscountPct: customer.tierDiscountPct,
        companyName: customer.companyName,
        gstin: customer.gstin,
        city: customer.city,
        state: customer.state,
        address: customer.address,
        pinCode: customer.pinCode,
        storyNote: customer.storyNote,
        isHeroDemo: customer.isHeroDemo,
      },
    });

    res.cookies.set(DEMO_USER_COOKIE, customer.customerCode, {
      path: "/",
      httpOnly: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30,
    });

    return res;
  } catch {
    return NextResponse.json(
      { error: "Failed to switch demo account." },
      { status: 400 }
    );
  }
}
