import React from "react";
import Link from "next/link";
import { ArrowRight, Truck } from "lucide-react";
import { OrderTotals } from "@/types";
import { formatINR } from "@/lib/pricing";

interface CartSummaryProps {
  totals: OrderTotals;
  itemCount: number;
  showCheckoutCta?: boolean;
}

export function CartSummary({
  totals,
  itemCount,
  showCheckoutCta = true,
}: CartSummaryProps) {
  const remainingForFreeShipping = Math.max(
    0,
    totals.freeShippingThreshold - totals.subtotal
  );
  const freeShippingProgressPct = Math.min(
    100,
    Math.round((totals.subtotal / totals.freeShippingThreshold) * 100)
  );
  const freeShippingUnlocked =
    totals.subtotal >= totals.freeShippingThreshold && totals.subtotal > 0;

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_28px_rgba(15,23,42,0.05)]">
      <h2 className="border-b border-slate-100 pb-4 text-lg font-bold text-slate-900">
        Order Summary
      </h2>

      {/* Free-shipping progress bar (threshold ₹5,000) */}
      <div className="mt-4 rounded-2xl bg-slate-50 p-3.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
            <Truck className="h-3.5 w-3.5 text-[#0da0d8]" />
            {freeShippingUnlocked ? (
              <span className="text-emerald-700">Free freight unlocked</span>
            ) : (
              <span>
                Add{" "}
                <strong className="tabular-nums text-slate-900">
                  {formatINR(remainingForFreeShipping)}
                </strong>{" "}
                for free freight
              </span>
            )}
          </span>
          <span className="font-mono text-[11px] font-semibold text-slate-500">
            {freeShippingProgressPct}%
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              freeShippingUnlocked ? "bg-emerald-500" : "bg-[#0da0d8]"
            }`}
            style={{ width: `${freeShippingProgressPct}%` }}
          />
        </div>
      </div>

      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex items-center justify-between text-slate-600">
          <dt>Subtotal ({itemCount} units)</dt>
          <dd className="font-semibold tabular-nums text-slate-900">
            {formatINR(totals.subtotal)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <dt>GST ({Math.round(totals.gstRate * 100)}%)</dt>
          <dd className="font-semibold tabular-nums text-slate-900">
            {formatINR(totals.gstAmount)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <dt>Freight</dt>
          <dd className="font-semibold tabular-nums text-slate-900">
            {totals.shippingAmount === 0 ? (
              <span className="text-emerald-700">Free</span>
            ) : (
              formatINR(totals.shippingAmount)
            )}
          </dd>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <div className="flex items-baseline justify-between">
            <dt className="text-base font-bold text-slate-900">Total</dt>
            <dd className="text-2xl font-bold tabular-nums text-[#0980ae]">
              {formatINR(totals.totalAmount)}
            </dd>
          </div>
        </div>
      </dl>

      {showCheckoutCta && (
        <div className="mt-6 space-y-2.5">
          <Link
            href="/checkout"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0da0d8] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#0980ae]"
          >
            Proceed to Checkout
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {/* Single merged footnote */}
      <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
        Demo calculation: 18% GST and ₹{totals.freeShippingThreshold.toLocaleString("en-IN")}{" "}
        free-freight threshold are prototype figures; final B2B invoices apply
        HSN-specific tax and dispatch terms.
      </p>
    </div>
  );
}
