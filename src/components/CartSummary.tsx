import React from "react";
import Link from "next/link";
import { ArrowRight, Info, ShieldCheck } from "lucide-react";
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
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
        <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-900">
          Demo Calculation
        </span>
      </div>

      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex items-center justify-between text-slate-600">
          <dt>Items Subtotal ({itemCount} units)</dt>
          <dd className="font-semibold text-slate-900">
            {formatINR(totals.subtotal)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <dt>Demo GST ({Math.round(totals.gstRate * 100)}%)</dt>
          <dd className="font-semibold text-slate-900">
            {formatINR(totals.gstAmount)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <dt>Demo Freight / Shipping</dt>
          <dd className="font-semibold text-slate-900">
            {totals.shippingAmount === 0 ? (
              <span className="text-emerald-700">Free (Demo)</span>
            ) : (
              formatINR(totals.shippingAmount)
            )}
          </dd>
        </div>

        {totals.subtotal > 0 && remainingForFreeShipping > 0 && (
          <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
            Add <strong>{formatINR(remainingForFreeShipping)}</strong> more to
            qualify for free demo shipping (threshold:{" "}
            {formatINR(totals.freeShippingThreshold)}).
          </p>
        )}

        <div className="border-t border-slate-200 pt-3">
          <div className="flex items-baseline justify-between">
            <dt className="text-base font-bold text-slate-900">
              Final Payable Amount
            </dt>
            <dd className="text-xl font-bold text-[#0980ae]">
              {formatINR(totals.totalAmount)}
            </dd>
          </div>
        </div>
      </dl>

      {/* Commercial Rules Disclaimer */}
      <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <p>
          <strong>Prototype Tax &amp; Freight Notice:</strong> 18% GST and flat
          freight are sample demo calculations. Actual JeelFlow B2B invoices
          apply product-specific HSN GST rates, dealer discounts, and dispatch
          freight terms.
        </p>
      </div>

      {showCheckoutCta && (
        <div className="mt-5 space-y-2.5">
          <Link
            href="/checkout"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0da0d8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0980ae]"
          >
            Proceed to Checkout
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products"
            className="flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Continue Shopping
          </Link>
        </div>
      )}

      <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-500">
        <ShieldCheck className="h-4 w-4 text-[#0da0d8]" />
        <span>Server-verified pricing via Razorpay Checkout</span>
      </div>
    </div>
  );
}
