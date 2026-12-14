"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Minus, Plus, Scale, ShoppingBag } from "lucide-react";
import { ProductDTO } from "@/types";
import { formatINR } from "@/lib/pricing";
import { getEffectiveDealerPrice, isB2BRole } from "@/lib/tiers";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

interface ProductCardProps {
  product: ProductDTO;
}

export function ProductCard({ product }: ProductCardProps) {
  const { user } = useAuth();
  const {
    items,
    isHydrated,
    addToCart,
    updateQuantity,
    wishlistIds,
    compareIds,
    toggleWishlist,
    toggleCompare,
  } = useCart();

  const defaultVariant = product.variants[0];
  const listPrice = defaultVariant?.demoPrice ?? 0;
  const isB2B = isB2BRole(user?.role) && (user?.tierDiscountPct ?? 0) > 0;

  const sellingPrice = isB2B
    ? getEffectiveDealerPrice(listPrice, user?.role, user?.tierDiscountPct ?? 0)
    : listPrice;
  const mrpPrice = isB2B ? listPrice : Math.round(listPrice * 1.12);
  const discountPct =
    mrpPrice > sellingPrice
      ? Math.round(((mrpPrice - sellingPrice) / mrpPrice) * 100)
      : 0;

  const cartItem =
    isHydrated && defaultVariant
      ? items.find((i) => i.variantId === defaultVariant.id)
      : undefined;
  const cartQty = cartItem?.quantity ?? 0;

  const isWishlisted = isHydrated && wishlistIds.includes(product.id);
  const isCompared = isHydrated && compareIds.includes(product.id);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#0da0d8]/40 hover:shadow-[0_14px_32px_rgba(15,23,42,0.08)]">
      {/* Subtle Top-Right Wishlist & Compare Icons */}
      <div
        className={`absolute right-3 top-3 z-10 flex items-center gap-1.5 transition-opacity duration-200 ${
          isWishlisted || isCompared
            ? "opacity-100"
            : "opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
        }`}
      >
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
          className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-xs transition ${
            isWishlisted
              ? "border-rose-300 bg-rose-50 text-rose-600"
              : "border-slate-200/80 bg-white/90 text-slate-500 hover:border-rose-300 hover:text-rose-600"
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${isWishlisted ? "fill-rose-500" : ""}`} />
        </button>
        <button
          type="button"
          onClick={() => toggleCompare(product.id, product.name)}
          aria-label={isCompared ? "Remove from compare" : "Add to compare"}
          className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-xs transition ${
            isCompared
              ? "border-[#0da0d8] bg-[#e6f6fc] text-[#0980ae]"
              : "border-slate-200/80 bg-white/90 text-slate-500 hover:border-[#0da0d8] hover:text-[#0980ae]"
          }`}
        >
          <Scale className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Whole-Card Navigation Link (Image + Info) */}
      <Link
        href={`/products/${product.slug}`}
        className="flex flex-1 flex-col focus:outline-none"
      >
        <div className="flex h-52 items-center justify-center overflow-hidden bg-slate-50/80 p-6">
          <Image
            src={product.image}
            alt={product.name}
            width={180}
            height={160}
            className="max-h-40 w-auto object-contain transition duration-300 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col px-5 pt-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0da0d8]">
            {product.categoryName}
          </span>

          <h3 className="mt-1.5 line-clamp-2 text-base font-bold leading-snug text-slate-900 transition group-hover:text-[#0980ae]">
            {product.name}
          </h3>

          <div className="mt-auto pt-4">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-lg font-bold tabular-nums text-slate-900">
                {formatINR(sellingPrice)}
              </span>
              {mrpPrice > sellingPrice && (
                <span className="text-xs text-slate-400 line-through tabular-nums">
                  {formatINR(mrpPrice)}
                </span>
              )}
              {discountPct > 0 && (
                <span className="rounded-full bg-[#e6f6fc] px-2 py-0.5 text-[10px] font-bold text-[#0980ae]">
                  {discountPct}% OFF
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>

      {/* Single Add to Cart Button -> In-Place Stepper */}
      <div className="p-5 pt-3.5">
        {cartQty === 0 ? (
          <button
            type="button"
            disabled={!defaultVariant}
            onClick={() => defaultVariant && addToCart(product, defaultVariant, 1)}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#0da0d8] px-4 text-xs font-bold text-white transition hover:bg-[#0980ae] disabled:opacity-50"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add to Cart
          </button>
        ) : (
          <div
            className="flex h-10 w-full items-center justify-between rounded-xl bg-[#0f172a] px-2 text-white"
            role="group"
            aria-label={`Cart quantity for ${product.name}`}
          >
            <button
              type="button"
              onClick={() =>
                defaultVariant && updateQuantity(defaultVariant.id, cartQty - 1)
              }
              aria-label={`Decrease quantity for ${product.name}`}
              className="flex h-7 w-8 items-center justify-center rounded-lg text-white/90 transition hover:bg-white/15"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="text-xs font-bold tabular-nums">{cartQty} in cart</span>
            <button
              type="button"
              onClick={() =>
                defaultVariant && updateQuantity(defaultVariant.id, cartQty + 1)
              }
              aria-label={`Increase quantity for ${product.name}`}
              className="flex h-7 w-8 items-center justify-center rounded-lg text-white/90 transition hover:bg-white/15"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
