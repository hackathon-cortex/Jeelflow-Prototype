import React from "react";
import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function ForbiddenPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <div className="rounded-3xl border border-rose-200 bg-white p-10 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-rose-600">
          403 • Access Restricted
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          Insufficient Permissions
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Your current account role does not have permission to open this route.
          Switch accounts on the Sign In page or return to the storefront.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/login"
            className="rounded-xl bg-[#0da0d8] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0980ae]"
          >
            Switch Account
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
