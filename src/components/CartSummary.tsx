import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck } from "lucide-react";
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

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
        <span className="text-xs font-semibold text-slate-500">
          {itemCount} {itemCount === 1 ? "unit" : "units"}
        </span>
      </div>

      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex items-center justify-between text-slate-600">
          <dt>Items Subtotal</dt>
          <dd className="font-semibold text-slate-900">
            {formatINR(totals.subtotal)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <dt>GST ({Math.round(totals.gstRate * 100)}%)</dt>
          <dd className="font-semibold text-slate-900">
            {formatINR(totals.gstAmount)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <dt>Freight &amp; Handling</dt>
          <dd className="font-semibold text-slate-900">
            {totals.shippingAmount === 0 ? (
              <span className="text-emerald-700">Free</span>
            ) : (
              formatINR(totals.shippingAmount)
            )}
          </dd>
        </div>

        {totals.subtotal > 0 && remainingForFreeShipping > 0 && (
          <div className="flex items-start gap-2 rounded-md bg-slate-50 px-3 py-2.5 text-xs text-slate-600">
            <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0da0d8]" />
            <span>
              Add <strong>{formatINR(remainingForFreeShipping)}</strong> more for
              complimentary freight (orders over{" "}
              {formatINR(totals.freeShippingThreshold)}).
            </span>
          </div>
        )}

        <div className="border-t border-slate-200 pt-3">
          <div className="flex items-baseline justify-between">
            <dt className="text-base font-bold text-slate-900">Order Total</dt>
            <dd className="text-xl font-bold text-[#0980ae]">
              {formatINR(totals.totalAmount)}
            </dd>
          </div>
        </div>
      </dl>

      {showCheckoutCta && (
        <div className="mt-5 space-y-2.5">
          <Link
            href="/checkout"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0da0d8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0980ae]"
          >
            Proceed to Checkout
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products"
            className="flex w-full items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Continue Shopping
          </Link>
        </div>
      )}

      <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-500">
        <ShieldCheck className="h-4 w-4 text-[#0da0d8]" />
        <span>Secured by Razorpay Checkout</span>
      </div>
    </div>
  );
}
