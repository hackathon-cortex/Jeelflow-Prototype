"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CartItem } from "@/components/CartItem";
import { CartSummary } from "@/components/CartSummary";

export function CartDrawer() {
  const prefersReducedMotion = useReducedMotion();
  const {
    items,
    isHydrated,
    totalItemsCount,
    totals,
    isCartDrawerOpen,
    closeCartDrawer,
    updateQuantity,
    removeFromCart,
  } = useCart();

  useEffect(() => {
    if (!isCartDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCartDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartDrawerOpen, closeCartDrawer]);

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart drawer"
        >
          {/* Backdrop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCartDrawer}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          {/* Slide-In Panel */}
          <motion.aside
            initial={prefersReducedMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#E4DDD3] bg-white"
          >
            <div className="flex items-center justify-between border-b border-[#E4DDD3] px-6 py-5">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
                  Selection
                </p>
                <h2 className="mt-0.5 font-display text-xl font-medium text-[#111111]">
                  Cart{totalItemsCount > 0 ? ` (${totalItemsCount})` : ""}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCartDrawer}
                aria-label="Close cart drawer"
                className="p-2 text-[#525252] transition hover:text-[#111111]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {!isHydrated ? (
                <p className="py-12 text-sm text-[#525252]">Loading cart...</p>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <ShoppingBag className="h-8 w-8 text-[#B08D57]" />
                  <h3 className="mt-4 font-display text-xl font-medium text-[#111111]">
                    Your cart is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#525252]">
                    Explore JeelFlow &amp; Waterzone fluid assemblies to add items
                    for direct checkout.
                  </p>
                  <Link
                    href="/products"
                    onClick={closeCartDrawer}
                    className="mt-6 bg-[#111111] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4EFE8]"
                  >
                    Explore Collections
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-[#E4DDD3]">
                  {items.map((item) => (
                    <CartItem
                      key={
                        item.variantId ||
                        `${item.productId}-${item.selectedSize ?? "default"}`
                      }
                      item={item}
                      onUpdateQuantity={updateQuantity}
                      onRemove={removeFromCart}
                      compact
                    />
                  ))}
                </div>
              )}
            </div>

            {isHydrated && items.length > 0 && (
              <div className="border-t border-[#E4DDD3] bg-[#FAF7F2] p-6">
                <CartSummary
                  totals={totals}
                  itemCount={totalItemsCount}
                  showCheckoutCta={true}
                  onNavigateCheckout={closeCartDrawer}
                />
                <div className="mt-3 text-center">
                  <Link
                    href="/cart"
                    onClick={closeCartDrawer}
                    className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#525252] underline-offset-4 hover:text-[#111111] hover:underline"
                  >
                    View Full Cart Page
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
