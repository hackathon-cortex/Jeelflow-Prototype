import Link from "next/link";
import { ArrowLeft, ArrowRight, Package, ShoppingBag } from "lucide-react";
import { ensureSeeded, prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { formatINR } from "@/lib/pricing";

export const dynamic = "force-dynamic";

function orderStatusClass(status: string): string {
  switch (status) {
    case "Delivered":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Dispatched":
      return "bg-sky-50 text-[#0980ae] border-sky-200";
    case "Confirmed":
      return "bg-amber-50 text-amber-700 border-amber-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

function paymentStatusClass(status: string): string {
  switch (status) {
    case "PAID":
      return "bg-emerald-50 text-emerald-700";
    case "FAILED":
      return "bg-rose-50 text-rose-700";
    default:
      return "bg-amber-50 text-amber-700";
  }
}

export default async function AccountOrdersPage() {
  await ensureSeeded();
  const user = await requireAuth("/account/orders");

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="bg-slate-50/70 py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/account"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0980ae]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to My Account
            </Link>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              My Orders
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Showing orders for{" "}
              <span className="font-semibold text-slate-900">{user.name}</span> (
              <span className="font-mono text-[#0980ae]">{user.customerId}</span>)
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0da0d8] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0980ae]"
          >
            <ShoppingBag className="h-4 w-4" />
            New Order
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-[0_6px_24px_rgba(15,23,42,0.04)]">
            <Package className="mx-auto h-10 w-10 text-slate-400" />
            <h2 className="mt-4 text-lg font-bold text-slate-900">
              No orders found
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Add items to your cart and complete checkout to track orders here.
            </p>
            <Link
              href="/products"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0da0d8] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0980ae]"
            >
              Browse Catalogue
            </Link>
          </div>
        ) : (
          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.04)]">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-3.5">Order No.</th>
                    <th className="px-6 py-3.5">Date</th>
                    <th className="px-6 py-3.5">Items</th>
                    <th className="px-6 py-3.5">Payment</th>
                    <th className="px-6 py-3.5">Order Status</th>
                    <th className="px-6 py-3.5 text-right">Total</th>
                    <th className="px-6 py-3.5 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {orders.map((order) => {
                    const units = order.items.reduce((s, i) => s + i.quantity, 0);
                    return (
                      <tr key={order.id} className="transition hover:bg-slate-50/70">
                        <td className="px-6 py-4 font-mono text-xs font-bold text-slate-900">
                          {order.orderNumber}
                        </td>
                        <td className="px-6 py-4 text-xs text-slate-600">
                          {new Date(order.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td className="px-6 py-4 text-xs text-slate-700">
                          {order.items.length} lines ({units} units)
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${paymentStatusClass(
                              order.paymentStatus
                            )}`}
                          >
                            {order.paymentStatus}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${orderStatusClass(
                              order.status
                            )}`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right text-sm font-bold tabular-nums text-slate-900">
                          {formatINR(order.totalAmount)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Link
                            href={`/account/orders/${order.id}`}
                            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0980ae] transition hover:border-[#0da0d8] hover:bg-[#e6f6fc]"
                          >
                            View
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
