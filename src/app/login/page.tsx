"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Loader2,
  Lock,
  Shield,
  Sparkles,
  User,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import type { UserRole } from "@/lib/auth";
import { COMPANY_INFO } from "@/data/company";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next");
  const portalParam = searchParams.get("portal");
  const { user, isSubmitting, login, logout } = useAuth();

  const [activeTab, setActiveTab] = useState<UserRole>(
    portalParam === "admin" ? "ADMIN" : "CUSTOMER"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const getRedirectDestination = (role: UserRole) => {
    if (role === "ADMIN") {
      return nextParam && nextParam.startsWith("/admin")
        ? nextParam
        : "/admin/orders";
    }
    return nextParam && !nextParam.startsWith("/admin")
      ? nextParam
      : "/account";
  };

  const performLogin = async (
    targetEmail: string,
    targetPassword: string,
    expectedRole: UserRole
  ) => {
    setError(null);
    const res = await login({
      email: targetEmail,
      password: targetPassword,
      portal: expectedRole === "ADMIN" ? "admin" : "customer",
    });
    if (!res.ok || !res.user) {
      setError(res.error ?? "Invalid credentials.");
      return;
    }
    router.push(getRedirectDestination(res.user.role));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await performLogin(email, password, activeTab);
  };

  const handleDemoCustomer = async () => {
    setActiveTab("CUSTOMER");
    setEmail("customer@demo.com");
    setPassword("demo123");
    await performLogin("customer@demo.com", "demo123", "CUSTOMER");
  };

  const handleDemoAdmin = async () => {
    setActiveTab("ADMIN");
    setEmail("admin@rkirrigation.demo");
    setPassword("admin123");
    await performLogin("admin@rkirrigation.demo", "admin123", "ADMIN");
  };

  const switchTab = (tab: UserRole) => {
    setActiveTab(tab);
    setError(null);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_14px_45px_rgba(15,23,42,0.08)] lg:grid-cols-12">
        {/* Left Brand Panel */}
        <div className="flex flex-col justify-between bg-[#0f172a] p-8 text-white sm:p-10 lg:col-span-5">
          <div>
            <div className="inline-block rounded-xl bg-white px-3.5 py-2">
              <Image
                src="/images/jeelflow/logo-dark.png"
                alt="JeelFlow Pipes & Fittings"
                width={136}
                height={38}
                className="h-8 w-auto object-contain"
                priority
              />
            </div>

            <p className="mt-8 text-xs font-bold uppercase tracking-widest text-[#0da0d8]">
              {COMPANY_INFO.legalName}
            </p>
            <h1 className="mt-2 text-2xl font-bold leading-snug sm:text-3xl">
              Unified Storefront &amp; Order Management
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Sign in as a JeelFlow Customer to track orders and check out
              online, or sign in as R. K. Irrigation Admin to manage orders across
              all customers.
            </p>

            <ul className="mt-8 space-y-3 text-xs text-slate-300">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0da0d8]" />
                <span>Unique Customer ID tracking (e.g. JF-C-00001)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0da0d8]" />
                <span>Guest cart merges automatically upon customer sign-in</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0da0d8]" />
                <span>Role-enforced order &amp; admin dispatch access</span>
              </li>
            </ul>
          </div>

          {/* Demo Credentials Reference */}
          <div className="mt-10 rounded-2xl border border-slate-700/80 bg-slate-900/80 p-4 text-xs">
            <p className="font-bold uppercase tracking-wider text-[#5fd0fb]">
              Seeded Demo Accounts
            </p>
            <div className="mt-2.5 space-y-2 text-slate-300">
              <div>
                <p className="font-semibold text-white">Customer (Ramesh Patel)</p>
                <p className="font-mono text-[11px] text-slate-400">
                  customer@demo.com / demo123
                </p>
              </div>
              <div className="border-t border-slate-800 pt-2">
                <p className="font-semibold text-white">R. K. Irrigation Admin</p>
                <p className="font-mono text-[11px] text-slate-400">
                  admin@rkirrigation.demo / admin123
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sign-In Form */}
        <div className="p-8 sm:p-10 lg:col-span-7">
          {user && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0da0d8]/30 bg-[#e6f6fc] px-4 py-3 text-xs text-slate-800">
              <div>
                Currently signed in as{" "}
                <strong className="text-[#0980ae]">
                  {user.name} ({user.role})
                </strong>{" "}
                • <span className="font-mono">{user.customerId}</span>
              </div>
              <button
                type="button"
                onClick={logout}
                className="font-bold text-[#0980ae] hover:underline"
              >
                Sign out
              </button>
            </div>
          )}

          {/* Role Toggle */}
          <div
            className="grid grid-cols-2 rounded-2xl bg-slate-100 p-1.5"
            role="tablist"
            aria-label="Select sign-in role"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "CUSTOMER"}
              onClick={() => switchTab("CUSTOMER")}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                activeTab === "CUSTOMER"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <User className="h-4 w-4 text-[#0da0d8]" />
              Customer
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "ADMIN"}
              onClick={() => switchTab("ADMIN")}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                activeTab === "ADMIN"
                  ? "bg-[#0f172a] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Shield className="h-4 w-4 text-[#0da0d8]" />
              R. K. Irrigation Admin
            </button>
          </div>

          <div className="mt-7">
            <h2 className="text-xl font-bold text-slate-900">
              {activeTab === "ADMIN"
                ? "Admin Portal Sign In"
                : "Customer Sign In"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {activeTab === "ADMIN"
                ? "Restricted to authorized R. K. Irrigation Systems Limited administrators."
                : "Sign in to check out, track your orders, and view your Customer ID."}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  activeTab === "ADMIN"
                    ? "admin@rkirrigation.demo"
                    : "customer@demo.com"
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0da0d8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0da0d8]/20"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0da0d8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0da0d8]/20"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0da0d8] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#0980ae] disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  Sign In as{" "}
                  {activeTab === "ADMIN" ? "R. K. Irrigation Admin" : "Customer"}
                </>
              )}
            </button>
          </form>

          {/* One-click Demo Helper + Customer Sign Up Link */}
          <div className="mt-6 border-t border-slate-200/80 pt-6">
            {activeTab === "CUSTOMER" ? (
              <div className="space-y-4">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleDemoCustomer}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-800 transition hover:border-[#0da0d8] hover:bg-[#e6f6fc]/60 hover:text-[#0980ae] disabled:opacity-60"
                >
                  <Sparkles className="h-4 w-4 text-[#0da0d8]" />
                  Use demo customer (Ramesh Patel • JF-C-00001)
                </button>

                <p className="text-center text-xs text-slate-600">
                  New customer?{" "}
                  <Link
                    href={
                      nextParam
                        ? `/signup?next=${encodeURIComponent(nextParam)}`
                        : "/signup"
                    }
                    className="font-bold text-[#0980ae] hover:underline"
                  >
                    Sign up for a customer account →
                  </Link>
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleDemoAdmin}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-800 transition hover:border-[#0da0d8] hover:bg-[#e6f6fc]/60 hover:text-[#0980ae] disabled:opacity-60"
                >
                  <Building2 className="h-4 w-4 text-[#0da0d8]" />
                  Use demo admin (admin@rkirrigation.demo)
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <p className="text-center text-[11px] text-slate-500">
                  Admin accounts are provisioned internally and cannot be created
                  via public sign-up.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1200px] px-4 py-16 text-sm text-slate-500">
          Loading sign-in...
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
