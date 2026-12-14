"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingCart,
  Check,
  ArrowUpRight,
  Heart,
  Scale,
  Tag,
} from "lucide-react";
import { ProductDTO } from "@/types";
import { formatINR } from "@/lib/pricing";
import { getEffectiveDealerPrice, isB2BRole } from "@/lib/tiers";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { QuantitySelector } from "@/components/QuantitySelector";

interface ProductCardProps {
  product: ProductDTO;
}

export function ProductCard({ product }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { user } = useAuth();
  const {
    addToCart,
    wishlistIds,
    compareIds,
    toggleWishlist,
    toggleCompare,
  } = useCart();

  const defaultVariant = product.variants[0];
  const minListPrice = product.variants.reduce(
    (min, v) => Math.min(min, v.demoPrice),
    defaultVariant?.demoPrice ?? 0
  );
  const isB2B = isB2BRole(user?.role);
  const effectivePrice = getEffectiveDealerPrice(
    minListPrice,
    user?.role,
    user?.tierDiscountPct ?? 0
  );

  const isWishlisted = wishlistIds.includes(product.id);
  const isCompared = compareIds.includes(product.id);

  const handleAdd = () => {
    if (!defaultVariant) return;
    addToCart(product, defaultVariant, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:border-[#0da0d8] hover:shadow-md">
      {/* Product Image */}
      <div className="relative flex h-52 items-center justify-center overflow-hidden border-b border-slate-100 bg-slate-50 p-4">
        <Link
          href={`/products/${product.slug}`}
          className="flex h-full w-full items-center justify-center"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={200}
            height={176}
            className="max-h-44 w-auto object-contain transition duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.subBrand === "Waterzone" && (
            <span className="rounded bg-[#0da0d8] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              Waterzone
            </span>
          )}
          <span className="rounded bg-[#08111d]/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
            {product.variants.length} sizes
          </span>
        </div>

        {/* Wishlist & Compare Quick Actions */}
        <div className="absolute right-3 top-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id, product.name)}
            aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
            className={`flex h-8 w-8 items-center justify-center rounded-md border transition ${
              isWishlisted
                ? "border-rose-300 bg-rose-50 text-rose-600"
                : "border-slate-200 bg-white/95 text-slate-500 hover:border-rose-300 hover:text-rose-600"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isWishlisted ? "fill-rose-500" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(product.id, product.name)}
            aria-label={isCompared ? "Remove from compare" : "Add to compare"}
            className={`flex h-8 w-8 items-center justify-center rounded-md border transition ${
              isCompared
                ? "border-[#0da0d8] bg-[#e6f6fc] text-[#0980ae]"
                : "border-slate-200 bg-white/95 text-slate-500 hover:border-[#0da0d8] hover:text-[#0980ae]"
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Product Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0980ae]">
            {product.categoryName}
          </span>
          {product.standardRef && (
            <span className="truncate font-mono text-[10px] font-medium text-slate-400">
              {product.standardRef}
            </span>
          )}
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="text-base font-bold text-slate-900 transition hover:text-[#0980ae]"
        >
          {product.name}
        </Link>

        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600">
          {product.shortDescription}
        </p>

        {/* Pricing Block */}
        <div className="mt-4 border-t border-slate-100 pt-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold tabular-nums text-slate-900">
                  {formatINR(effectivePrice)}
                </span>
                {isB2B && effectivePrice < minListPrice && (
                  <span className="text-xs text-slate-400 line-through tabular-nums">
                    {formatINR(minListPrice)}
                  </span>
                )}
              </div>
              {isB2B && user && user.tierDiscountPct > 0 ? (
                <span className="mt-0.5 inline-flex items-center gap-1 rounded bg-[#e6f6fc] px-1.5 py-0.5 text-[10px] font-bold text-[#0980ae]">
                  <Tag className="h-2.5 w-2.5" />
                  {user.tier} {user.role} ({user.tierDiscountPct}% off)
                </span>
              ) : (
                <span className="text-[11px] text-slate-500">
                  From • {defaultVariant?.sizeLabel} • excl. GST
                </span>
              )}
            </div>

            <Link
              href={`/products/${product.slug}`}
              className="inline-flex items-center gap-0.5 text-xs font-semibold text-slate-600 hover:text-[#0980ae]"
            >
              Sizes &amp; Specs
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {defaultVariant && (
            <p className="mt-1 text-[11px] text-slate-500">
              {defaultVariant.unitLabel}
              {isB2B && (
                <span className="ml-1.5 font-semibold text-amber-700">
                  • Buy {defaultVariant.bulkMinQty}+ save {defaultVariant.bulkDiscountPct}%
                </span>
              )}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="mt-3 flex items-center gap-2">
          <QuantitySelector
            quantity={quantity}
            onChange={setQuantity}
            label={`Quantity for ${product.name}`}
          />
          <button
            type="button"
            onClick={handleAdd}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold text-white transition ${
              justAdded
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-[#0da0d8] hover:bg-[#0980ae]"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                Added
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
