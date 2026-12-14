import { NextResponse } from "next/server";
import crypto from "crypto";

interface VerifyRequestBody {
  mode?: "demo" | "razorpay_test";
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
    const body = (await request.json()) as VerifyRequestBody;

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

      return NextResponse.json({
        verified: true,
        status: "success",
        mode: "razorpay_test",
        orderId,
        paymentId,
        webhookNote:
          "Production deployments must also verify asynchronous Razorpay webhooks using RAZORPAY_WEBHOOK_SECRET.",
      });
    }

    // 2. Clearly Labelled Demo Mode Simulation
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
      return NextResponse.json({
        verified: false,
        demo: true,
        status: "success",
        mode: "demo",
        orderId,
        paymentId: demoPaymentId,
        message: "DEMONSTRATION ONLY: Simulated payment success.",
      });
    }

    if (outcome === "pending") {
      const demoPaymentId = `pay_demo_pend_${crypto
        .randomBytes(3)
        .toString("hex")}`;
      return NextResponse.json({
        verified: false,
        demo: true,
        status: "pending",
        mode: "demo",
        orderId,
        paymentId: demoPaymentId,
        message: "DEMONSTRATION ONLY: Simulated bank/UPI confirmation pending.",
      });
    }

    return NextResponse.json({
      verified: false,
      demo: true,
      status: "failed",
      mode: "demo",
      orderId,
      error: "Payment declined by issuer or UPI. Please try again or choose another payment method.",
    });
  } catch {
    return NextResponse.json(
      { verified: false, status: "failed", error: "Invalid verification payload." },
      { status: 400 }
    );
  }
}
