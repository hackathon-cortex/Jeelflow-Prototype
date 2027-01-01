"use client";

import React from "react";
import { CustomerDetails } from "@/types";
import { CustomerFieldErrors } from "@/lib/validation";

interface CheckoutFormProps {
  customer: CustomerDetails;
  errors: CustomerFieldErrors;
  onChange: (field: keyof CustomerDetails, value: string) => void;
}

const INDIAN_STATES = [
  "Gujarat",
  "Maharashtra",
  "Rajasthan",
  "Madhya Pradesh",
  "Delhi",
  "Karnataka",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "Punjab",
  "Haryana",
  "West Bengal",
  "Kerala",
  "Andhra Pradesh",
  "Other Indian State / UT",
];

export function CheckoutForm({ customer, errors, onChange }: CheckoutFormProps) {
  const inputClass = (hasError: boolean) =>
    `mt-1.5 w-full border px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#525252]/50 focus:outline-none focus:ring-1 ${
      hasError
        ? "border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-200"
        : "border-[#E4DDD3] bg-white focus:border-[#111111] focus:ring-[#111111]"
    }`;

  return (
    <div className="border border-[#E4DDD3] bg-white p-6 sm:p-8">
      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
        Step 01
      </p>
      <h2 className="mt-1 font-display text-xl font-medium text-[#111111]">
        Customer &amp; Dispatch Details
      </h2>
      <p className="mt-1 text-xs text-slate-500">
        Enter customer and dispatch address details for order processing.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor="checkout-fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Full Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="checkout-fullName"
            type="text"
            value={customer.fullName}
            onChange={(e) => onChange("fullName", e.target.value)}
            placeholder="e.g. Rajesh Patel"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "err-fullName" : undefined}
            className={inputClass(Boolean(errors.fullName))}
          />
          {errors.fullName && (
            <p id="err-fullName" className="mt-1 text-xs font-medium text-rose-600">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="checkout-email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Email Address <span className="text-rose-600">*</span>
          </label>
          <input
            id="checkout-email"
            type="email"
            value={customer.email}
            onChange={(e) => onChange("email", e.target.value)}
            placeholder="e.g. buyer@company.in"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
            className={inputClass(Boolean(errors.email))}
          />
          {errors.email && (
            <p id="err-email" className="mt-1 text-xs font-medium text-rose-600">
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="checkout-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Phone Number (10-digit) <span className="text-rose-600">*</span>
          </label>
          <input
            id="checkout-phone"
            type="tel"
            value={customer.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            placeholder="e.g. 9876543210"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "err-phone" : undefined}
            className={inputClass(Boolean(errors.phone))}
          />
          {errors.phone && (
            <p id="err-phone" className="mt-1 text-xs font-medium text-rose-600">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Company Name (Optional) */}
        <div className="sm:col-span-2">
          <label
            htmlFor="checkout-companyName"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Company / Firm Name{" "}
            <span className="font-normal text-slate-400">(Optional)</span>
          </label>
          <input
            id="checkout-companyName"
            type="text"
            value={customer.companyName ?? ""}
            onChange={(e) => onChange("companyName", e.target.value)}
            placeholder="e.g. Patel Hardware & Irrigation Supplies"
            className={inputClass(false)}
          />
        </div>

        {/* Billing Address */}
        <div className="sm:col-span-2">
          <label
            htmlFor="checkout-address"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Billing Address <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="checkout-address"
            rows={2}
            value={customer.address}
            onChange={(e) => onChange("address", e.target.value)}
            placeholder="Plot / Shop No., Street, Industrial Area or Landmark"
            aria-invalid={Boolean(errors.address)}
            aria-describedby={errors.address ? "err-address" : undefined}
            className={inputClass(Boolean(errors.address))}
          />
          {errors.address && (
            <p id="err-address" className="mt-1 text-xs font-medium text-rose-600">
              {errors.address}
            </p>
          )}
        </div>

        {/* City */}
        <div>
          <label
            htmlFor="checkout-city"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            City <span className="text-rose-600">*</span>
          </label>
          <input
            id="checkout-city"
            type="text"
            value={customer.city}
            onChange={(e) => onChange("city", e.target.value)}
            placeholder="e.g. Rajkot"
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? "err-city" : undefined}
            className={inputClass(Boolean(errors.city))}
          />
          {errors.city && (
            <p id="err-city" className="mt-1 text-xs font-medium text-rose-600">
              {errors.city}
            </p>
          )}
        </div>

        {/* State */}
        <div>
          <label
            htmlFor="checkout-state"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            State <span className="text-rose-600">*</span>
          </label>
          <select
            id="checkout-state"
            value={customer.state}
            onChange={(e) => onChange("state", e.target.value)}
            aria-invalid={Boolean(errors.state)}
            aria-describedby={errors.state ? "err-state" : undefined}
            className={inputClass(Boolean(errors.state))}
          >
            <option value="">Select State</option>
            {INDIAN_STATES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
          {errors.state && (
            <p id="err-state" className="mt-1 text-xs font-medium text-rose-600">
              {errors.state}
            </p>
          )}
        </div>

        {/* PIN Code */}
        <div>
          <label
            htmlFor="checkout-pinCode"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            PIN Code (6-digit) <span className="text-rose-600">*</span>
          </label>
          <input
            id="checkout-pinCode"
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={customer.pinCode}
            onChange={(e) => onChange("pinCode", e.target.value.replace(/\D/g, ""))}
            placeholder="e.g. 360110"
            aria-invalid={Boolean(errors.pinCode)}
            aria-describedby={errors.pinCode ? "err-pinCode" : undefined}
            className={inputClass(Boolean(errors.pinCode))}
          />
          {errors.pinCode && (
            <p id="err-pinCode" className="mt-1 text-xs font-medium text-rose-600">
              {errors.pinCode}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
