import React from "react";
import Link from "next/link";
import type { OrderTotals } from "@/types";
import { formatINR } from "@/lib/pricing";

interface CartSummaryProps {
  totals: OrderTotals;
  itemCount: number;
  showCheckoutCta?: boolean;
  onNavigateCheckout?: () => void;
}

export function CartSummary({
  totals,
  itemCount,
  showCheckoutCta = true,
  onNavigateCheckout,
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
    <div className="border border-[#E4DDD3] bg-[#FAF7F2] p-6 sm:p-8">
      <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
        Order Summary
      </p>
      <h2 className="mt-1 border-b border-[#E4DDD3] pb-4 font-display text-2xl font-medium text-[#111111]">
        {itemCount} {itemCount === 1 ? "Unit" : "Units"}
      </h2>

      {/* Minimal Free-Shipping Progress Thread (₹5,000 threshold) */}
      <div className="mt-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="text-[#525252]">
            {freeShippingUnlocked ? (
              <span className="font-medium text-[#111111]">
                Complimentary freight unlocked
              </span>
            ) : (
              <span>
                Add{" "}
                <strong className="font-semibold tabular-nums text-[#111111]">
                  {formatINR(remainingForFreeShipping)}
                </strong>{" "}
                for complimentary freight
              </span>
            )}
          </span>
          <span className="font-mono text-[11px] tabular-nums text-[#8D6E3F]">
            {freeShippingProgressPct}%
          </span>
        </div>
        <div className="mt-2 h-[2px] w-full overflow-hidden bg-[#E4DDD3]">
          <div
            className="h-full bg-[#111111] transition-all duration-300"
            style={{ width: `${freeShippingProgressPct}%` }}
          />
        </div>
      </div>

      <dl className="mt-6 space-y-3 border-t border-[#E4DDD3] pt-5 text-sm">
        <div className="flex items-center justify-between text-[#525252]">
          <dt>Subtotal</dt>
          <dd className="font-medium tabular-nums text-[#111111]">
            {formatINR(totals.subtotal)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-[#525252]">
          <dt>GST ({Math.round(totals.gstRate * 100)}%)</dt>
          <dd className="font-medium tabular-nums text-[#111111]">
            {formatINR(totals.gstAmount)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-[#525252]">
          <dt>Freight</dt>
          <dd className="font-medium tabular-nums text-[#111111]">
            {totals.shippingAmount === 0
              ? "Free"
              : formatINR(totals.shippingAmount)}
          </dd>
        </div>

        <div className="border-t border-[#E4DDD3] pt-4">
          <div className="flex items-baseline justify-between">
            <dt className="text-xs font-medium uppercase tracking-[0.18em] text-[#111111]">
              Total
            </dt>
            <dd className="font-display text-2xl font-semibold tabular-nums text-[#111111]">
              {formatINR(totals.totalAmount)}
            </dd>
          </div>
        </div>
      </dl>

      {showCheckoutCta && (
        <div className="mt-6">
          <Link
            href="/checkout"
            onClick={onNavigateCheckout}
            className="flex w-full items-center justify-center bg-[#111111] px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F4EFE8] transition hover:bg-[#2A2A2A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
          >
            Checkout
          </Link>
        </div>
      )}

      {/* Single Demo Footnote */}
      <p className="mt-4 text-[11px] leading-relaxed text-[#525252]">
        Prototype estimate: 18% GST and ₹
        {totals.freeShippingThreshold.toLocaleString("en-IN")} freight threshold
        are demo figures; final B2B orders apply HSN-level billing.
      </p>
    </div>
  );
}
