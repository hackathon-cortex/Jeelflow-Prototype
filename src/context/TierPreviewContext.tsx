"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { CustomerRole, LoyaltyTier, getEffectiveDealerPrice } from "@/lib/tiers";

export type TierPresetKey =
  | "PLATINUM_DISTRIBUTOR"
  | "GOLD_DEALER"
  | "RETAIL";

export interface TierPreset {
  key: TierPresetKey;
  label: string;
  shortLabel: string;
  role: CustomerRole;
  tier: LoyaltyTier;
  discountPct: number;
  note: string;
}

export const TIER_PRESETS: Record<TierPresetKey, TierPreset> = {
  PLATINUM_DISTRIBUTOR: {
    key: "PLATINUM_DISTRIBUTOR",
    label: "Platinum Distributor",
    shortLabel: "Platinum · -16%",
    role: "DISTRIBUTOR",
    tier: "PLATINUM",
    discountPct: 16,
    note: "Wholesale slab (-16%)",
  },
  GOLD_DEALER: {
    key: "GOLD_DEALER",
    label: "Gold Dealer",
    shortLabel: "Gold · -10%",
    role: "DEALER",
    tier: "GOLD",
    discountPct: 10,
    note: "Authorized dealer (-10%)",
  },
  RETAIL: {
    key: "RETAIL",
    label: "Direct Retail",
    shortLabel: "Retail · List",
    role: "RETAIL",
    tier: "SILVER",
    discountPct: 0,
    note: "Standard list rate",
  },
};

const STORAGE_KEY = "jeelflow_demo_tier_v1";
const TIER_EVENT = "jeelflow-tier-updated";

function readTierSnapshot(): TierPresetKey {
  if (typeof window === "undefined") return "PLATINUM_DISTRIBUTOR";
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (
      raw === "PLATINUM_DISTRIBUTOR" ||
      raw === "GOLD_DEALER" ||
      raw === "RETAIL"
    ) {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return "PLATINUM_DISTRIBUTOR";
}

function subscribeTier(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(TIER_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(TIER_EVENT, callback);
  };
}

interface TierPreviewContextValue {
  tierKey: TierPresetKey;
  preset: TierPreset;
  isHydrated: boolean;
  setTierKey: (key: TierPresetKey) => void;
  getDisplayPrice: (basePrice: number) => number;
}

const TierPreviewContext = createContext<TierPreviewContextValue | null>(null);

export function TierPreviewProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const tierKey = useSyncExternalStore(
    subscribeTier,
    readTierSnapshot,
    () => "PLATINUM_DISTRIBUTOR" as TierPresetKey
  );
  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const setTierKey = useCallback((key: TierPresetKey) => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, key);
        window.dispatchEvent(new Event(TIER_EVENT));
      } catch {
        // ignore
      }
    }
  }, []);

  const preset = TIER_PRESETS[tierKey];

  const getDisplayPrice = useCallback(
    (basePrice: number) =>
      getEffectiveDealerPrice(basePrice, preset.role, preset.discountPct),
    [preset.discountPct, preset.role]
  );

  const value = useMemo<TierPreviewContextValue>(
    () => ({
      tierKey,
      preset,
      isHydrated,
      setTierKey,
      getDisplayPrice,
    }),
    [tierKey, preset, isHydrated, setTierKey, getDisplayPrice]
  );

  return (
    <TierPreviewContext.Provider value={value}>
      {children}
    </TierPreviewContext.Provider>
  );
}

export function useTierPreview() {
  const ctx = useContext(TierPreviewContext);
  if (!ctx) {
    throw new Error("useTierPreview must be used within a TierPreviewProvider");
  }
  return ctx;
}
