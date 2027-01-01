"use client";

import React, { useState } from "react";
import { ChevronUp, Layers } from "lucide-react";
import {
  TIER_PRESETS,
  TierPresetKey,
  useTierPreview,
} from "@/context/TierPreviewContext";

export function DemoTierSwitcher() {
  const { tierKey, preset, isHydrated, setTierKey } = useTierPreview();
  const [open, setOpen] = useState(false);

  if (!isHydrated) return null;

  return (
    <div className="fixed bottom-5 left-5 z-40">
      {open && (
        <div
          role="dialog"
          aria-label="Switch demo pricing tier"
          className="mb-2 w-64 border border-[#E4DDD3] bg-white p-3 shadow-lg"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#525252]">
            Demo Rate Switcher
          </p>
          <div className="mt-2.5 divide-y divide-[#E4DDD3] border border-[#E4DDD3]">
            {(Object.keys(TIER_PRESETS) as TierPresetKey[]).map((key) => {
              const item = TIER_PRESETS[key];
              const active = tierKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setTierKey(key);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2.5 text-left text-xs transition ${
                    active
                      ? "bg-[#111111] text-white"
                      : "bg-white text-[#111111] hover:bg-[#F4EFE8]"
                  }`}
                >
                  <span className="font-medium">{item.label}</span>
                  <span
                    className={`text-[10px] uppercase tracking-wider ${
                      active ? "text-[#B08D57]" : "text-[#525252]"
                    }`}
                  >
                    {item.discountPct > 0 ? `-${item.discountPct}%` : "List"}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-[10px] leading-relaxed text-[#525252]">
            Demo tier pricing preview across catalogue &amp; product detail.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 border border-[#111111]/20 bg-[#F4EFE8]/95 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] backdrop-blur-sm transition hover:border-[#111111] hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
      >
        <Layers className="h-3.5 w-3.5 text-[#B08D57]" />
        <span>{preset.shortLabel}</span>
        <ChevronUp
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
    </div>
  );
}
