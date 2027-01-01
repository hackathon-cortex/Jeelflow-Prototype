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
    <div className="border border-[#E4DDD3] bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
            Step 02
          </p>
          <h2 className="mt-1 font-display text-xl font-medium text-[#141413]">
            Payment Method
          </h2>
          <p className="mt-0.5 text-xs text-[#57524B]">
            Select your preferred payment option powered by{" "}
            <strong className="text-[#141413]">Razorpay</strong>
          </p>
        </div>

        {/* Razorpay Brand Pill */}
        <div className="inline-flex items-center gap-2 border border-[#E4DDD3] bg-[#FAF8F4] px-3 py-1.5">
          <span className="inline-flex h-5 w-5 items-center justify-center bg-[#141413] text-[11px] font-bold text-[#C29B61]">
            R
          </span>
          <div className="text-left leading-tight">
            <p className="text-[11px] font-semibold text-[#141413]">Razorpay</p>
            <p className="text-[10px] text-[#57524B]">Trusted Gateway</p>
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
              className={`flex items-start gap-3.5 border p-4 text-left transition ${
                active
                  ? "border-[#141413] bg-[#F0E9DF]/65"
                  : "border-[#E4DDD3] bg-white hover:border-[#141413]/50 hover:bg-[#FAF8F4]"
              }`}
            >
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center ${
                  active
                    ? "bg-[#141413] text-[#C29B61]"
                    : "bg-[#F0E9DF] text-[#57524B]"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#141413]">
                    {opt.label}
                  </span>
                  <span className="border border-[#E4DDD3] bg-[#FAF8F4] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#8D6E3F]">
                    {opt.badge}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#57524B]">
                  {opt.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-start gap-2.5 border border-[#E4DDD3] bg-[#FAF8F4] p-3 text-xs text-[#57524B]">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7442]" />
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
