import { NextResponse } from "next/server";
import crypto from "crypto";
import { ensureSeeded, prisma } from "@/lib/db";
import { requireApiRole } from "@/lib/auth";

interface VerifyRequestBody {
  mode?: "demo" | "razorpay_test";
  dbOrderId?: string;
  // Razorpay Standard Checkout payload
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
  // Demo simulation payload
  demo_order_id?: string;
  demo_outcome?: "success" | "failed" | "pending";
}

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const auth = await requireApiRole("CUSTOMER");
    if ("error" in auth) return auth.error;

    const body = (await request.json()) as VerifyRequestBody;

    // Resolve persisted order owned by this customer
    const dbOrder = body.dbOrderId
      ? await prisma.order.findFirst({
          where: { id: body.dbOrderId, userId: auth.user.id },
        })
      : null;

    // 1. Live / Test Razorpay Signature Verification
    if (body.mode === "razorpay_test") {
      const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim() ?? "";
      if (!keySecret) {
        return NextResponse.json(
          {
            verified: false,
            status: "failed",
            error: "RAZORPAY_KEY_SECRET is not configured on the server.",
          },
          { status: 500 }
        );
      }

      const orderId = body.razorpay_order_id?.trim() ?? "";
      const paymentId = body.razorpay_payment_id?.trim() ?? "";
      const signature = body.razorpay_signature?.trim() ?? "";

      if (!orderId || !paymentId || !signature) {
        return NextResponse.json(
          {
            verified: false,
            status: "failed",
            error: "Missing Razorpay order_id, payment_id, or signature.",
          },
          { status: 400 }
        );
      }

      const expected = crypto
        .createHmac("sha256", keySecret)
        .update(`${orderId}|${paymentId}`)
        .digest("hex");

      const expectedBuf = Buffer.from(expected, "utf8");
      const receivedBuf = Buffer.from(signature, "utf8");

      const isSignatureValid =
        expectedBuf.length === receivedBuf.length &&
        crypto.timingSafeEqual(expectedBuf, receivedBuf);

      if (!isSignatureValid) {
        if (dbOrder) {
          await prisma.order.update({
            where: { id: dbOrder.id },
            data: { paymentStatus: "FAILED" },
          });
        }
        return NextResponse.json(
          {
            verified: false,
            status: "failed",
            mode: "razorpay_test",
            orderId,
            paymentId,
            error: "Razorpay signature verification failed.",
          },
          { status: 400 }
        );
      }

      if (dbOrder) {
        await prisma.$transaction([
          prisma.order.update({
            where: { id: dbOrder.id },
            data: { paymentStatus: "PAID", paymentId, status: "Placed" },
          }),
          prisma.userCartItem.deleteMany({ where: { userId: auth.user.id } }),
        ]);
      }

      return NextResponse.json({
        verified: true,
        status: "success",
        mode: "razorpay_test",
        orderId: dbOrder?.orderNumber ?? orderId,
        paymentId,
      });
    }

    // 2. Demo Mode Simulation (persisted to SQLite)
    const orderId = body.demo_order_id?.trim() ?? "";
    const outcome = body.demo_outcome ?? "failed";

    if (!orderId.startsWith("order_demo_")) {
      return NextResponse.json(
        {
          verified: false,
          status: "failed",
          mode: "demo",
          error: "Invalid demo order identifier.",
        },
        { status: 400 }
      );
    }

    if (outcome === "success") {
      const demoPaymentId = `pay_demo_${Date.now()}_${crypto
        .randomBytes(3)
        .toString("hex")}`;

      if (dbOrder) {
        await prisma.$transaction([
          prisma.order.update({
            where: { id: dbOrder.id },
            data: {
              paymentStatus: "PAID",
              paymentId: demoPaymentId,
              status: "Placed",
            },
          }),
          prisma.userCartItem.deleteMany({ where: { userId: auth.user.id } }),
        ]);
      } else {
        await prisma.userCartItem.deleteMany({ where: { userId: auth.user.id } });
      }

      return NextResponse.json({
        verified: false,
        demo: true,
        status: "success",
        mode: "demo",
        orderId: dbOrder?.orderNumber ?? orderId,
        orderNumber: dbOrder?.orderNumber,
        paymentId: demoPaymentId,
        message: "DEMONSTRATION ONLY: Order placed and saved.",
      });
    }

    if (outcome === "pending") {
      const demoPaymentId = `pay_demo_pend_${crypto
        .randomBytes(3)
        .toString("hex")}`;

      if (dbOrder) {
        await prisma.order.update({
          where: { id: dbOrder.id },
          data: { paymentStatus: "PENDING", paymentId: demoPaymentId },
        });
      }

      return NextResponse.json({
        verified: false,
        demo: true,
        status: "pending",
        mode: "demo",
        orderId: dbOrder?.orderNumber ?? orderId,
        orderNumber: dbOrder?.orderNumber,
        paymentId: demoPaymentId,
        message: "DEMONSTRATION ONLY: Simulated bank/UPI confirmation pending.",
      });
    }

    if (dbOrder) {
      await prisma.order.update({
        where: { id: dbOrder.id },
        data: { paymentStatus: "FAILED", paymentId: null },
      });
    }

    return NextResponse.json({
      verified: false,
      demo: true,
      status: "failed",
      mode: "demo",
      orderId: dbOrder?.orderNumber ?? orderId,
      orderNumber: dbOrder?.orderNumber,
      error:
        "Payment declined by issuer or UPI. Please try again or choose another payment method.",
    });
  } catch {
    return NextResponse.json(
      { verified: false, status: "failed", error: "Invalid verification payload." },
      { status: 400 }
    );
  }
}
