"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import type { ProductCategory } from "@/types";

export type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

const SHORT_LABELS: Record<string, string> = {
  "upvc-pipes-fittings": "uPVC",
  "cpvc-pipes-fittings": "cPVC",
  "swr-systems": "SWR",
  "hdpe-pipes": "HDPE",
  "agricultural-pipes-fittings": "Agricultural",
  "brass-ptmt-fittings": "Brass & PTMT",
  "pumps-civil": "Pumps",
};

interface FilterBarProps {
  categories: ProductCategory[];
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
  selectedBrand: string;
  onBrandChange: (brand: string) => void;
  selectedMaterial: string;
  onMaterialChange: (material: string) => void;
  materials: string[];
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  wishlistOnly: boolean;
  wishlistCount: number;
  isHydrated: boolean;
  onToggleWishlistOnly: () => void;
}

export function FilterBar({
  categories,
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onBrandChange,
  selectedMaterial,
  onMaterialChange,
  materials,
  sortBy,
  onSortChange,
  wishlistOnly,
  wishlistCount,
  isHydrated,
  onToggleWishlistOnly,
}: FilterBarProps) {
  const prefersReducedMotion = useReducedMotion();

  const tabs = [
    { id: "all", label: "All" },
    ...categories.map((c) => ({
      id: c.id,
      label: SHORT_LABELS[c.id] ?? c.shortName,
    })),
  ];

  return (
    <div className="sticky top-16 z-30 border-y border-[#E4DDD3] bg-[#FAF7F2]/95 backdrop-blur-md sm:top-[72px]">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-6 py-4 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
        {/* Horizontal Text Category Tabs with Animated Underline */}
        <div
          className="no-scrollbar flex items-center gap-6 overflow-x-auto pb-1 lg:pb-0"
          role="tablist"
          aria-label="Filter collections by category"
        >
          {tabs.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(tab.id)}
                className={`relative shrink-0 pb-1.5 text-xs font-medium uppercase tracking-[0.16em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                  active
                    ? "text-[#111111]"
                    : "text-[#525252] hover:text-[#111111]"
                }`}
              >
                <span>{tab.label}</span>
                {active && (
                  <motion.span
                    layoutId={
                      prefersReducedMotion
                        ? undefined
                        : "collections-filter-underline"
                    }
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#111111]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Compact Right Controls: Brand, Material, Sort, Wishlist */}
        <div className="flex shrink-0 flex-wrap items-center gap-4 border-t border-[#E4DDD3] pt-3 lg:border-t-0 lg:pt-0">
          <select
            aria-label="Filter by brand line"
            value={selectedBrand}
            onChange={(e) => onBrandChange(e.target.value)}
            className="border-b border-[#E4DDD3] bg-transparent py-1 pr-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] focus:border-[#111111] focus:outline-none"
          >
            <option value="all">Brand: All</option>
            <option value="JeelFlow">Brand: JeelFlow</option>
            <option value="Waterzone">Brand: Waterzone</option>
          </select>

          <select
            aria-label="Filter by material"
            value={selectedMaterial}
            onChange={(e) => onMaterialChange(e.target.value)}
            className="border-b border-[#E4DDD3] bg-transparent py-1 pr-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] focus:border-[#111111] focus:outline-none"
          >
            <option value="all">Material: All</option>
            {materials.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="border-b border-[#E4DDD3] bg-transparent py-1 pr-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] focus:border-[#111111] focus:outline-none"
          >
            <option value="featured">Sort: Curated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Title: A–Z</option>
          </select>

          <button
            type="button"
            onClick={onToggleWishlistOnly}
            aria-pressed={wishlistOnly}
            className={`inline-flex items-center gap-1.5 border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] transition ${
              wishlistOnly
                ? "border-[#111111] bg-[#111111] text-[#F4EFE8]"
                : "border-[#E4DDD3] bg-white text-[#111111] hover:border-[#111111]"
            }`}
          >
            <Heart
              className={`h-3 w-3 ${
                wishlistOnly ? "fill-[#B08D57] text-[#B08D57]" : ""
              }`}
            />
            <span className="tabular-nums">
              {isHydrated ? wishlistCount : 0}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
