"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  X,
  Loader2,
} from "lucide-react";
import { CustomerDetails, OrderTotals, PaymentMethodType } from "@/types";
import { formatINR } from "@/lib/pricing";

interface DemoGatewayModalProps {
  open: boolean;
  orderId: string;
  totals: OrderTotals;
  customer: CustomerDetails;
  paymentMethod: PaymentMethodType;
  onSimulateOutcome: (outcome: "success" | "failed" | "pending") => Promise<void>;
  onClose: () => void;
}

const METHOD_LABELS: Record<PaymentMethodType, string> = {
  upi: "UPI",
  credit_card: "Credit Card",
  debit_card: "Debit Card",
  net_banking: "Net Banking",
};

export function DemoGatewayModal({
  open,
  orderId,
  totals,
  customer,
  paymentMethod,
  onSimulateOutcome,
  onClose,
}: DemoGatewayModalProps) {
  const [submitting, setSubmitting] = useState<
    "success" | "failed" | "pending" | null
  >(null);

  if (!open) return null;

  const trigger = async (outcome: "success" | "failed" | "pending") => {
    setSubmitting(outcome);
    try {
      await onSimulateOutcome(outcome);
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gateway-checkout-title"
    >
      <div className="w-full max-w-md overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl">
        {/* Razorpay Header */}
        <div className="flex items-center justify-between bg-[#072654] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#3395ff] text-base font-extrabold text-white">
              R
            </div>
            <div>
              <h3 id="gateway-checkout-title" className="text-sm font-bold">
                JeelFlow — Razorpay Checkout
              </h3>
              <p className="text-[11px] text-slate-300">
                R. K. Irrigation Systems Limited
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting !== null}
            aria-label="Close payment window"
            className="rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white disabled:opacity-40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Summary */}
        <div className="space-y-2.5 border-b border-slate-200 bg-slate-50 px-5 py-4 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">Order Reference</span>
            <span className="font-mono font-semibold text-slate-900">
              {orderId}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Customer</span>
            <span className="font-semibold text-slate-900">
              {customer.fullName} ({customer.phone})
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Payment Mode</span>
            <span className="font-semibold text-slate-900">
              {METHOD_LABELS[paymentMethod]}
            </span>
          </div>
          <div className="flex items-baseline justify-between border-t border-slate-200 pt-2">
            <span className="font-bold text-slate-700">Payable Amount</span>
            <span className="text-lg font-bold text-[#072654]">
              {formatINR(totals.totalAmount)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2.5 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Razorpay Sandbox Authorization
          </p>

          <button
            type="button"
            disabled={submitting !== null}
            onClick={() => trigger("success")}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:opacity-60"
          >
            {submitting === "success" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <CheckCircle2 className="h-4 w-4" />
            )}
            Authorize &amp; Complete Payment
          </button>

          <button
            type="button"
            disabled={submitting !== null}
            onClick={() => trigger("failed")}
            className="flex w-full items-center justify-center gap-2 rounded-md border border-rose-300 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-60"
          >
            {submitting === "failed" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            Trigger Declined Payment
          </button>

          <button
            type="button"
            disabled={submitting !== null}
            onClick={() => trigger("pending")}
            className="flex w-full items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            {submitting === "pending" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Clock className="h-4 w-4" />
            )}
            Mark Bank Confirmation Pending
          </button>
        </div>

        <div className="flex items-center justify-center gap-1.5 border-t border-slate-100 bg-slate-50 px-5 py-2.5 text-[11px] text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 text-[#0da0d8]" />
          <span>Secured by Razorpay • Sandbox Checkout</span>
        </div>
      </div>
    </div>
  );
}
