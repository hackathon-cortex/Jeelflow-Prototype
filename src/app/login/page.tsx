"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  Sprout,
  Building2,
  Crown,
  Shield,
  ArrowRight,
  CheckCircle2,
  UserCheck,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const ROLE_STYLES: Record<
  string,
  {
    badge: string;
    icon: React.ComponentType<{ className?: string }>;
    ctaPath: string;
    ctaLabel: string;
  }
> = {
  RETAIL: {
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    icon: Sprout,
    ctaPath: "/products",
    ctaLabel: "Browse Store as Farmer",
  },
  DEALER: {
    badge: "bg-amber-50 text-amber-800 ring-amber-200",
    icon: Building2,
    ctaPath: "/products",
    ctaLabel: "Shop with Gold Dealer Rates",
  },
  DISTRIBUTOR: {
    badge: "bg-[#e6f6fc] text-[#0980ae] ring-[#0da0d8]/30",
    icon: Crown,
    ctaPath: "/products",
    ctaLabel: "Shop with Platinum Rates",
  },
  ADMIN: {
    badge: "bg-slate-900 text-white ring-slate-700",
    icon: Shield,
    ctaPath: "/admin",
    ctaLabel: "Open Admin Dashboard",
  },
};

export default function LoginPage() {
  const router = useRouter();
  const { user, heroAccounts, isSwitching, switchDemoUser, logoutDemoUser } =
    useAuth();

  const handlePickAccount = async (customerCode: string, redirectPath: string) => {
    await switchDemoUser(customerCode);
    router.push(redirectPath);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0da0d8]">
            Pitch Walkthrough Access • Zero Password
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Login as a JeelFlow Demo Persona
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            Select any seeded account below to set a session cookie and preview
            role-specific pricing, Customer ID sales tracking, loyalty schemes, or
            management analytics. You can also switch roles anytime from the
            bottom-left control.
          </p>
        </div>

        {user && (
          <button
            type="button"
            disabled={isSwitching}
            onClick={logoutDemoUser}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            Switch to Guest Mode
          </button>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {heroAccounts.map((acc) => {
          const style = ROLE_STYLES[acc.role] ?? ROLE_STYLES.RETAIL;
          const Icon = style.icon;
          const isCurrent = user?.customerCode === acc.customerCode;

          return (
            <div
              key={acc.customerCode}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-6 transition ${
                isCurrent
                  ? "border-[#0da0d8] ring-2 ring-[#0da0d8]/20 shadow-md"
                  : "border-slate-200 hover:border-slate-300 hover:shadow-sm"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-[#0da0d8]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ring-1 ${style.badge}`}
                      >
                        {acc.role} • {acc.tier}
                      </span>
                      <p className="mt-1 font-mono text-xs font-bold text-slate-500">
                        ID: {acc.customerCode}
                      </p>
                    </div>
                  </div>

                  {isCurrent && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
                      <UserCheck className="h-3.5 w-3.5" />
                      Active
                    </span>
                  )}
                </div>

                <h2 className="mt-4 text-lg font-bold text-slate-900">
                  {acc.companyName && acc.role !== "RETAIL"
                    ? acc.companyName
                    : acc.name}
                </h2>
                <p className="text-xs text-slate-500">
                  Contact: {acc.name} • {acc.city}, {acc.state}
                </p>

                {acc.gstin && (
                  <p className="mt-2 inline-block rounded bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700">
                    GSTIN: {acc.gstin}
                  </p>
                )}

                {acc.storyNote && (
                  <div className="mt-4 flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0da0d8]" />
                    <span>{acc.storyNote}</span>
                  </div>
                )}

                {acc.tierDiscountPct > 0 && (
                  <p className="mt-3 text-xs font-semibold text-[#0980ae]">
                    Automatic Tier Pricing: {acc.tierDiscountPct}% off catalogue rates
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  disabled={isSwitching}
                  onClick={() => handlePickAccount(acc.customerCode, style.ctaPath)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#0da0d8] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#0980ae] disabled:opacity-60"
                >
                  {isCurrent ? "Continue" : "Login as"} {acc.role}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
