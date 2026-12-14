import { NextResponse } from "next/server";
import crypto from "crypto";
import { getProductById } from "@/data/products";
import { calculateOrderTotals } from "@/lib/pricing";
import { validateCustomerDetails } from "@/lib/validation";
import { CustomerDetails, PaymentMethodType } from "@/types";

interface CreateOrderRequestBody {
  items?: Array<{
    productId: string;
    quantity: number;
    selectedSize?: string;
  }>;
  customer?: Partial<CustomerDetails>;
  paymentMethod?: PaymentMethodType;
}

const VALID_METHODS = new Set<PaymentMethodType>([
  "upi",
  "credit_card",
  "debit_card",
  "net_banking",
]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateOrderRequestBody;

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty. Please add at least one product before checkout." },
        { status: 400 }
      );
    }

    if (!body.paymentMethod || !VALID_METHODS.has(body.paymentMethod)) {
      return NextResponse.json(
        { error: "Please select a valid payment method (UPI, Card, or Net Banking)." },
        { status: 400 }
      );
    }

    const customerCheck = validateCustomerDetails(body.customer ?? {});
    if (!customerCheck.valid) {
      return NextResponse.json(
        {
          error: "Customer billing details are incomplete or invalid.",
          fieldErrors: customerCheck.errors,
        },
        { status: 400 }
      );
    }

    // Resolve prices strictly from server-side authoritative catalogue
    const verifiedItems: Array<{
      productId: string;
      sku: string;
      name: string;
      demoPrice: number;
      quantity: number;
      selectedSize?: string;
    }> = [];

    for (const reqItem of body.items) {
      const product = getProductById(reqItem.productId);
      const qty = Math.floor(Number(reqItem.quantity));
      if (!product || !Number.isFinite(qty) || qty < 1 || qty > 999) {
        return NextResponse.json(
          { error: `Invalid product or quantity for item "${reqItem.productId}".` },
          { status: 400 }
        );
      }
      verifiedItems.push({
        productId: product.id,
        sku: product.sku,
        name: product.name,
        demoPrice: product.demoPrice,
        quantity: qty,
        selectedSize: reqItem.selectedSize,
      });
    }

    const totals = calculateOrderTotals(verifiedItems);
    const receipt = `jf_rcpt_${Date.now()}`;

    const keyId = process.env.RAZORPAY_KEY_ID?.trim() ?? "";
    const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim() ?? "";
    const isRazorpayConfigured = Boolean(keyId && keySecret);

    if (isRazorpayConfigured) {
      const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
      const rzpResponse = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          Authorization: `Basic ${authHeader}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: totals.amountPaise,
          currency: "INR",
          receipt,
          notes: {
            brand: "JeelFlow - R. K. Irrigation Systems Limited",
            customer_name: customerCheck.normalized.fullName,
            customer_email: customerCheck.normalized.email,
            payment_method_choice: body.paymentMethod,
          },
        }),
      });

      const rzpData = (await rzpResponse.json()) as {
        id?: string;
        amount?: number;
        currency?: string;
        error?: { description?: string };
      };

      if (!rzpResponse.ok || !rzpData.id) {
        return NextResponse.json(
          {
            error:
              rzpData.error?.description ??
              "Razorpay order creation failed. Check RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.",
          },
          { status: 502 }
        );
      }

      // Return public keyId & orderId only; never expose keySecret
      return NextResponse.json({
        mode: "razorpay_test",
        orderId: rzpData.id,
        keyId,
        amountPaise: rzpData.amount ?? totals.amountPaise,
        currency: rzpData.currency ?? "INR",
        receipt,
        totals,
      });
    }

    // Demo Mode fallback when Razorpay credentials are not configured
    const demoOrderId = `order_demo_${Date.now()}_${crypto
      .randomBytes(3)
      .toString("hex")}`;

    return NextResponse.json({
      mode: "demo",
      orderId: demoOrderId,
      keyId: null,
      amountPaise: totals.amountPaise,
      currency: "INR",
      receipt,
      totals,
      demoNotice:
        "DEMONSTRATION ONLY: Razorpay credentials are not configured. Running in simulated prototype mode.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process create-order request." },
      { status: 400 }
    );
  }
}
