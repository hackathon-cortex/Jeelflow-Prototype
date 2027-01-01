import { requireRole } from "@/server/auth/session";
import { CheckoutClient } from "@/components/CheckoutClient";

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  await requireRole("CUSTOMER", "/checkout");
  return <CheckoutClient />;
}
