"use client";

import React from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import {
  TIER_PRESETS,
  TierPresetKey,
  useTierPreview,
} from "@/context/TierPreviewContext";
import { Reveal } from "@/components/Reveal";

export default function DealersPage() {
  const { tierKey, setTierKey } = useTierPreview();

  return (
    <div className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
        <Reveal>
          <div className="max-w-3xl border-b border-[#E4DDD3] pb-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
              Trade &amp; Distribution Programme
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.025em] text-[#111111] sm:text-6xl">
              Built for Dealers &amp; Project Distributors.
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#525252] sm:text-base">
              Preview demo trade tier rates across the entire JeelFlow &amp;
              Waterzone catalogue, or sign in to place orders, track dispatch
              stages, and unlock the ₹50,000 purchase reward target.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 bg-[#111111] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F4EFE8] transition hover:bg-[#2A2A2A]"
              >
                <span>Open Sign-In Portal</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 border border-[#111111] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#111111] transition hover:bg-[#F4EFE8]"
              >
                Inspect Catalogue Rates
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Interactive Demo Tier Rate Selector */}
        <div className="mt-16">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
                Live Prototype Pricing
              </p>
              <h2 className="mt-2 font-display text-2xl font-medium text-[#111111]">
                Select Active Pricing Tier
              </h2>
            </div>
            <p className="text-xs text-[#525252]">
              Demo tier rates update instantly across product pages.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {(Object.keys(TIER_PRESETS) as TierPresetKey[]).map((key) => {
              const tier = TIER_PRESETS[key];
              const active = tierKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTierKey(key)}
                  className={`flex flex-col justify-between border p-8 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                    active
                      ? "border-[#111111] bg-[#111111] text-[#F4EFE8]"
                      : "border-[#E4DDD3] bg-[#FAF7F2] text-[#111111] hover:border-[#111111]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-medium uppercase tracking-[0.2em] ${
                          active ? "text-[#B08D57]" : "text-[#8D6E3F]"
                        }`}
                      >
                        {tier.tier} TIER
                      </span>
                      {active && <Check className="h-4 w-4 text-[#B08D57]" />}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-medium">
                      {tier.label}
                    </h3>
                    <p
                      className={`mt-2 text-xs ${
                        active ? "text-[#F4EFE8]/75" : "text-[#525252]"
                      }`}
                    >
                      {tier.note}
                    </p>
                  </div>

                  <p className="mt-8 border-t border-current/15 pt-4 text-[11px] font-medium uppercase tracking-[0.18em]">
                    {active ? "Active Preview" : "Activate Tier →"}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
