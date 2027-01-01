import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, CreditCard, MapPin, Package } from "lucide-react";
import { ensureSeeded, prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { formatINR } from "@/lib/pricing";

export const dynamic = "force-dynamic";

interface ShippingAddress {
  fullName?: string;
  companyName?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  pinCode?: string;
}

function parseAddress(json: string): ShippingAddress {
  try {
    return JSON.parse(json) as ShippingAddress;
  } catch {
    return {};
  }
}

export default async function AccountOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await ensureSeeded();
  const { id } = await params;
  const user = await requireAuth(`/account/orders/${id}`);

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: true,
      user: { select: { name: true, email: true, phone: true, customerId: true } },
    },
  });

  if (!order) {
    notFound();
  }

  if (user.role !== "ADMIN" && order.userId !== user.id) {
    redirect("/forbidden");
  }

  const addr = parseAddress(order.shippingAddressJson);

  return (
    <div className="bg-slate-50/70 py-12">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <Link
          href="/account/orders"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0980ae]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to My Orders
        </Link>

        {/* Order Header */}
        <div className="mt-4 flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0da0d8]">
              Order Detail • {order.customerId}
            </p>
            <h1 className="mt-1 font-mono text-2xl font-bold text-slate-900">
              {order.orderNumber}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Placed on{" "}
              {new Date(order.createdAt).toLocaleString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-bold text-slate-800">
              Order: {order.status}
            </span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                order.paymentStatus === "PAID"
                  ? "bg-emerald-50 text-emerald-700"
                  : order.paymentStatus === "FAILED"
                  ? "bg-rose-50 text-rose-700"
                  : "bg-amber-50 text-amber-700"
              }`}
            >
              Payment: {order.paymentStatus}
            </span>
          </div>
        </div>

        {/* Shipping + Payment Info */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)]">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <MapPin className="h-4 w-4 text-[#0da0d8]" />
              Dispatch Address
            </div>
            <p className="mt-3 text-sm font-bold text-slate-900">
              {addr.fullName || order.user.name}
            </p>
            {addr.companyName && (
              <p className="text-xs font-medium text-slate-600">{addr.companyName}</p>
            )}
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {addr.address}
              {addr.city ? `, ${addr.city}` : ""}
              {addr.state ? `, ${addr.state}` : ""}
              {addr.pinCode ? ` — ${addr.pinCode}` : ""}
            </p>
            {(addr.phone || order.user.phone) && (
              <p className="mt-2 text-xs text-slate-500">
                Phone: {addr.phone || order.user.phone}
              </p>
            )}
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)]">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <CreditCard className="h-4 w-4 text-[#0da0d8]" />
              Payment &amp; Totals
            </div>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <dt>Payment Method</dt>
                <dd className="font-semibold uppercase text-slate-900">
                  {order.paymentMethod.replace("_", " ")}
                </dd>
              </div>
              {order.paymentId && (
                <div className="flex justify-between text-slate-600">
                  <dt>Reference ID</dt>
                  <dd className="font-mono text-slate-900">{order.paymentId}</dd>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <dt>Subtotal</dt>
                <dd className="tabular-nums text-slate-900">
                  {formatINR(order.subtotal)}
                </dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>GST (18%)</dt>
                <dd className="tabular-nums text-slate-900">
                  {formatINR(order.gstAmount)}
                </dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>Freight</dt>
                <dd className="tabular-nums text-slate-900">
                  {order.shippingAmount === 0
                    ? "Free"
                    : formatINR(order.shippingAmount)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-slate-900">
                <dt>Total Amount</dt>
                <dd className="tabular-nums text-[#0980ae]">
                  {formatINR(order.totalAmount)}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Line Items */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.04)]">
          <div className="flex items-center gap-2 border-b border-slate-200 px-6 py-4">
            <Package className="h-4 w-4 text-[#0da0d8]" />
            <h2 className="text-sm font-bold text-slate-900">
              Line Items ({order.items.length})
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
              <thead className="bg-slate-50 font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3">Product</th>
                  <th className="px-6 py-3">Size / Variant</th>
                  <th className="px-6 py-3 text-right">Unit Rate</th>
                  <th className="px-6 py-3 text-right">Qty</th>
                  <th className="px-6 py-3 text-right">Line Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {order.items.map((item) => (
                  <tr key={item.id}>
                    <td className="px-6 py-3.5 font-semibold text-slate-900">
                      {item.productName}
                    </td>
                    <td className="px-6 py-3.5 text-slate-600">
                      {item.sizeLabel || "Standard"}
                    </td>
                    <td className="px-6 py-3.5 text-right tabular-nums text-slate-700">
                      {formatINR(item.unitPrice)}
                    </td>
                    <td className="px-6 py-3.5 text-right tabular-nums text-slate-700">
                      {item.quantity}
                    </td>
                    <td className="px-6 py-3.5 text-right font-bold tabular-nums text-slate-900">
                      {formatINR(item.lineTotal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
