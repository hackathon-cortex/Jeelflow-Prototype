"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ProductDTO } from "@/types";
import { ProductCard } from "@/components/ProductCard";

interface ProductGridProps {
  products: ProductDTO[];
  onResetFilters?: () => void;
  alternating?: boolean;
  columns?: 3 | 4;
}

export function ProductGrid({
  products,
  onResetFilters,
  alternating = false,
  columns = 4,
}: ProductGridProps) {
  const prefersReducedMotion = useReducedMotion();

  if (products.length === 0) {
    return (
      <div className="border border-[#E4DDD3] bg-[#FAF7F2] px-6 py-20 text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
          No Matches
        </p>
        <h3 className="mt-2 font-display text-2xl font-medium text-[#111111]">
          No products match the current selection
        </h3>
        <p className="mt-2 text-sm text-[#525252]">
          Clear your filters or search query to inspect the full JeelFlow &amp;
          Waterzone catalogue.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 border border-[#111111] bg-[#111111] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4EFE8] transition hover:bg-transparent hover:text-[#111111]"
          >
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  const gridClass =
    columns === 3
      ? "grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
      : "grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={gridClass}>
      <AnimatePresence mode="popLayout">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            layout={!prefersReducedMotion}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{
              duration: 0.35,
              delay: prefersReducedMotion ? 0 : Math.min(index * 0.03, 0.25),
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <ProductCard
              product={product}
              aspect={alternating && index % 2 === 0 ? "tall" : "square"}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
