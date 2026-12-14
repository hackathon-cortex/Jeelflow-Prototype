"use client";

import React from "react";
import { CategoryId, ProductCategory } from "@/types";

interface CategoryFilterProps {
  categories: ProductCategory[];
  selectedCategory: CategoryId | "all";
  onSelectCategory: (category: CategoryId | "all") => void;
  countsByCategory: Record<string, number>;
  totalCount: number;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  countsByCategory,
  totalCount,
}: CategoryFilterProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
          Categories
        </h2>
        {selectedCategory !== "all" && (
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className="text-xs font-semibold text-[#0da0d8] hover:underline"
          >
            Reset
          </button>
        )}
      </div>

      <div className="flex flex-col gap-1" role="radiogroup" aria-label="Filter by product category">
        <button
          type="button"
          onClick={() => onSelectCategory("all")}
          className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
            selectedCategory === "all"
              ? "bg-[#0da0d8] font-semibold text-white"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <span>All Products</span>
          <span
            className={`rounded-full px-2 py-0.5 text-xs ${
              selectedCategory === "all"
                ? "bg-white/20 text-white"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {totalCount}
          </span>
        </button>

        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                isSelected
                  ? "bg-[#0da0d8] font-semibold text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <span className="pr-2">{cat.name}</span>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-xs ${
                  isSelected
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {countsByCategory[cat.id] ?? 0}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
