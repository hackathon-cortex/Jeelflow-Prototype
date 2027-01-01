"use client";

import React, { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  ArrowRight,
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
  const { isHydrated, items, loadOrderResult, clearCart } = useCart();
  const clearedOnSuccessRef = useRef(false);

  const record = useMemo(
    () => (isHydrated ? loadOrderResult() : null),
    [isHydrated, loadOrderResult]
  );

  // Guarantee cart stays cleared whenever /payment/success renders
  useEffect(() => {
    if (!isHydrated || expectedStatus !== "success") return;
    if (clearedOnSuccessRef.current) return;
    clearedOnSuccessRef.current = true;
    if (items.length > 0) {
      void clearCart();
    }
  }, [clearCart, expectedStatus, isHydrated, items.length]);

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-sm text-slate-500">
        Loading transaction status...
      </div>
    );
  }

  const statusConfig = {
    success: {
      title: "Order Confirmed & Payment Received",
      subtitle:
        "Thank you for ordering from JeelFlow (R. K. Irrigation Systems Limited). Your order reference has been logged for dispatch.",
      badge: "PAYMENT CONFIRMED",
      icon: CheckCircle2,
      iconBg: "bg-emerald-100 text-emerald-700",
      badgeClass: "bg-emerald-100 text-emerald-800",
      headerBg: "border-emerald-200 bg-emerald-50 text-emerald-950",
      headerText: "Razorpay Checkout • Payment Authorized",
    },
    failed: {
      title: "Payment Not Completed",
      subtitle:
        record?.failureReason ??
        "The transaction could not be completed. Your cart items and billing details have been preserved so you can retry immediately.",
      badge: "PAYMENT FAILED",
      icon: XCircle,
      iconBg: "bg-rose-100 text-rose-700",
      badgeClass: "bg-rose-100 text-rose-800",
      headerBg: "border-rose-200 bg-rose-50 text-rose-950",
      headerText: "Razorpay Checkout • Authorization Declined",
    },
    pending: {
      title: "Payment Confirmation Pending",
      subtitle:
        "Awaiting asynchronous bank or UPI confirmation. Your order status will update once settlement completes.",
      badge: "PENDING CONFIRMATION",
      icon: Clock,
      iconBg: "bg-amber-100 text-amber-700",
      badgeClass: "bg-amber-100 text-amber-900",
      headerBg: "border-amber-200 bg-amber-50 text-amber-950",
      headerText: "Razorpay Checkout • Awaiting Settlement",
    },
  }[expectedStatus];

  const Icon = statusConfig.icon;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        {/* Status Top Strip */}
        <div
          className={`flex items-center gap-2 border-b px-6 py-3 text-xs font-semibold ${statusConfig.headerBg}`}
        >
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>{statusConfig.headerText}</span>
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
              <div className="rounded-md border border-slate-200 bg-white p-3.5">
                <dt className="text-xs text-slate-500">Order ID</dt>
                <dd className="mt-0.5 break-all font-mono font-bold text-slate-900">
                  {record.orderId}
                </dd>
              </div>

              <div className="rounded-md border border-slate-200 bg-white p-3.5">
                <dt className="text-xs text-slate-500">Payment ID</dt>
                <dd className="mt-0.5 break-all font-mono font-bold text-slate-900">
                  {record.paymentId ?? "Not generated"}
                </dd>
              </div>

              <div className="rounded-md border border-slate-200 bg-white p-3.5">
                <dt className="text-xs text-slate-500">Customer Name</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {record.customer.fullName}
                  {record.customer.companyName
                    ? ` (${record.customer.companyName})`
                    : ""}
                </dd>
              </div>

              <div className="border border-[#E4DDD3] bg-white p-4">
                <dt className="text-[11px] uppercase tracking-wider text-[#57524B]">
                  {expectedStatus === "success" ? "Amount Paid" : "Order Amount"}
                </dt>
                <dd className="mt-1 font-display text-xl font-semibold tabular-nums text-[#141413]">
                  {formatINR(record.totals.totalAmount)}
                </dd>
              </div>

              <div className="rounded-md border border-slate-200 bg-white p-3.5">
                <dt className="text-xs text-slate-500">Transaction Status</dt>
                <dd className="mt-0.5 font-bold uppercase text-slate-900">
                  {expectedStatus}
                </dd>
              </div>

              <div className="rounded-md border border-slate-200 bg-white p-3.5">
                <dt className="text-xs text-slate-500">Payment Method</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {METHOD_DISPLAY[record.paymentMethod] ?? record.paymentMethod}
                </dd>
              </div>
            </dl>

            {/* Ordered Items Summary */}
            {record.items.length > 0 && (
              <div className="mt-6 rounded-md border border-slate-200 bg-white p-4">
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
            No active transaction record found in this browser session. Place an
            order from Checkout to view live transaction details here.
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 border-t border-[#E4DDD3] bg-[#FAF8F4] px-6 py-5">
          {(expectedStatus === "failed" || expectedStatus === "pending") && (
            <Link
              href="/checkout"
              className="inline-flex items-center gap-2 bg-[#141413] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF8F4] transition hover:bg-[#2A2926]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retry Payment
            </Link>
          )}

          {expectedStatus === "success" && (
            <Link
              href="/account/orders"
              className="inline-flex items-center gap-2 bg-[#141413] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF8F4] transition hover:bg-[#2A2926]"
            >
              View My Orders
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}

          <Link
            href="/products"
            className="inline-flex items-center gap-2 border border-[#141413] bg-transparent px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#141413] transition hover:bg-[#F0E9DF]"
          >
            Continue Shopping
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#57524B] transition hover:text-[#141413]"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
