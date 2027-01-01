import { NextResponse } from "next/server";
import crypto from "crypto";
import { ensureSeeded, prisma } from "@/lib/db";
import { requireApiRole } from "@/lib/auth";
import { calculateOrderTotals, round2 } from "@/lib/pricing";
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

async function generateOrderNumber(): Promise<string> {
  const count = await prisma.order.count();
  const suffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `JF-ORD-2026-${1001 + count}-${suffix}`;
}

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const auth = await requireApiRole("CUSTOMER");
    if ("error" in auth) return auth.error;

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

    const verifiedItems: Array<{
      productId: string;
      variantId: string;
      sku: string;
      name: string;
      categoryId: string;
      demoPrice: number;
      quantity: number;
      selectedSize: string;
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

      verifiedItems.push({
        productId: variant.productId,
        variantId: variant.id,
        sku: variant.sku,
        name: variant.product.name,
        categoryId: variant.product.categoryId,
        demoPrice: variant.demoPrice,
        quantity: qty,
        selectedSize: reqItem.selectedSize ?? variant.sizeLabel,
      });
    }

    const totals = calculateOrderTotals(verifiedItems);
    const demoOrderId = `order_demo_${Date.now()}_${crypto
      .randomBytes(3)
      .toString("hex")}`;
    const orderNumber = await generateOrderNumber();

    const dbOrder = await prisma.order.create({
      data: {
        orderNumber,
        userId: auth.user.id,
        customerId: auth.user.customerId,
        status: "Placed",
        paymentStatus: "PENDING",
        paymentMethod: body.paymentMethod,
        paymentId: demoOrderId,
        subtotal: totals.subtotal,
        discountAmount: totals.discountAmount ?? 0,
        gstAmount: totals.gstAmount,
        shippingAmount: totals.shippingAmount,
        totalAmount: totals.totalAmount,
        shippingAddressJson: JSON.stringify(customerCheck.normalized),
        items: {
          create: verifiedItems.map((i) => ({
            productId: i.productId,
            variantId: i.variantId,
            sku: i.sku,
            productName: i.name,
            categoryId: i.categoryId,
            sizeLabel: i.selectedSize,
            unitPrice: i.demoPrice,
            quantity: i.quantity,
            lineTotal: round2(i.demoPrice * i.quantity),
          })),
        },
      },
    });

    return NextResponse.json({
      mode: "demo",
      orderId: demoOrderId,
      dbOrderId: dbOrder.id,
      orderNumber: dbOrder.orderNumber,
      keyId: null,
      amountPaise: totals.amountPaise,
      currency: "INR",
      receipt: orderNumber,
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
