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
      <div className="mx-auto max-w-[1200px] px-4 py-14 text-sm text-slate-500 sm:px-6">
        Loading your shopping cart...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#0da0d8]">
            Order Review
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Shopping Cart
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
          >
            <Trash className="h-3.5 w-3.5" />
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e6f6fc] text-[#0da0d8]">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h2 className="mt-5 text-xl font-bold text-slate-900">
            Your shopping cart is empty
          </h2>
          <p className="mt-2 max-w-md text-sm text-slate-600">
            Explore our uPVC, cPVC, SWR, HDPE, Column pipes, Brass &amp; PTMT
            fittings, and Submersible pumps to start an order.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0da0d8] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0980ae]"
          >
            Browse Catalogue
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {items.map((item) => (
              <CartItem
                key={item.variantId || `${item.productId}-${item.selectedSize ?? "default"}`}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-24">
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
