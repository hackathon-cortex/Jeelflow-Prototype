"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShoppingCart,
  Zap,
  Check,
  ShieldCheck,
  ArrowLeft,
  Truck,
} from "lucide-react";
import { Product } from "@/types";
import { formatINR } from "@/lib/pricing";
import { useCart } from "@/context/CartContext";
import { QuantitySelector } from "@/components/QuantitySelector";
import { ProductGrid } from "@/components/ProductGrid";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.sizeOptions?.[0]
  );
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAdd = () => {
    addToCart(product, quantity, selectedSize);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedSize);
    router.push("/checkout");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-500"
      >
        <Link href="/" className="hover:text-[#0980ae]">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-[#0980ae]">
          Catalogue
        </Link>
        <span>/</span>
        <Link
          href={`/products?category=${product.categoryId}`}
          className="hover:text-[#0980ae]"
        >
          {product.categoryName}
        </Link>
        <span>/</span>
        <span className="font-semibold text-slate-900">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Image Frame */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 flex aspect-square items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image}
              alt={product.name}
              className="max-h-96 w-auto object-contain"
            />
          </div>
        </div>

        {/* Right Info & Ordering */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#e6f6fc] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0980ae]">
              {product.categoryName}
            </span>
            <span className="rounded bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700">
              SKU: {product.sku}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {product.demoAvailability}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            {product.name}
          </h1>

          {product.standardRef && (
            <p className="mt-1 font-mono text-xs font-semibold text-slate-500">
              Standard Specification: {product.standardRef}
            </p>
          )}

          {/* Price Box */}
          <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-5">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-bold text-slate-900">
                {formatINR(product.demoPrice)}
              </span>
              <span className="text-xs font-medium text-slate-500">
                {product.unitLabel} • Excl. 18% GST
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1.5 border-t border-slate-200 pt-3 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-[#0da0d8]" />
                Free freight on orders above ₹5,000
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0da0d8]" />
                Ex-Works Rajkot Dispatch
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900">
              Product Overview
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {product.description}
            </p>
          </div>

          {/* Size / Variant Selector */}
          {product.sizeOptions && product.sizeOptions.length > 0 && (
            <div className="mt-6">
              <p className="text-sm font-bold text-slate-900">
                Select Size / Variant{" "}
                <span className="font-normal text-slate-500">
                  ({selectedSize})
                </span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizeOptions.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-md border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                        active
                          ? "border-[#0da0d8] bg-[#e6f6fc] text-[#0980ae]"
                          : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + Add to Cart + Buy Now */}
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
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-bold text-white transition ${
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
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#08111d] px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
              >
                <Zap className="h-4 w-4 text-[#f7941f]" />
                Direct Checkout
              </button>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900">
              Technical Specifications
            </h2>
            <div className="mt-3 overflow-hidden rounded-lg border border-slate-200">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-slate-200">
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
              className="inline-flex items-center gap-1 font-semibold text-[#0980ae] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Catalogue
            </Link>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-slate-200 pt-10">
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
