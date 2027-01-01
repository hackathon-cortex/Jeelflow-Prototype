import { NextResponse } from "next/server";
import { ensureSeeded, prisma } from "@/lib/db";
import { requireApiRole } from "@/lib/auth";

export async function GET() {
  await ensureSeeded();
  const auth = await requireApiRole();
  if ("error" in auth) return auth.error;

  const where =
    auth.user.role === "ADMIN" ? {} : { userId: auth.user.id };

  const orders = await prisma.order.findMany({
    where,
    include: {
      items: true,
      user: {
        select: { name: true, email: true, phone: true, customerId: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ orders });
}
