"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { COMPANY_INFO } from "@/data/company";

function SignUpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next");
  const { signup, isSubmitting } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await signup({ name, email, phone, password });
    if (!res.ok) {
      setError(res.error ?? "Unable to create account.");
      return;
    }
    const dest =
      nextParam && !nextParam.startsWith("/admin") ? nextParam : "/account";
    router.push(dest);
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
                alt="JeelFlow"
                width={136}
                height={38}
                className="h-8 w-auto object-contain"
              />
            </div>

            <p className="mt-8 text-xs font-bold uppercase tracking-widest text-[#0da0d8]">
              {COMPANY_INFO.legalName}
            </p>
            <h1 className="mt-2 text-2xl font-bold leading-snug sm:text-3xl">
              Create Your Customer Account
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Receive an instant JeelFlow Customer ID to place orders, track
              dispatches, and review order history.
            </p>

            <ul className="mt-8 space-y-3 text-xs text-slate-300">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0da0d8]" />
                <span>Automatic Customer ID assignment (JF-C-XXXXX)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0da0d8]" />
                <span>Preserves items already added to your guest cart</span>
              </li>
            </ul>
          </div>

          <p className="mt-10 text-xs text-slate-400">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-[#5fd0fb] hover:underline">
              Sign in instead →
            </Link>
          </p>
        </div>

        {/* Right Sign-Up Form */}
        <div className="p-8 sm:p-10 lg:col-span-7">
          <h2 className="text-xl font-bold text-slate-900">
            Customer Registration
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Creates a Customer account only. Demo prototype — no OTP required.
          </p>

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
                htmlFor="signup-name"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Full Name *
              </label>
              <input
                id="signup-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rajesh Patel"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-[#0da0d8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0da0d8]/20"
              />
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Email Address *
              </label>
              <input
                id="signup-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. buyer@company.in"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-[#0da0d8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0da0d8]/20"
              />
            </div>

            <div>
              <label
                htmlFor="signup-phone"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                10-Digit Mobile Number *
              </label>
              <input
                id="signup-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-[#0da0d8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0da0d8]/20"
              />
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Password (min. 6 characters) *
              </label>
              <input
                id="signup-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-[#0da0d8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0da0d8]/20"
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
                  Creating Account...
                </>
              ) : (
                <>
                  Create Customer Account
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-600">
            Already have an account?{" "}
            <Link
              href={
                nextParam
                  ? `/login?next=${encodeURIComponent(nextParam)}`
                  : "/login"
              }
              className="font-bold text-[#0980ae] hover:underline"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SignUpPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1200px] px-4 py-16 text-sm text-slate-500">
          Loading registration...
        </div>
      }
    >
      <SignUpContent />
    </Suspense>
  );
}
