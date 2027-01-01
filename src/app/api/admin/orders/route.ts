import { NextResponse } from "next/server";
import { ensureSeeded, prisma } from "@/lib/db";
import { requireApiRole } from "@/lib/auth";

export async function GET(request: Request) {
  await ensureSeeded();
  const auth = await requireApiRole("ADMIN");
  if ("error" in auth) return auth.error;

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const statusFilter = searchParams.get("status") ?? "ALL";

  const allOrders = await prisma.order.findMany({
    include: {
      items: true,
      user: {
        select: { name: true, email: true, phone: true, customerId: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const totalOrders = allOrders.length;
  const totalSales = allOrders
    .filter((o) => o.paymentStatus !== "FAILED")
    .reduce((sum, o) => sum + o.totalAmount, 0);
  const ordersToday = allOrders.filter(
    (o) => new Date(o.createdAt) >= startOfToday
  ).length;

  const filtered = allOrders.filter((o) => {
    if (statusFilter !== "ALL" && o.status !== statusFilter) {
      return false;
    }
    if (!q) return true;
    return (
      o.orderNumber.toLowerCase().includes(q) ||
      o.customerId.toLowerCase().includes(q) ||
      o.user.name.toLowerCase().includes(q) ||
      o.user.email.toLowerCase().includes(q)
    );
  });

  return NextResponse.json({
    orders: filtered,
    summary: {
      totalOrders,
      totalSales,
      ordersToday,
    },
  });
}
