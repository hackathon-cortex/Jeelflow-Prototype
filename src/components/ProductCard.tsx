"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import type { ProductDTO } from "@/types";
import { formatINR } from "@/lib/pricing";
import { useCart } from "@/context/CartContext";
import { useTierPreview } from "@/context/TierPreviewContext";
import { AddToCartControl } from "@/components/AddToCartControl";

interface ProductCardProps {
  product: ProductDTO;
  aspect?: "tall" | "square";
}

export function ProductCard({ product, aspect = "square" }: ProductCardProps) {
  const { items, isHydrated, wishlistIds, toggleWishlist } = useCart();
  const { getDisplayPrice } = useTierPreview();

  const defaultVariant = product.variants[0];
  const basePrice = defaultVariant?.demoPrice ?? 0;
  const displayPrice = getDisplayPrice(basePrice);

  const isWishlisted = isHydrated && wishlistIds.includes(product.id);
  const inCart =
    isHydrated &&
    Boolean(defaultVariant && items.some((i) => i.variantId === defaultVariant.id));

  return (
    <article className="group flex flex-col">
      {/* Gallery Image Frame */}
      <div
        className={`relative overflow-hidden border border-[#E4DDD3]/70 bg-[#F0E9DF] ${
          aspect === "tall" ? "aspect-[4/5]" : "aspect-square"
        }`}
      >
        <Link
          href={`/products/${product.slug}`}
          className="flex h-full w-full items-center justify-center p-8 sm:p-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={420}
            height={420}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="max-h-full w-auto object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Minimal Wishlist Icon */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center bg-white/90 text-[#111111] transition-opacity duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
            isWishlisted
              ? "opacity-100"
              : "opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
          }`}
        >
          <Heart
            className={`h-3.5 w-3.5 ${
              isWishlisted ? "fill-[#B08D57] text-[#B08D57]" : ""
            }`}
          />
        </button>

        {/* Quick Add-to-Cart Control at Bottom Edge */}
        <div
          className={`absolute inset-x-3 bottom-3 z-10 transition-all duration-300 ${
            inCart
              ? "translate-y-0 opacity-100"
              : "translate-y-0 opacity-100 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100"
          }`}
        >
          <AddToCartControl
            product={product}
            variant={defaultVariant}
            tone="overlay"
          />
        </div>
      </div>

      {/* Minimal Metadata: Category Label, Product Name, Price */}
      <Link
        href={`/products/${product.slug}`}
        className="mt-4 flex flex-col gap-1 focus:outline-none"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
          {product.categoryName}
        </span>

        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-sm font-medium leading-snug text-[#111111] transition-colors group-hover:text-[#8D6E3F] sm:text-base">
            {product.name}
          </h3>
          <span className="shrink-0 text-sm font-medium tabular-nums text-[#111111]">
            {formatINR(displayPrice)}
          </span>
        </div>
      </Link>
    </article>
  );
}
