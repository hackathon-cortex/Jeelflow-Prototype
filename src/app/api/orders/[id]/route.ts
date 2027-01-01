import { NextResponse } from "next/server";
import { ensureSeeded, prisma } from "@/lib/db";
import { requireApiRole } from "@/lib/auth";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  await ensureSeeded();
  const auth = await requireApiRole();
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: true,
      user: {
        select: { name: true, email: true, phone: true, customerId: true },
      },
    },
  });

  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  if (auth.user.role !== "ADMIN" && order.userId !== auth.user.id) {
    return NextResponse.json(
      { error: "Forbidden: You can only view your own orders." },
      { status: 403 }
    );
  }

  return NextResponse.json({ order });
}
