import { NextResponse } from "next/server";
import crypto from "crypto";
import { ensureSeeded, prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getEffectiveDealerPrice } from "@/lib/tiers";
import { calculateOrderTotals } from "@/lib/pricing";
import { validateCustomerDetails } from "@/lib/validation";
import { CustomerDetails, PaymentMethodType } from "@/types";

interface CreateOrderRequestBody {
  items?: Array<{
    productId: string;
    variantId?: string;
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
    await ensureSeeded();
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

    const activeUser = await getCurrentUser();

    // Resolve prices strictly from server-side Prisma ProductVariant catalogue
    const verifiedItems: Array<{
      productId: string;
      variantId: string;
      sku: string;
      name: string;
      demoPrice: number;
      quantity: number;
      selectedSize?: string;
    }> = [];

    for (const reqItem of body.items) {
      const qty = Math.floor(Number(reqItem.quantity));
      if (!Number.isFinite(qty) || qty < 1 || qty > 999) {
        return NextResponse.json(
          { error: `Invalid quantity for item "${reqItem.productId}".` },
          { status: 400 }
        );
      }

      const variant = reqItem.variantId
        ? await prisma.productVariant.findUnique({
            where: { id: reqItem.variantId },
            include: { product: true },
          })
        : await prisma.productVariant.findFirst({
            where: { productId: reqItem.productId },
            include: { product: true },
            orderBy: { sortOrder: "asc" },
          });

      if (!variant) {
        return NextResponse.json(
          { error: `Invalid product or variant for item "${reqItem.productId}".` },
          { status: 400 }
        );
      }

      const effectivePrice = getEffectiveDealerPrice(
        variant.demoPrice,
        activeUser?.role,
        activeUser?.tierDiscountPct ?? 0
      );

      verifiedItems.push({
        productId: variant.productId,
        variantId: variant.id,
        sku: variant.sku,
        name: variant.product.name,
        demoPrice: effectivePrice,
        quantity: qty,
        selectedSize: reqItem.selectedSize ?? variant.sizeLabel,
      });
    }

    const totals = calculateOrderTotals(verifiedItems);
    const receipt = `jf_rcpt_${Date.now()}`;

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
        "DEMONSTRATION ONLY: Running in pitch prototype simulator mode.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process create-order request." },
      { status: 400 }
    );
  }
}
