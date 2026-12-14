"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  ChevronUp,
  ChevronDown,
  Check,
  Shield,
  Building2,
  Sprout,
  Crown,
  LogIn,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const ROLE_META: Record<
  string,
  { label: string; color: string; icon: React.ComponentType<{ className?: string }> }
> = {
  RETAIL: {
    label: "Retail",
    color: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    icon: Sprout,
  },
  DEALER: {
    label: "Dealer",
    color: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    icon: Building2,
  },
  DISTRIBUTOR: {
    label: "Distributor",
    color: "bg-[#0da0d8]/20 text-[#5fd0fb] border-[#0da0d8]/40",
    icon: Crown,
  },
  ADMIN: {
    label: "Admin",
    color: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    icon: Shield,
  },
};

export function DemoUserSwitcher() {
  const { user, heroAccounts, isSwitching, switchDemoUser } = useAuth();
  const [open, setOpen] = useState(false);

  const meta = user ? ROLE_META[user.role] ?? ROLE_META.RETAIL : ROLE_META.RETAIL;
  const ActiveIcon = meta.icon;

  return (
    <div className="fixed bottom-4 left-4 z-50 max-w-xs sm:max-w-sm">
      {open && (
        <div className="mb-2 overflow-hidden rounded-xl border border-slate-700 bg-[#0f172a] text-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 px-3.5 py-2.5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0da0d8]">
                Pitch Role Switcher
              </p>
              <p className="text-[11px] text-slate-400">
                Switch active demo persona live (no password)
              </p>
            </div>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700"
            >
              <LogIn className="h-3 w-3" />
              All Logins
            </Link>
          </div>

          <div className="divide-y divide-slate-800/80">
            {heroAccounts.map((acc) => {
              const isActive = user?.customerCode === acc.customerCode;
              const accMeta = ROLE_META[acc.role] ?? ROLE_META.RETAIL;
              const Icon = accMeta.icon;
              return (
                <button
                  key={acc.customerCode}
                  type="button"
                  disabled={isSwitching}
                  onClick={async () => {
                    await switchDemoUser(acc.customerCode);
                    setOpen(false);
                  }}
                  className={`flex w-full items-start gap-2.5 px-3.5 py-2.5 text-left transition hover:bg-slate-800/80 disabled:opacity-60 ${
                    isActive ? "bg-slate-800/70" : ""
                  }`}
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-[#0da0d8]">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-bold text-white">
                        {acc.companyName && acc.role !== "RETAIL" && acc.role !== "ADMIN"
                          ? acc.companyName
                          : acc.name}
                      </span>
                      {isActive && <Check className="h-3.5 w-3.5 shrink-0 text-[#0da0d8]" />}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[10px]">
                      <span className="font-mono font-semibold text-slate-300">
                        {acc.customerCode}
                      </span>
                      <span className={`rounded border px-1.5 py-0.2 ${accMeta.color}`}>
                        {accMeta.label} • {acc.tier}
                      </span>
                    </div>
                    {acc.storyNote && (
                      <p className="mt-0.5 line-clamp-1 text-[10px] text-slate-400">
                        {acc.storyNote}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2.5 rounded-full border border-slate-700 bg-[#0f172a]/95 px-3.5 py-2 text-xs text-white shadow-xl backdrop-blur transition hover:border-[#0da0d8]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0da0d8] text-white">
          {user ? <ActiveIcon className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />}
        </span>
        <div className="text-left leading-tight">
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Switch demo user
          </span>
          <span className="block max-w-[170px] truncate font-semibold text-white">
            {user
              ? `${user.customerCode} (${user.role})`
              : "Guest (Logged Out)"}
          </span>
        </div>
        {open ? (
          <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
        ) : (
          <ChevronUp className="h-3.5 w-3.5 text-slate-400" />
        )}
      </button>
    </div>
  );
}
