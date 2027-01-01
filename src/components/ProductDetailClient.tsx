"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Scale, Check, ArrowLeft } from "lucide-react";
import type { ProductDTO, ProductVariantDTO } from "@/types";
import { formatINR } from "@/lib/pricing";
import { useCart } from "@/context/CartContext";
import { useTierPreview } from "@/context/TierPreviewContext";
import { QuantitySelector } from "@/components/QuantitySelector";
import { ProductGallery } from "@/components/ProductGallery";
import { SpecTable } from "@/components/SpecTable";
import { ProductGrid } from "@/components/ProductGrid";

interface ProductDetailClientProps {
  product: ProductDTO;
  relatedProducts: ProductDTO[];
}

function getFinishOptions(categoryId: string): string[] {
  switch (categoryId) {
    case "brass-ptmt-fittings":
      return ["Brushed Brass", "Natural Forged", "Matte Chrome"];
    case "upvc-pipes-fittings":
      return ["Architectural White", "Lead-Free Natural"];
    case "cpvc-pipes-fittings":
      return ["Warm Ivory", "Architectural Cream"];
    case "swr-systems":
      return ["Mineral Grey", "Matte Slate"];
    case "hdpe-pipes":
      return ["Carbon Black PE80"];
    case "pumps-civil":
      return ["Stainless Satin", "Cast Charcoal"];
    default:
      return ["Standard Mill Finish"];
  }
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { preset, getDisplayPrice } = useTierPreview();
  const {
    addToCart,
    wishlistIds,
    compareIds,
    toggleWishlist,
    toggleCompare,
    isHydrated,
  } = useCart();

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.variants[0]?.id ?? ""
  );
  const finishes = getFinishOptions(product.categoryId);
  const [selectedFinish, setSelectedFinish] = useState<string>(finishes[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const activeVariant: ProductVariantDTO | undefined =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const listPrice = activeVariant?.demoPrice ?? 0;
  const effectivePrice = getDisplayPrice(listPrice);
  const mrpPrice = Math.round(listPrice * 1.12);

  const isWishlisted = isHydrated && wishlistIds.includes(product.id);
  const isCompared = isHydrated && compareIds.includes(product.id);

  const handleAdd = () => {
    if (!activeVariant) return;
    addToCart(product, activeVariant, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  const handleBuyNow = () => {
    if (!activeVariant) return;
    addToCart(product, activeVariant, quantity);
    router.push("/checkout");
  };

  return (
    <div className="bg-white pb-28">
      <div className="mx-auto max-w-[1360px] px-6 py-10 sm:px-10 sm:py-14">
        {/* Minimal Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#525252]"
        >
          <Link href="/" className="hover:text-[#111111]">
            Index
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#111111]">
            Collections
          </Link>
          <span>/</span>
          <Link
            href={`/products?category=${product.categoryId}`}
            className="hover:text-[#111111]"
          >
            {product.categoryName}
          </Link>
          <span>/</span>
          <span className="text-[#111111]">{product.name}</span>
        </nav>

        {/* Gallery + Sticky Info Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-7">
            <ProductGallery
              productName={product.name}
              mainImage={product.image}
              standardRef={product.standardRef}
            />
          </div>

          {/* Right: Sticky Editorial Info Panel */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
                {product.categoryName}
              </p>

              <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
                {product.name}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-[#525252]">
                {product.shortDescription}
              </p>

              {/* Tier Price + Struck MRP + Active Tier Label */}
              <div className="mt-8 border-y border-[#E4DDD3] py-6">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-3xl font-semibold tabular-nums text-[#111111]">
                    {formatINR(effectivePrice)}
                  </span>
                  {mrpPrice > effectivePrice && (
                    <span className="text-sm text-[#525252]/70 line-through tabular-nums">
                      {formatINR(mrpPrice)}
                    </span>
                  )}
                </div>

                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.16em]">
                  <span className="font-semibold text-[#8D6E3F]">
                    {preset.label}
                  </span>
                  {activeVariant && (
                    <span className="text-[#525252]">
                      • {activeVariant.unitLabel} • Excl. 18% GST
                    </span>
                  )}
                </div>
              </div>

              {/* Variant / Size Selector Pills */}
              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#111111]">
                    Size / Rating
                  </p>
                  {activeVariant?.pressureClass && (
                    <span className="text-[11px] text-[#525252]">
                      {activeVariant.pressureClass}
                    </span>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const active = activeVariant?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`border px-4 py-2 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                          active
                            ? "border-[#111111] bg-[#111111] text-[#F4EFE8]"
                            : "border-[#E4DDD3] bg-white text-[#111111] hover:border-[#111111]"
                        }`}
                      >
                        <span>{variant.sizeLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Finish Options */}
              {finishes.length > 0 && (
                <div className="mt-6">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#111111]">
                    Finish:{" "}
                    <span className="text-[#525252]">{selectedFinish}</span>
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {finishes.map((finish) => {
                      const active = selectedFinish === finish;
                      return (
                        <button
                          key={finish}
                          type="button"
                          onClick={() => setSelectedFinish(finish)}
                          className={`border px-3.5 py-1.5 text-[11px] font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                            active
                              ? "border-[#111111] bg-[#F4EFE8] text-[#111111]"
                              : "border-[#E4DDD3] bg-white text-[#525252] hover:border-[#111111] hover:text-[#111111]"
                          }`}
                        >
                          {finish}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity + Primary Actions */}
              <div className="mt-8 space-y-3">
                <div className="flex items-stretch gap-3">
                  <QuantitySelector
                    quantity={quantity}
                    onChange={setQuantity}
                    label="Select purchase quantity"
                  />

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex flex-1 items-center justify-center gap-2 bg-[#111111] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F4EFE8] transition hover:bg-[#2A2A2A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                  >
                    {added ? (
                      <>
                        <Check className="h-4 w-4 text-[#B08D57]" />
                        Added to Cart
                      </>
                    ) : (
                      "Add to Cart"
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full border border-[#111111] bg-transparent px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#111111] transition hover:bg-[#F4EFE8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                >
                  Direct Checkout
                </button>
              </div>

              {/* Wishlist & Compare Text Actions */}
              <div className="mt-6 flex items-center gap-6 border-t border-[#E4DDD3] pt-5 text-[11px] font-medium uppercase tracking-[0.16em]">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, product.name)}
                  className="inline-flex items-center gap-2 text-[#111111] transition hover:text-[#8D6E3F]"
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${
                      isWishlisted ? "fill-[#B08D57] text-[#B08D57]" : ""
                    }`}
                  />
                  <span>
                    {isWishlisted ? "Saved in Wishlist" : "Add to Wishlist"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleCompare(product.id, product.name)}
                  className="inline-flex items-center gap-2 text-[#111111] transition hover:text-[#8D6E3F]"
                >
                  <Scale
                    className={`h-3.5 w-3.5 ${
                      isCompared ? "text-[#B08D57]" : ""
                    }`}
                  />
                  <span>{isCompared ? "In Compare" : "Compare"}</span>
                </button>
              </div>

              <div className="mt-6">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#525252] transition hover:text-[#111111]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Collections
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline Technical Specifications + Bulk Table (SKU ONLY here) */}
        <SpecTable
          product={product}
          activeVariant={activeVariant}
          effectiveUnitPrice={effectivePrice}
        />

        {/* You May Also Like */}
        {relatedProducts.length > 0 && (
          <section className="mt-24 border-t border-[#E4DDD3] pt-16">
            <div className="mb-10 flex items-baseline justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
                  Curated Pairing
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium text-[#111111] sm:text-3xl">
                  You May Also Like
                </h2>
              </div>
              <Link
                href={`/products?category=${product.categoryId}`}
                className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#111111] hover:text-[#8D6E3F]"
              >
                View Collection →
              </Link>
            </div>
            <ProductGrid products={relatedProducts} columns={3} />
          </section>
        )}
      </div>

      {/* Mobile Sticky Bottom Add to Cart Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E4DDD3] bg-[#FAF7F2]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[#111111]">
              {product.name}
            </p>
            <p className="text-xs font-medium tabular-nums text-[#8D6E3F]">
              {formatINR(effectivePrice)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="shrink-0 bg-[#111111] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F4EFE8]"
          >
            {added ? "Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
