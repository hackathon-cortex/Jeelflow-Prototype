export type CustomerRole = "RETAIL" | "DEALER" | "DISTRIBUTOR" | "ADMIN";
export type LoyaltyTier = "SILVER" | "GOLD" | "PLATINUM";

export const TIER_THRESHOLDS: Record<LoyaltyTier, number> = {
  SILVER: 0,
  GOLD: 150000,
  PLATINUM: 500000,
};

export const TIER_DISCOUNT_PCT: Record<CustomerRole, Record<LoyaltyTier, number>> = {
  RETAIL: {
    SILVER: 0,
    GOLD: 3,
    PLATINUM: 5,
  },
  DEALER: {
    SILVER: 5,
    GOLD: 10,
    PLATINUM: 15,
  },
  DISTRIBUTOR: {
    SILVER: 8,
    GOLD: 12,
    PLATINUM: 16,
  },
  ADMIN: {
    SILVER: 0,
    GOLD: 0,
    PLATINUM: 0,
  },
};

export function computeTierProgress(lifetimeSales: number, currentTier?: string) {
  const resolvedTier: LoyaltyTier =
    lifetimeSales >= TIER_THRESHOLDS.PLATINUM
      ? "PLATINUM"
      : lifetimeSales >= TIER_THRESHOLDS.GOLD
      ? "GOLD"
      : ((currentTier as LoyaltyTier) || "SILVER");

  if (resolvedTier === "PLATINUM") {
    return {
      tier: "PLATINUM" as LoyaltyTier,
      nextTier: null as LoyaltyTier | null,
      amountToNext: 0,
      progressPct: 100,
      currentThreshold: TIER_THRESHOLDS.PLATINUM,
      nextThreshold: TIER_THRESHOLDS.PLATINUM,
    };
  }

  if (resolvedTier === "GOLD") {
    const span = TIER_THRESHOLDS.PLATINUM - TIER_THRESHOLDS.GOLD;
    const gained = Math.max(0, lifetimeSales - TIER_THRESHOLDS.GOLD);
    const amountToNext = Math.max(0, TIER_THRESHOLDS.PLATINUM - lifetimeSales);
    return {
      tier: "GOLD" as LoyaltyTier,
      nextTier: "PLATINUM" as LoyaltyTier,
      amountToNext,
      progressPct: Math.min(100, Math.round((gained / span) * 100)),
      currentThreshold: TIER_THRESHOLDS.GOLD,
      nextThreshold: TIER_THRESHOLDS.PLATINUM,
    };
  }

  const span = TIER_THRESHOLDS.GOLD;
  const amountToNext = Math.max(0, TIER_THRESHOLDS.GOLD - lifetimeSales);
  return {
    tier: "SILVER" as LoyaltyTier,
    nextTier: "GOLD" as LoyaltyTier,
    amountToNext,
    progressPct: Math.min(100, Math.round((lifetimeSales / span) * 100)),
    currentThreshold: 0,
    nextThreshold: TIER_THRESHOLDS.GOLD,
  };
}

export function isB2BRole(role?: string | null): boolean {
  return role === "DEALER" || role === "DISTRIBUTOR";
}

export function getEffectiveDealerPrice(
  basePrice: number,
  role?: string | null,
  tierDiscountPct = 0
): number {
  if (!isB2BRole(role) || tierDiscountPct <= 0) return basePrice;
  return Math.round((basePrice * (1 - tierDiscountPct / 100) + Number.EPSILON) * 100) / 100;
}
