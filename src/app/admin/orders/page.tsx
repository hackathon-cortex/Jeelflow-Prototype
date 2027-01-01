import { ensureSeeded, prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import {
  AdminOrdersClient,
  type AdminOrderRecord,
} from "@/components/AdminOrdersClient";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  await ensureSeeded();
  await requireRole("ADMIN", "/admin/orders");

  const orders = await prisma.order.findMany({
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

  const summary = {
    totalOrders: orders.length,
    totalSales: orders
      .filter((o) => o.paymentStatus !== "FAILED")
      .reduce((sum, o) => sum + o.totalAmount, 0),
    ordersToday: orders.filter((o) => new Date(o.createdAt) >= startOfToday).length,
  };

  const serializedOrders: AdminOrderRecord[] = orders.map((order) => ({
    id: order.id,
    orderNumber: order.orderNumber,
    customerId: order.customerId,
    status: order.status,
    paymentStatus: order.paymentStatus,
    paymentMethod: order.paymentMethod,
    paymentId: order.paymentId,
    subtotal: order.subtotal,
    gstAmount: order.gstAmount,
    shippingAmount: order.shippingAmount,
    totalAmount: order.totalAmount,
    shippingAddressJson: order.shippingAddressJson,
    createdAt: order.createdAt.toISOString(),
    user: order.user,
    items: order.items,
  }));

  return (
    <AdminOrdersClient
      initialOrders={serializedOrders}
      initialSummary={summary}
    />
  );
}
