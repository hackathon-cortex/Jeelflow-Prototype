"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  ArrowRight,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PaymentStatusType } from "@/types";
import { formatINR } from "@/lib/pricing";

interface PaymentStatusProps {
  expectedStatus: PaymentStatusType;
}

const METHOD_DISPLAY: Record<string, string> = {
  upi: "UPI",
  credit_card: "Credit Card",
  debit_card: "Debit Card",
  net_banking: "Net Banking",
};

export function PaymentStatus({ expectedStatus }: PaymentStatusProps) {
  const { isHydrated, loadOrderResult } = useCart();

  const record = useMemo(
    () => (isHydrated ? loadOrderResult() : null),
    [isHydrated, loadOrderResult]
  );

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-sm text-slate-500">
        Loading transaction status...
      </div>
    );
  }

  const isDemo = !record || record.mode === "demo";

  const statusConfig = {
    success: {
      title: isDemo
        ? "Demo Payment Completed (Simulation)"
        : "Payment Confirmed & Verified",
      subtitle: isDemo
        ? "This simulated transaction demonstrates a successful Razorpay checkout flow. No real funds were transferred."
        : "Your Razorpay Test transaction signature was verified on the server.",
      badge: isDemo ? "DEMO SUCCESS" : "VERIFIED PAID",
      icon: CheckCircle2,
      iconBg: "bg-emerald-100 text-emerald-700",
      badgeClass: "bg-emerald-100 text-emerald-800",
    },
    failed: {
      title: isDemo ? "Demo Payment Failed (Simulation)" : "Payment Failed",
      subtitle:
        record?.failureReason ??
        "The transaction could not be completed. Your cart items and billing details have been preserved so you can retry immediately.",
      badge: isDemo ? "DEMO FAILED" : "PAYMENT FAILED",
      icon: XCircle,
      iconBg: "bg-rose-100 text-rose-700",
      badgeClass: "bg-rose-100 text-rose-800",
    },
    pending: {
      title: isDemo
        ? "Demo Payment Pending (Simulation)"
        : "Payment Confirmation Pending",
      subtitle:
        "Awaiting asynchronous bank or UPI confirmation. In production, Razorpay webhooks automatically reconcile pending orders.",
      badge: isDemo ? "DEMO PENDING" : "PENDING",
      icon: Clock,
      iconBg: "bg-amber-100 text-amber-700",
      badgeClass: "bg-amber-100 text-amber-900",
    },
  }[expectedStatus];

  const Icon = statusConfig.icon;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Mode Banner */}
        <div
          className={`flex items-center gap-2 border-b px-6 py-3 text-xs font-semibold ${
            isDemo
              ? "border-amber-200 bg-amber-50 text-amber-950"
              : "border-emerald-200 bg-emerald-50 text-emerald-950"
          }`}
        >
          {isDemo ? (
            <>
              <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600" />
              <span>
                DEMONSTRATION ONLY — Simulated Prototype Transaction (Not a real
                commercial payment)
              </span>
            </>
          ) : (
            <>
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                RAZORPAY TEST MODE — Server-verified HMAC-SHA256 transaction
              </span>
            </>
          )}
        </div>

        {/* Status Header */}
        <div className="px-6 py-8 text-center sm:px-8">
          <div
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${statusConfig.iconBg}`}
          >
            <Icon className="h-9 w-9" />
          </div>

          <span
            className={`mt-4 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${statusConfig.badgeClass}`}
          >
            {statusConfig.badge}
          </span>

          <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            {statusConfig.title}
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
            {statusConfig.subtitle}
          </p>
        </div>

        {/* Transaction Details Card */}
        {record ? (
          <div className="border-t border-slate-200 bg-slate-50 px-6 py-6 sm:px-8">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Transaction Reference Details
            </h2>

            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                <dt className="text-xs text-slate-500">Order ID</dt>
                <dd className="mt-0.5 font-mono font-bold text-slate-900 break-all">
                  {record.orderId}
                </dd>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                <dt className="text-xs text-slate-500">Payment ID</dt>
                <dd className="mt-0.5 font-mono font-bold text-slate-900 break-all">
                  {record.paymentId ?? "Not generated (Failed)"}
                </dd>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                <dt className="text-xs text-slate-500">Customer Name</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {record.customer.fullName}
                  {record.customer.companyName
                    ? ` (${record.customer.companyName})`
                    : ""}
                </dd>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                <dt className="text-xs text-slate-500">
                  {expectedStatus === "success"
                    ? "Amount Paid (Demo)"
                    : "Order Amount (Demo)"}
                </dt>
                <dd className="mt-0.5 text-lg font-bold text-[#0980ae]">
                  {formatINR(record.totals.totalAmount)}
                </dd>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                <dt className="text-xs text-slate-500">Transaction Status</dt>
                <dd className="mt-0.5 font-bold uppercase text-slate-900">
                  {expectedStatus} ({record.mode === "demo" ? "Demo Mode" : "Razorpay Test"})
                </dd>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                <dt className="text-xs text-slate-500">Payment Method</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {METHOD_DISPLAY[record.paymentMethod] ?? record.paymentMethod}
                </dd>
              </div>
            </dl>

            {/* Ordered Items Summary */}
            {record.items.length > 0 && (
              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Order Items ({record.items.length})
                </p>
                <ul className="mt-2 divide-y divide-slate-100 text-xs">
                  {record.items.map((item) => (
                    <li
                      key={`${item.productId}-${item.selectedSize ?? "d"}`}
                      className="flex justify-between py-2 text-slate-700"
                    >
                      <span>
                        {item.name}
                        {item.selectedSize ? ` (${item.selectedSize})` : ""} ×{" "}
                        {item.quantity}
                      </span>
                      <span className="font-semibold text-slate-900">
                        {formatINR(item.demoPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div className="border-t border-slate-200 bg-slate-50 px-6 py-6 text-center text-sm text-slate-600">
            <ShoppingBag className="mx-auto mb-2 h-6 w-6 text-slate-400" />
            No active transaction record found in this browser session. Place a
            demo order from Checkout to view live transaction details here.
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 border-t border-slate-200 bg-white px-6 py-5">
          {(expectedStatus === "failed" || expectedStatus === "pending") && (
            <Link
              href="/checkout"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0da0d8] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0980ae]"
            >
              <RotateCcw className="h-4 w-4" />
              Retry Payment
            </Link>
          )}

          <Link
            href="/products"
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition ${
              expectedStatus === "success"
                ? "bg-[#0da0d8] text-white hover:bg-[#0980ae]"
                : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            Continue Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
