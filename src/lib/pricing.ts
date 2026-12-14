import { OrderTotals } from "@/types";

export const DEMO_GST_RATE = 0.18;
export const DEMO_FREE_SHIPPING_THRESHOLD = 5000;
export const DEMO_FLAT_SHIPPING = 250;

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/**
 * Computes authoritative demo order totals from line items.
 * Shared across client summaries and server-side order creation so amounts never drift.
 */
export function calculateOrderTotals(
  items: Array<{ demoPrice: number; quantity: number }>
): OrderTotals {
  const subtotal = round2(
    items.reduce((sum, item) => sum + item.demoPrice * item.quantity, 0)
  );
  const gstAmount = round2(subtotal * DEMO_GST_RATE);
  const shippingAmount =
    subtotal === 0 || subtotal >= DEMO_FREE_SHIPPING_THRESHOLD
      ? 0
      : DEMO_FLAT_SHIPPING;
  const totalAmount = round2(subtotal + gstAmount + shippingAmount);
  const amountPaise = Math.round(totalAmount * 100);

  return {
    subtotal,
    gstRate: DEMO_GST_RATE,
    gstAmount,
    shippingAmount,
    freeShippingThreshold: DEMO_FREE_SHIPPING_THRESHOLD,
    totalAmount,
    amountPaise,
  };
}

/**
 * Formats an INR currency amount with Indian digit grouping.
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
