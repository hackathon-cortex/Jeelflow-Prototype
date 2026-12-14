"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ShoppingCart,
  Zap,
  Check,
  ShieldCheck,
  ArrowLeft,
  Heart,
  Scale,
  Tag,
  PackageCheck,
} from "lucide-react";
import { ProductDTO, ProductVariantDTO } from "@/types";
import { formatINR } from "@/lib/pricing";
import { getEffectiveDealerPrice, isB2BRole } from "@/lib/tiers";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { QuantitySelector } from "@/components/QuantitySelector";
import { ProductGrid } from "@/components/ProductGrid";

interface ProductDetailClientProps {
  product: ProductDTO;
  relatedProducts: ProductDTO[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { user } = useAuth();
  const {
    addToCart,
    wishlistIds,
    compareIds,
    toggleWishlist,
    toggleCompare,
  } = useCart();

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.variants[0]?.id ?? ""
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const activeVariant: ProductVariantDTO | undefined =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const isB2B = isB2BRole(user?.role);
  const listPrice = activeVariant?.demoPrice ?? 0;
  const effectivePrice = getEffectiveDealerPrice(
    listPrice,
    user?.role,
    user?.tierDiscountPct ?? 0
  );
  const mrpPrice = isB2B ? listPrice : Math.round(listPrice * 1.12);

  const isWishlisted = wishlistIds.includes(product.id);
  const isCompared = compareIds.includes(product.id);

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
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-500"
      >
        <Link href="/" className="hover:text-[#0da0d8]">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-[#0da0d8]">
          Catalogue
        </Link>
        <span>/</span>
        <Link
          href={`/products?category=${product.categoryId}`}
          className="hover:text-[#0da0d8]"
        >
          {product.categoryName}
        </Link>
        <span>/</span>
        <span className="font-semibold text-slate-900">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Image Frame */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 flex aspect-square items-center justify-center rounded-3xl border border-slate-200/80 bg-slate-50 p-10 shadow-xs">
            <Image
              src={product.image}
              alt={product.name}
              width={420}
              height={420}
              className="max-h-96 w-auto object-contain"
              priority
            />
          </div>
        </div>

        {/* Right Info & Ordering */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#e6f6fc] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0980ae]">
                {product.categoryName}
              </span>
              {activeVariant && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  <PackageCheck className="h-3.5 w-3.5" />
                  In Stock ({activeVariant.stockQty} units)
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  isWishlisted
                    ? "border-rose-300 bg-rose-50 text-rose-700"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${isWishlisted ? "fill-rose-500" : ""}`} />
                {isWishlisted ? "Saved" : "Wishlist"}
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(product.id, product.name)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  isCompared
                    ? "border-[#0da0d8] bg-[#e6f6fc] text-[#0980ae]"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Scale className="h-3.5 w-3.5" />
                {isCompared ? "In Compare" : "Compare"}
              </button>
            </div>
          </div>

          <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            {product.name}
          </h1>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs font-medium text-slate-500">
            {product.standardRef && <span>Standard: {product.standardRef}</span>}
            <span>HSN: {product.hsnCode}</span>
            <span>Line: {product.subBrand}</span>
          </div>

          {/* Dynamic Variant Price Box */}
          <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50 p-5">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-bold tabular-nums text-slate-900">
                {formatINR(effectivePrice)}
              </span>

              {mrpPrice > effectivePrice && (
                <span className="text-base text-slate-400 line-through tabular-nums">
                  {formatINR(mrpPrice)}
                </span>
              )}

              {isB2B && effectivePrice < listPrice && user && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#0da0d8] px-2.5 py-0.5 text-xs font-bold text-white">
                  <Tag className="h-3 w-3" />
                  {user.tier} {user.role} ({user.tierDiscountPct}% off)
                </span>
              )}
            </div>

            {activeVariant && (
              <p className="mt-1 text-xs text-slate-600">
                {activeVariant.unitLabel} • Selected:{" "}
                <strong className="text-slate-900">{activeVariant.sizeLabel}</strong>{" "}
                {activeVariant.pressureClass ? `(${activeVariant.pressureClass})` : ""} • Excl. 18% GST
              </p>
            )}

            {activeVariant && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#0da0d8]/30 bg-[#e6f6fc] px-3 py-1.5 text-xs font-semibold text-[#0980ae]">
                  Bulk Slab: Buy {activeVariant.bulkMinQty}+ units &amp; save an extra{" "}
                  {activeVariant.bulkDiscountPct}%
                </span>
                {!isB2B && (
                  <Link
                    href="/login"
                    className="text-xs font-semibold text-[#0980ae] hover:underline"
                  >
                    Switch to Dealer account for B2B rates →
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Variant Selector */}
          <div className="mt-6">
            <p className="text-sm font-bold text-slate-900">
              Select Size / Rating Variant
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {product.variants.map((variant) => {
                const active = activeVariant?.id === variant.id;
                const vPrice = getEffectiveDealerPrice(
                  variant.demoPrice,
                  user?.role,
                  user?.tierDiscountPct ?? 0
                );
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`rounded-2xl border p-3 text-left transition ${
                      active
                        ? "border-[#0da0d8] bg-[#e6f6fc]/80 ring-2 ring-[#0da0d8]/25"
                        : "border-slate-200 bg-white hover:border-slate-400"
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900">
                      {variant.sizeLabel}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {variant.pressureClass}
                    </p>
                    <p className="mt-1.5 text-xs font-bold tabular-nums text-[#0980ae]">
                      {formatINR(vPrice)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Add to Cart + Direct Checkout */}
          <div className="mt-6 flex flex-wrap items-center gap-4 border-y border-slate-200 py-5">
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Quantity
              </p>
              <QuantitySelector
                quantity={quantity}
                onChange={setQuantity}
                size="md"
                label={`Quantity for ${product.name}`}
              />
            </div>

            <div className="flex flex-1 flex-wrap items-center gap-3 pt-4 sm:pt-5">
              <button
                type="button"
                onClick={handleAdd}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white transition ${
                  added
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-[#0da0d8] hover:bg-[#0980ae]"
                }`}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f172a] px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
              >
                <Zap className="h-4 w-4 text-[#0da0d8]" />
                Direct Checkout
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900">
              Product Overview
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>
          </div>

          {/* Technical Specifications Table (SKU lives ONLY here) */}
          <div className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900">
              Technical Specifications
            </h2>
            <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-slate-200">
                  {activeVariant && (
                    <tr className="bg-white">
                      <th className="w-2/5 bg-slate-50 px-4 py-3 font-semibold text-slate-700">
                        Variant SKU
                      </th>
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-900">
                        {activeVariant.sku}
                      </td>
                    </tr>
                  )}
                  <tr className="bg-white">
                    <th className="w-2/5 bg-slate-50 px-4 py-3 font-semibold text-slate-700">
                      Material / Application
                    </th>
                    <td className="px-4 py-3 text-slate-900">
                      {product.material} • {product.application}
                    </td>
                  </tr>
                  {product.specs.map((row) => (
                    <tr key={row.label} className="bg-white">
                      <th className="w-2/5 bg-slate-50 px-4 py-3 font-semibold text-slate-700">
                        {row.label}
                      </th>
                      <td className="px-4 py-3 text-slate-900">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#0da0d8]" />
              R. K. Irrigation Systems Limited • ISO 9001:2015
            </span>
            <Link
              href="/products"
              className="inline-flex items-center gap-1 font-semibold text-[#0da0d8] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Catalogue
            </Link>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 border-t border-slate-200 pt-12">
          <h2 className="text-xl font-bold text-slate-900">
            Related in {product.categoryName}
          </h2>
          <div className="mt-6">
            <ProductGrid products={relatedProducts} />
          </div>
        </section>
      )}
    </div>
  );
}
