import Link from "next/link";
import {
  Package,
  ShoppingBag,
  UserCheck,
  ArrowRight,
  ShieldCheck,
  Gift,
  Watch,
  CheckCircle2,
  Wrench,
  Sparkles,
} from "lucide-react";
import { ensureSeeded, prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { formatINR } from "@/lib/pricing";

export const dynamic = "force-dynamic";

function parseShippingCityState(json: string): string {
  try {
    const parsed = JSON.parse(json) as { city?: string; state?: string };
    return [parsed.city, parsed.state].filter(Boolean).join(", ");
  } catch {
    return "";
  }
}

function statusPillClass(status: string): string {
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

export default async function AccountPage() {
  await ensureSeeded();
  const user = await requireAuth("/account");

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  const totalOrders = orders.length;
  const totalSpend = orders
    .filter((o) => o.paymentStatus !== "FAILED")
    .reduce((sum, o) => sum + o.totalAmount, 0);
  const recentOrders = orders.slice(0, 5);

  const REWARD_CAP = 50000;
  const cappedSpend = Math.min(totalSpend, REWARD_CAP);
  const remainingToReward = Math.max(0, REWARD_CAP - totalSpend);
  const rewardProgressPct = Math.min(
    100,
    Math.round((cappedSpend / REWARD_CAP) * 100)
  );
  const rewardUnlocked = totalSpend >= REWARD_CAP;

  return (
    <div className="bg-slate-50/70 py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Top Profile Header */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.04)]">
          <div className="flex flex-col justify-between gap-6 bg-gradient-to-r from-[#0a192f] via-[#0f294a] to-[#0a192f] px-6 py-8 text-white sm:flex-row sm:items-center sm:px-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-sky-200">
                <UserCheck className="h-3.5 w-3.5 text-[#0da0d8]" />
                <span>Customer ID:</span>
                <span className="font-mono font-bold text-white">
                  {user.customerId}
                </span>
              </div>
              <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                {user.name}
              </h1>
              <p className="mt-1 text-sm text-slate-300">
                {user.email}
                {user.phone ? ` • ${user.phone}` : ""}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {user.role === "ADMIN" && (
                <Link
                  href="/admin/orders"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
                >
                  <ShieldCheck className="h-4 w-4 text-[#0da0d8]" />
                  Open Admin Orders
                </Link>
              )}
              <Link
                href="/account/orders"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0da0d8] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0980ae]"
              >
                <Package className="h-4 w-4" />
                My Orders ({totalOrders})
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
              >
                <ShoppingBag className="h-4 w-4" />
                Browse Catalogue
              </Link>
            </div>
          </div>

          {/* Account Summary Metrics */}
          <div className="grid grid-cols-1 divide-y divide-slate-200/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-6 py-5 sm:px-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Customer ID
              </p>
              <p className="mt-1 font-mono text-xl font-bold text-[#0980ae]">
                {user.customerId}
              </p>
            </div>
            <div className="px-6 py-5 sm:px-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Orders Placed
              </p>
              <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
                {totalOrders}
              </p>
            </div>
            <div className="px-6 py-5 sm:px-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Cumulative Order Value
              </p>
              <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
                {formatINR(totalSpend)}
              </p>
            </div>
          </div>
        </div>

        {/* ₹50,000 Purchase Reward Milestone (Demo Scheme) */}
        <div
          className={`mt-8 overflow-hidden rounded-3xl border bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)] sm:p-8 ${
            rewardUnlocked
              ? "border-emerald-200 bg-gradient-to-br from-emerald-50/50 via-white to-white"
              : "border-slate-200/80"
          }`}
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <div
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                  rewardUnlocked
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-[#e6f6fc] text-[#0980ae]"
                }`}
              >
                {rewardUnlocked ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <Gift className="h-3.5 w-3.5" />
                )}
                <span>
                  {rewardUnlocked
                    ? "Reward Unlocked • Target Completed"
                    : "₹50,000 Milestone Offer • Demo Scheme"}
                </span>
              </div>

              <h2 className="mt-3 text-lg font-bold text-slate-900 sm:text-xl">
                {rewardUnlocked
                  ? "Congratulations! Your Complimentary Gift is Unlocked"
                  : "Spend ₹50,000 to Unlock a Complimentary Wristwatch or Gift"}
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                {rewardUnlocked ? (
                  <>
                    You have crossed the {formatINR(REWARD_CAP)} purchase target.
                    Select a complimentary gift with your next dispatch.
                  </>
                ) : (
                  <>
                    You are{" "}
                    <strong className="font-bold text-[#0980ae] tabular-nums">
                      {formatINR(remainingToReward)}
                    </strong>{" "}
                    away from unlocking your target reward.
                  </>
                )}
              </p>
            </div>

            {!rewardUnlocked && (
              <Link
                href="/products"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0a192f] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0da0d8]"
              >
                Shop to Complete Target
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold">
              <span className="tabular-nums text-slate-700">
                {formatINR(cappedSpend)}{" "}
                <span className="font-normal text-slate-400">
                  / {formatINR(REWARD_CAP)} cap
                </span>
              </span>
              <span
                className={`tabular-nums font-bold ${
                  rewardUnlocked ? "text-emerald-700" : "text-[#0980ae]"
                }`}
              >
                {rewardProgressPct}%
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  rewardUnlocked
                    ? "bg-emerald-500"
                    : "bg-gradient-to-r from-[#0da0d8] to-[#0980ae]"
                }`}
                style={{ width: `${rewardProgressPct}%` }}
              />
            </div>
          </div>

          {/* Reward Options Preview */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#0980ae] shadow-xs">
                <Watch className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Branded Wristwatch
                </p>
                <p className="text-[11px] text-slate-500">
                  On ₹50,000 completion
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#0980ae] shadow-xs">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Insulated Field Flask
                </p>
                <p className="text-[11px] text-slate-500">
                  Or equivalent site gift
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#0980ae] shadow-xs">
                <Wrench className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Plumbing Service Kit
                </p>
                <p className="text-[11px] text-slate-500">
                  Complimentary reward (Demo)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Orders Preview */}
        <div className="mt-8 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Recent Orders</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Orders placed under your account ({user.customerId})
              </p>
            </div>
            <Link
              href="/account/orders"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0980ae] hover:underline"
            >
              View All Orders
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
              <Package className="mx-auto h-8 w-8 text-slate-400" />
              <p className="mt-3 text-sm font-semibold text-slate-800">
                You haven&apos;t placed an order yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Explore uPVC, cPVC, SWR, HDPE, and Pump systems to place your first order.
              </p>
              <Link
                href="/products"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0da0d8] px-4 py-2 text-xs font-bold text-white hover:bg-[#0980ae]"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="mt-5 divide-y divide-slate-200/80">
              {recentOrders.map((order) => {
                const location = parseShippingCityState(order.shippingAddressJson);
                const itemCount = order.items.reduce((s, i) => s + i.quantity, 0);
                return (
                  <Link
                    key={order.id}
                    href={`/account/orders/${order.id}`}
                    className="flex flex-col justify-between gap-3 py-4 transition hover:bg-slate-50/80 sm:flex-row sm:items-center sm:rounded-xl sm:px-3"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-sm font-bold text-slate-900">
                          {order.orderNumber}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${statusPillClass(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}{" "}
                        • {itemCount} {itemCount === 1 ? "unit" : "units"}
                        {location ? ` • ${location}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold tabular-nums text-slate-900">
                        {formatINR(order.totalAmount)}
                      </span>
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
