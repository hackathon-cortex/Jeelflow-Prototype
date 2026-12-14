"use client";

import React from "react";
import {
  Smartphone,
  CreditCard,
  Landmark,
  ShieldCheck,
  Lock,
} from "lucide-react";
import { PaymentMethodType } from "@/types";

interface PaymentMethodSelectorProps {
  selectedMethod: PaymentMethodType;
  onSelect: (method: PaymentMethodType) => void;
}

const PAYMENT_OPTIONS: Array<{
  id: PaymentMethodType;
  label: string;
  subtitle: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "upi",
    label: "UPI (GPay, PhonePe, Paytm, BHIM)",
    subtitle: "Instant UPI QR or VPA authorization via Razorpay.",
    badge: "Fastest",
    icon: Smartphone,
  },
  {
    id: "credit_card",
    label: "Credit Card",
    subtitle: "Visa, Mastercard, RuPay & Amex supported.",
    badge: "Cards",
    icon: CreditCard,
  },
  {
    id: "debit_card",
    label: "Debit Card",
    subtitle: "All major Indian bank ATM-cum-Debit cards with 3DS.",
    badge: "Cards",
    icon: CreditCard,
  },
  {
    id: "net_banking",
    label: "Net Banking",
    subtitle: "HDFC, ICICI, SBI, Axis, Kotak and 50+ commercial banks.",
    badge: "Corporate",
    icon: Landmark,
  },
];

export function PaymentMethodSelector({
  selectedMethod,
  onSelect,
}: PaymentMethodSelectorProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            2. Payment Method
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Select your preferred payment option powered by{" "}
            <strong>Razorpay</strong>
          </p>
        </div>

        {/* Razorpay Brand Pill */}
        <div className="inline-flex items-center gap-2 rounded-md border border-[#2b84ea]/30 bg-[#eef6ff] px-3 py-1.5">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#072654] text-[11px] font-extrabold text-[#3395ff]">
            R
          </span>
          <div className="text-left leading-tight">
            <p className="text-[11px] font-bold text-[#072654]">Razorpay</p>
            <p className="text-[10px] text-slate-600">Trusted Gateway</p>
          </div>
        </div>
      </div>

      <div
        className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2"
        role="radiogroup"
        aria-label="Select payment method"
      >
        {PAYMENT_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const active = selectedMethod === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(opt.id)}
              className={`flex items-start gap-3.5 rounded-lg border p-4 text-left transition ${
                active
                  ? "border-[#0da0d8] bg-[#e6f6fc]/60 ring-2 ring-[#0da0d8]/25"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${
                  active
                    ? "bg-[#0da0d8] text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    {opt.label}
                  </span>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                    {opt.badge}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {opt.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-md border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#0da0d8]" />
        <p>
          <strong>256-bit Encrypted Checkout:</strong> Card details, UPI PINs,
          and net banking credentials are entered directly inside
          Razorpay&apos;s PCI-DSS compliant checkout interface and never touch
          JeelFlow servers.
        </p>
      </div>

      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
        <span>Server-verified HMAC-SHA256 payment confirmation</span>
      </div>
    </div>
  );
}
