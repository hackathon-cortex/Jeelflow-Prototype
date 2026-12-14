"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag, ArrowRight, Trash } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CartItem } from "@/components/CartItem";
import { CartSummary } from "@/components/CartSummary";

export default function CartPage() {
  const {
    items,
    isHydrated,
    totalItemsCount,
    totals,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-500 sm:px-6 lg:px-8">
        Loading your shopping cart...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0da0d8]">
            Direct Purchase Prototype
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Shopping Cart
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
          >
            <Trash className="h-3.5 w-3.5" />
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e6f6fc] text-[#0da0d8]">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900">
            Your shopping cart is empty
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-slate-600">
            Browse JeelFlow uPVC, cPVC, SWR, HDPE, agricultural pipes, or brass
            fittings and add items to test the checkout &amp; Razorpay payment
            flow.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0da0d8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0980ae]"
          >
            Browse Product Catalogue
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {items.map((item) => (
              <CartItem
                key={`${item.productId}-${item.selectedSize ?? "default"}`}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28">
              <CartSummary
                totals={totals}
                itemCount={totalItemsCount}
                showCheckoutCta={true}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
