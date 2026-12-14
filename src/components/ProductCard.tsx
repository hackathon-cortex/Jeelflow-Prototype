"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Check, ArrowUpRight } from "lucide-react";
import { Product } from "@/types";
import { formatINR } from "@/lib/pricing";
import { useCart } from "@/context/CartContext";
import { QuantitySelector } from "@/components/QuantitySelector";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product, quantity, product.sizeOptions?.[0]);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:border-[#0da0d8] hover:shadow-md">
      {/* Product Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative flex h-52 items-center justify-center overflow-hidden border-b border-slate-100 bg-slate-50 p-4"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="max-h-44 w-auto object-contain transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded bg-[#08111d]/90 px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-white">
          {product.sku}
        </span>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {product.demoAvailability}
        </span>
      </Link>

      {/* Product Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0980ae]">
            {product.categoryName}
          </span>
          {product.standardRef && (
            <span className="font-mono text-[10px] font-medium text-slate-400">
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

        {product.sizeOptions && product.sizeOptions.length > 0 && (
          <p className="mt-2.5 text-[11px] text-slate-500">
            Sizes:{" "}
            <span className="font-medium text-slate-700">
              {product.sizeOptions[0]}
              {product.sizeOptions.length > 1
                ? ` – ${product.sizeOptions[product.sizeOptions.length - 1]}`
                : ""}
            </span>
          </p>
        )}

        {/* Unit Price */}
        <div className="mt-3 border-t border-slate-100 pt-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="text-xl font-bold text-slate-900">
                {formatINR(product.demoPrice)}
              </span>
              <span className="ml-1.5 text-[11px] text-slate-500">
                excl. GST
              </span>
            </div>
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex items-center gap-0.5 text-xs font-semibold text-slate-500 hover:text-[#0980ae]"
            >
              Specs
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <p className="mt-0.5 text-[11px] text-slate-500">{product.unitLabel}</p>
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
