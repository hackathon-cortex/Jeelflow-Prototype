"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpDown, SlidersHorizontal, ShieldCheck } from "lucide-react";
import { CategoryId } from "@/types";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ProductGrid } from "@/components/ProductGrid";
import { SearchBar } from "@/components/SearchBar";

type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

const VALID_CATEGORIES = new Set<string>(PRODUCT_CATEGORIES.map((c) => c.id));

export function ProductsCatalogueClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const paramCategory = searchParams.get("category") ?? "all";
  const selectedCategory: CategoryId | "all" = VALID_CATEGORIES.has(paramCategory)
    ? (paramCategory as CategoryId)
    : "all";
  const searchQuery = searchParams.get("q") ?? "";

  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const countsByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of PRODUCTS) {
      counts[p.categoryId] = (counts[p.categoryId] ?? 0) + 1;
    }
    return counts;
  }, []);

  const updateUrlParams = (nextCat: CategoryId | "all", nextQ: string) => {
    const params = new URLSearchParams();
    if (nextCat !== "all") params.set("category", nextCat);
    if (nextQ.trim()) params.set("q", nextQ.trim());
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const handleSelectCategory = (cat: CategoryId | "all") => {
    updateUrlParams(cat, searchQuery);
    setMobileFilterOpen(false);
  };

  const handleSearchChange = (q: string) => {
    updateUrlParams(selectedCategory, q);
  };

  const handleResetFilters = () => {
    setSortBy("featured");
    router.replace("/products", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== "all" && p.categoryId !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        (p.standardRef?.toLowerCase().includes(q) ?? false)
      );
    });

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.demoPrice - b.demoPrice);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.demoPrice - a.demoPrice);
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "featured":
      default:
        sorted.sort(
          (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
        );
        break;
    }
    return sorted;
  }, [selectedCategory, searchQuery, sortBy]);

  const activeCategoryObj =
    selectedCategory === "all"
      ? null
      : PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0980ae]">
          JeelFlow Industrial Catalogue
        </p>
        <div className="mt-1 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              {activeCategoryObj
                ? activeCategoryObj.name
                : "All Pipes, Fittings & Valves"}
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              {activeCategoryObj
                ? activeCategoryObj.description
                : "Browse JeelFlow piping systems, fittings, agricultural pipes, and forged brass components."}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-700">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#0da0d8]" />
            <span>
              <strong>ISO 9001:2015 Certified</strong> • GST Invoice Included
            </span>
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#0da0d8]" />
            Categories
          </button>
          <div className="w-full max-w-md">
            <SearchBar
              value={searchQuery}
              onSearchChange={handleSearchChange}
              navigateOnSubmit={false}
              placeholder="Filter by product name, SKU, standard..."
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="text-xs font-medium text-slate-500">
            Showing{" "}
            <strong className="text-slate-900">{filteredProducts.length}</strong>{" "}
            of {PRODUCTS.length} items
          </span>
          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-4 w-4 text-slate-400" />
            <label htmlFor="catalogue-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="catalogue-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 focus:border-[#0da0d8] focus:outline-none focus:ring-2 focus:ring-[#0da0d8]/20"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sidebar Filter */}
        <aside
          className={`lg:col-span-3 ${
            mobileFilterOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div className="sticky top-28 space-y-4">
            <CategoryFilter
              categories={PRODUCT_CATEGORIES}
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
              countsByCategory={countsByCategory}
              totalCount={PRODUCTS.length}
            />
          </div>
        </aside>

        {/* Grid */}
        <div className="lg:col-span-9">
          <ProductGrid
            products={filteredProducts}
            onResetFilters={handleResetFilters}
          />
        </div>
      </div>
    </div>
  );
}
