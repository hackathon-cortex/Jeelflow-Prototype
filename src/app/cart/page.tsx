"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag, Trash } from "lucide-react";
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
      <div className="mx-auto max-w-[1360px] px-6 py-20 text-sm text-[#525252] sm:px-10">
        Loading your shopping cart...
      </div>
    );
  }

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E4DDD3] pb-8">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
              Order Review
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl">
              Shopping Cart
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="inline-flex items-center gap-2 border border-[#E4DDD3] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#525252] transition hover:border-[#111111] hover:text-[#111111]"
            >
              <Trash className="h-3.5 w-3.5" />
              Clear Cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center border border-[#E4DDD3] bg-[#FAF7F2] px-6 py-24 text-center">
            <ShoppingBag className="h-8 w-8 text-[#B08D57]" />
            <h2 className="mt-5 font-display text-2xl font-medium text-[#111111]">
              Your shopping cart is empty
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#525252]">
              Explore our uPVC, cPVC, SWR, HDPE, Column pipes, Brass &amp; PTMT
              fittings, and Submersible pumps to assemble an order.
            </p>
            <Link
              href="/products"
              className="mt-8 bg-[#111111] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F4EFE8] transition hover:bg-[#2A2A2A]"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="border-t border-[#E4DDD3] lg:col-span-8">
              {items.map((item) => (
                <CartItem
                  key={
                    item.variantId ||
                    `${item.productId}-${item.selectedSize ?? "default"}`
                  }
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
    </div>
  );
}
