import { OrderTotals } from "@/types";

export const DEMO_GST_RATE = 0.18;
export const DEMO_FREE_SHIPPING_THRESHOLD = 5000;
export const DEMO_FLAT_SHIPPING = 250;

export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/**
 * Computes authoritative demo order totals from line items.
 * Shared across client summaries and server-side order creation so amounts never drift.
 */
export function calculateOrderTotals(
  items: Array<{ demoPrice: number; quantity: number }>,
  discountAmount = 0
): OrderTotals {
  const subtotal = round2(
    items.reduce((sum, item) => sum + item.demoPrice * item.quantity, 0)
  );
  const safeDiscount = Math.min(subtotal, Math.max(0, round2(discountAmount)));
  const taxable = round2(subtotal - safeDiscount);
  const gstAmount = round2(taxable * DEMO_GST_RATE);
  const shippingAmount =
    taxable === 0 || taxable >= DEMO_FREE_SHIPPING_THRESHOLD
      ? 0
      : DEMO_FLAT_SHIPPING;
  const totalAmount = round2(taxable + gstAmount + shippingAmount);
  const amountPaise = Math.round(totalAmount * 100);

  return {
    subtotal,
    discountAmount: safeDiscount,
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

/**
 * Formats compact INR values (e.g. ₹4.60 L) for dashboard badges.
 */
export function formatCompactINR(amount: number): string {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return formatINR(amount);
}
