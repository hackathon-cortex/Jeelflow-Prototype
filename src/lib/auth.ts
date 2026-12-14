import { cookies } from "next/headers";
import { ensureSeeded, prisma } from "@/lib/db";
import type { CustomerRole, LoyaltyTier } from "@/lib/tiers";

export const DEMO_USER_COOKIE = "jf_demo_customer_code";

export interface SessionUser {
  id: string;
  customerCode: string;
  name: string;
  email: string;
  phone: string;
  role: CustomerRole;
  tier: LoyaltyTier;
  tierDiscountPct: number;
  companyName: string | null;
  gstin: string | null;
  city: string;
  state: string;
  address: string;
  pinCode: string;
  storyNote: string | null;
  isHeroDemo: boolean;
}

/**
 * Clean auth interface for the pitch prototype.
 * Reads the active demo customer from `jf_demo_customer_code` cookie;
 * defaults to the Gold Dealer (`JF-D-00031`) when no cookie is set,
 * or returns null if explicitly logged out (`"guest"`).
 *
 * Replace this implementation with Auth.js / Better Auth in production.
 */
export async function getCurrentUser(): Promise<SessionUser | null> {
  await ensureSeeded();

  const cookieStore = await cookies();
  const code = cookieStore.get(DEMO_USER_COOKIE)?.value;

  if (code === "guest") {
    return null;
  }

  const targetCode = code || "JF-D-00031";

  let customer = await prisma.customer.findUnique({
    where: { customerCode: targetCode },
  });

  if (!customer) {
    customer = await prisma.customer.findFirst({
      where: { isHeroDemo: true },
      orderBy: { customerCode: "asc" },
    });
  }

  if (!customer) return null;

  return {
    id: customer.id,
    customerCode: customer.customerCode,
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
    role: customer.role as CustomerRole,
    tier: customer.tier as LoyaltyTier,
    tierDiscountPct: customer.tierDiscountPct,
    companyName: customer.companyName,
    gstin: customer.gstin,
    city: customer.city,
    state: customer.state,
    address: customer.address,
    pinCode: customer.pinCode,
    storyNote: customer.storyNote,
    isHeroDemo: customer.isHeroDemo,
  };
}

export async function getHeroDemoAccounts(): Promise<SessionUser[]> {
  await ensureSeeded();
  const rows = await prisma.customer.findMany({
    where: { isHeroDemo: true },
    orderBy: { customerCode: "asc" },
  });
  return rows.map((c) => ({
    id: c.id,
    customerCode: c.customerCode,
    name: c.name,
    email: c.email,
    phone: c.phone,
    role: c.role as CustomerRole,
    tier: c.tier as LoyaltyTier,
    tierDiscountPct: c.tierDiscountPct,
    companyName: c.companyName,
    gstin: c.gstin,
    city: c.city,
    state: c.state,
    address: c.address,
    pinCode: c.pinCode,
    storyNote: c.storyNote,
    isHeroDemo: c.isHeroDemo,
  }));
}
