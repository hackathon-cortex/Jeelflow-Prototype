"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";
import type { ProductDTO, ProductVariantDTO } from "@/types";
import { useCart } from "@/context/CartContext";

interface AddToCartControlProps {
  product: ProductDTO;
  variant?: ProductVariantDTO;
  tone?: "dark" | "overlay";
  className?: string;
}

export function AddToCartControl({
  product,
  variant,
  tone = "dark",
  className = "",
}: AddToCartControlProps) {
  const { items, isHydrated, addToCart, updateQuantity } = useCart();
  const targetVariant = variant ?? product.variants[0];

  const cartItem =
    isHydrated && targetVariant
      ? items.find((i) => i.variantId === targetVariant.id)
      : undefined;
  const cartQty = cartItem?.quantity ?? 0;

  const baseButtonClass =
    tone === "overlay"
      ? "bg-[#111111]/95 text-[#F4EFE8] hover:bg-[#111111]"
      : "bg-[#111111] text-[#F4EFE8] hover:bg-[#2A2A2A]";

  if (cartQty === 0) {
    return (
      <button
        type="button"
        disabled={!targetVariant}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (targetVariant) {
            addToCart(product, targetVariant, 1);
          }
        }}
        className={`flex h-10 w-full items-center justify-center text-[11px] font-medium uppercase tracking-[0.18em] transition duration-200 disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${baseButtonClass} ${className}`}
      >
        Add to Cart
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={`Quantity in cart for ${product.name}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      className={`flex h-10 w-full items-center justify-between border border-[#111111] bg-[#111111] px-2 text-[#F4EFE8] ${className}`}
    >
      <button
        type="button"
        onClick={() =>
          targetVariant && updateQuantity(targetVariant.id, cartQty - 1)
        }
        aria-label={`Decrease quantity for ${product.name}`}
        className="flex h-8 w-9 items-center justify-center text-[#F4EFE8]/85 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B08D57]"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>

      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] tabular-nums">
        {cartQty}
      </span>

      <button
        type="button"
        onClick={() =>
          targetVariant && updateQuantity(targetVariant.id, cartQty + 1)
        }
        aria-label={`Increase quantity for ${product.name}`}
        className="flex h-8 w-9 items-center justify-center text-[#F4EFE8]/85 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B08D57]"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
