"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Lock,
  Loader2,
  ShoppingBag,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import {
  CustomerDetails,
  OrderResultRecord,
  OrderTotals,
  PaymentMethodType,
} from "@/types";
import { CustomerFieldErrors, validateCustomerDetails } from "@/lib/validation";
import { formatINR } from "@/lib/pricing";
import { CheckoutForm } from "@/components/CheckoutForm";
import { PaymentMethodSelector } from "@/components/PaymentMethodSelector";
import { DemoGatewayModal } from "@/components/DemoGatewayModal";

interface RazorpayCheckoutResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, cb: (resp: { error?: { description?: string } }) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const INITIAL_CUSTOMER: CustomerDetails = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  address: "",
  city: "",
  state: "Gujarat",
  pinCode: "",
};

export function CheckoutClient() {
  const router = useRouter();
  const { user } = useAuth();
  const {
    items,
    isHydrated,
    totals,
    totalItemsCount,
    clearCart,
    saveCustomerDraft,
    loadCustomerDraft,
    saveOrderResult,
    showToast,
  } = useCart();

  const [customerOverrides, setCustomerOverrides] = useState<CustomerDetails | null>(
    null
  );
  const [errors, setErrors] = useState<CustomerFieldErrors>({});
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>("upi");
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const [demoModalData, setDemoModalData] = useState<{
    orderId: string;
    dbOrderId?: string;
    orderNumber?: string;
    totals: OrderTotals;
    normalizedCustomer: CustomerDetails;
  } | null>(null);

  const customer = useMemo<CustomerDetails>(() => {
    if (customerOverrides) return customerOverrides;
    if (isHydrated) {
      const draft = loadCustomerDraft();
      if (draft && draft.fullName) return { ...INITIAL_CUSTOMER, ...draft };
    }
    if (user) {
      return {
        ...INITIAL_CUSTOMER,
        fullName: user.name,
        email: user.email,
        phone: user.phone,
      };
    }
    return INITIAL_CUSTOMER;
  }, [customerOverrides, isHydrated, loadCustomerDraft, user]);

  const handleFieldChange = (field: keyof CustomerDetails, value: string) => {
    setCustomerOverrides({ ...customer, [field]: value });
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleProceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateCustomerDetails(customer);
    if (!validation.valid) {
      setErrors(validation.errors);
      showToast("Please fix the highlighted billing form errors.", "error");
      return;
    }

    saveCustomerDraft(validation.normalized);
    setIsCreatingOrder(true);

    try {
      const res = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId,
            variantId: i.variantId,
            quantity: i.quantity,
            selectedSize: i.selectedSize,
          })),
          customer: validation.normalized,
          paymentMethod,
        }),
      });

      const data = (await res.json()) as {
        mode?: "demo" | "razorpay_test";
        orderId?: string;
        dbOrderId?: string;
        orderNumber?: string;
        keyId?: string | null;
        amountPaise?: number;
        currency?: string;
        totals?: OrderTotals;
        error?: string;
        fieldErrors?: CustomerFieldErrors;
      };

      if (!res.ok || !data.orderId || !data.totals) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error ?? "Unable to initialize order.");
        return;
      }

      if (data.mode === "razorpay_test" && data.keyId) {
        const loaded = await loadRazorpayScript();
        if (!loaded || !window.Razorpay) {
          setServerError(
            "Unable to load Razorpay Checkout script. Please check your internet connection."
          );
          return;
        }

        const rzp = new window.Razorpay({
          key: data.keyId,
          amount: data.amountPaise,
          currency: data.currency ?? "INR",
          name: "JeelFlow — R. K. Irrigation Systems Ltd.",
          description: "Direct Online Purchase",
          order_id: data.orderId,
          prefill: {
            name: validation.normalized.fullName,
            email: validation.normalized.email,
            contact: validation.normalized.phone,
          },
          theme: {
            color: "#141413",
          },
          handler: async (rzpResponse: RazorpayCheckoutResponse) => {
            const verifyRes = await fetch("/api/payment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                mode: "razorpay_test",
                dbOrderId: data.dbOrderId,
                ...rzpResponse,
              }),
            });
            const verifyData = (await verifyRes.json()) as {
              verified?: boolean;
              status?: "success" | "failed";
              orderId?: string;
              paymentId?: string;
              error?: string;
            };

            const record: OrderResultRecord = {
              orderId: verifyData.orderId ?? data.orderNumber ?? data.orderId!,
              paymentId: verifyData.paymentId ?? rzpResponse.razorpay_payment_id,
              status: verifyData.verified ? "success" : "failed",
              mode: "razorpay_test",
              verified: Boolean(verifyData.verified),
              paymentMethod,
              customer: validation.normalized,
              items: [...items],
              totals: data.totals!,
              createdAt: new Date().toISOString(),
              failureReason: verifyData.error,
            };

            saveOrderResult(record);
            if (verifyData.verified) {
              await clearCart();
              router.push("/payment/success");
            } else {
              router.push("/payment/failed");
            }
          },
        });

        rzp.on("payment.failed", (resp) => {
          const record: OrderResultRecord = {
            orderId: data.orderId!,
            status: "failed",
            mode: "razorpay_test",
            verified: false,
            paymentMethod,
            customer: validation.normalized,
            items: [...items],
            totals: data.totals!,
            createdAt: new Date().toISOString(),
            failureReason:
              resp.error?.description ?? "Payment authorization failed.",
          };
          saveOrderResult(record);
          router.push("/payment/failed");
        });

        rzp.open();
        return;
      }

      setDemoModalData({
        orderId: data.orderId,
        dbOrderId: data.dbOrderId,
        orderNumber: data.orderNumber,
        totals: data.totals,
        normalizedCustomer: validation.normalized,
      });
    } catch {
      setServerError("Network error while creating payment order.");
    } finally {
      setIsCreatingOrder(false);
    }
  };

  const handleSimulateDemoOutcome = async (
    outcome: "success" | "failed" | "pending"
  ) => {
    if (!demoModalData) return;

    const verifyRes = await fetch("/api/payment/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "demo",
        dbOrderId: demoModalData.dbOrderId,
        demo_order_id: demoModalData.orderId,
        demo_outcome: outcome,
      }),
    });

    const verifyData = (await verifyRes.json()) as {
      status: "success" | "failed" | "pending";
      orderId: string;
      paymentId?: string;
      error?: string;
    };

    const record: OrderResultRecord = {
      orderId:
        verifyData.orderId ||
        demoModalData.orderNumber ||
        demoModalData.orderId,
      paymentId: verifyData.paymentId,
      status: verifyData.status,
      mode: "demo",
      verified: false,
      paymentMethod,
      customer: demoModalData.normalizedCustomer,
      items: [...items],
      totals: demoModalData.totals,
      createdAt: new Date().toISOString(),
      failureReason: verifyData.error,
    };

    saveOrderResult(record);
    setDemoModalData(null);

    if (verifyData.status === "success") {
      await clearCart();
      router.push("/payment/success");
    } else if (verifyData.status === "pending") {
      router.push("/payment/pending");
    } else {
      router.push("/payment/failed");
    }
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-500 sm:px-6 lg:px-8">
        Loading checkout...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-12">
          <ShoppingBag className="mx-auto h-10 w-10 text-slate-400" />
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            No items in cart for checkout
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Add pipes, fittings, or brass valves from the catalogue before
            proceeding to checkout.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#0da0d8] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0980ae]"
          >
            Browse Catalogue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#0980ae]">
            Direct Factory Checkout
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Billing &amp; Payment
          </h1>
        </div>
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#0980ae]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Cart
        </Link>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <div>
            <p className="font-bold">Unable to proceed with payment</p>
            <p className="text-xs">{serverError}</p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleProceedToPayment}
        noValidate
        className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        {/* Left: Form + Payment Selector */}
        <div className="space-y-6 lg:col-span-7">
          <CheckoutForm
            customer={customer}
            errors={errors}
            onChange={handleFieldChange}
          />
          <PaymentMethodSelector
            selectedMethod={paymentMethod}
            onSelect={setPaymentMethod}
          />
        </div>

        {/* Right: Order Summary + Pay CTA */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 rounded-lg border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
              <span className="text-xs font-semibold text-slate-500">
                {totalItemsCount} {totalItemsCount === 1 ? "unit" : "units"}
              </span>
            </div>

            {/* Line Items */}
            <ul className="mt-4 max-h-72 divide-y divide-slate-100 overflow-y-auto pr-1">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.selectedSize ?? "default"}`}
                  className="flex items-start justify-between gap-3 py-3 text-sm"
                >
                  <div className="flex items-start gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 shrink-0 bg-[#F0E9DF] object-contain p-1.5 mix-blend-multiply"
                    />
                    <div>
                      <p className="font-medium text-[#141413]">{item.name}</p>
                      <p className="text-xs text-[#57524B]">
                        {item.selectedSize ? `${item.selectedSize} • ` : ""}Qty:{" "}
                        {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-semibold tabular-nums text-[#141413]">
                    {formatINR(item.demoPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            {/* Totals Breakdown */}
            <dl className="mt-4 space-y-2.5 border-t border-[#E4DDD3] pt-4 text-sm">
              <div className="flex justify-between text-[#57524B]">
                <dt>Subtotal</dt>
                <dd className="font-semibold tabular-nums text-[#141413]">
                  {formatINR(totals.subtotal)}
                </dd>
              </div>
              <div className="flex justify-between text-[#57524B]">
                <dt>GST (18%)</dt>
                <dd className="font-semibold tabular-nums text-[#141413]">
                  {formatINR(totals.gstAmount)}
                </dd>
              </div>
              <div className="flex justify-between text-[#57524B]">
                <dt>Freight &amp; Handling</dt>
                <dd className="font-semibold tabular-nums text-[#141413]">
                  {totals.shippingAmount === 0 ? (
                    <span className="text-[#866534]">Complimentary</span>
                  ) : (
                    formatINR(totals.shippingAmount)
                  )}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-[#E4DDD3] pt-3">
                <dt className="font-display text-base font-medium text-[#141413]">
                  Final Payable Amount
                </dt>
                <dd className="font-display text-2xl font-semibold tabular-nums text-[#141413]">
                  {formatINR(totals.totalAmount)}
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex items-center gap-2 border border-[#E4DDD3] bg-[#F0E9DF]/60 p-3 text-xs text-[#57524B]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#9A7442]" />
              <span>
                Totals and taxes are verified server-side prior to Razorpay
                checkout authorization.
              </span>
            </div>

            <button
              type="submit"
              disabled={isCreatingOrder}
              className="mt-5 flex w-full items-center justify-center gap-2 bg-[#141413] px-5 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF8F4] transition hover:bg-[#2A2926] disabled:opacity-60"
            >
              {isCreatingOrder ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Initializing Payment...
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  Pay {formatINR(totals.totalAmount)} via Razorpay
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {demoModalData && (
        <DemoGatewayModal
          open={Boolean(demoModalData)}
          orderId={demoModalData.orderId}
          totals={demoModalData.totals}
          customer={demoModalData.normalizedCustomer}
          paymentMethod={paymentMethod}
          onSimulateOutcome={handleSimulateDemoOutcome}
          onClose={() => setDemoModalData(null)}
        />
      )}
    </div>
  );
}
