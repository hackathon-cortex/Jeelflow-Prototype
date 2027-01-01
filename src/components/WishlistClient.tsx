"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Trash2, ArrowRight } from "lucide-react";
import type { ProductDTO } from "@/types";
import { useCart } from "@/context/CartContext";
import { useTierPreview } from "@/context/TierPreviewContext";
import { formatINR } from "@/lib/pricing";

export function WishlistClient({ products }: { products: ProductDTO[] }) {
  const { wishlistIds, isHydrated, addToCart, toggleWishlist } = useCart();
  const { getDisplayPrice } = useTierPreview();

  const savedProducts = useMemo(
    () => products.filter((p) => wishlistIds.includes(p.id)),
    [products, wishlistIds]
  );

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-[1360px] px-6 py-20 text-sm text-[#525252] sm:px-10">
        Loading saved items...
      </div>
    );
  }

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E4DDD3] pb-8">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
              Saved Selection
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl">
              Wishlist{" "}
              <span className="font-display text-2xl text-[#B08D57] sm:text-3xl">
                {String(savedProducts.length).padStart(2, "0")}
              </span>
            </h1>
          </div>

          <Link
            href="/products"
            className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#111111] hover:text-[#8D6E3F]"
          >
            Browse Collections →
          </Link>
        </div>

        {savedProducts.length === 0 ? (
          <div className="mt-12 border border-[#E4DDD3] bg-[#FAF7F2] px-6 py-24 text-center">
            <Heart className="mx-auto h-8 w-8 text-[#B08D57]" />
            <h2 className="mt-5 font-display text-2xl font-medium text-[#111111]">
              Your wishlist is empty
            </h2>
            <p className="mt-2 text-sm text-[#525252]">
              Save pipes, forged brass fittings, or submersible pumps from the
              catalogue to compare and move into your cart later.
            </p>
            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-2 bg-[#111111] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F4EFE8]"
            >
              <span>Explore Collections</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {savedProducts.map((product) => {
              const firstVariant = product.variants[0];
              const price = getDisplayPrice(firstVariant?.demoPrice ?? 0);
              return (
                <div
                  key={product.id}
                  className="flex flex-col border border-[#E4DDD3] bg-white"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="flex aspect-square items-center justify-center bg-[#F0E9DF] p-10"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={320}
                      height={320}
                      className="max-h-full w-auto object-contain mix-blend-multiply transition-transform duration-300 hover:scale-[1.04]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
                        {product.categoryName}
                      </p>
                      <Link
                        href={`/products/${product.slug}`}
                        className="mt-1.5 block font-display text-lg font-medium text-[#111111] hover:text-[#8D6E3F]"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-2 font-display text-base font-medium tabular-nums text-[#111111]">
                        {formatINR(price)}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-3">
                      <button
                        type="button"
                        disabled={!firstVariant}
                        onClick={() => {
                          if (firstVariant) {
                            addToCart(product, firstVariant, 1);
                            toggleWishlist(product.id, product.name);
                          }
                        }}
                        className="flex-1 bg-[#111111] px-4 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F4EFE8] transition hover:bg-[#2A2A2A] disabled:opacity-40"
                      >
                        Move to Cart
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id, product.name)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="border border-[#E4DDD3] p-3 text-[#525252] transition hover:border-[#111111] hover:text-[#111111]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
