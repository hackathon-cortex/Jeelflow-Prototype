"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Scale, Heart, X, Check } from "lucide-react";
import { ProductCategory, ProductDTO } from "@/types";
import { ProductGrid } from "@/components/ProductGrid";
import { SearchBar } from "@/components/SearchBar";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { formatINR } from "@/lib/pricing";
import { getEffectiveDealerPrice } from "@/lib/tiers";

type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

const CHIP_LABELS: Record<string, string> = {
  "upvc-pipes-fittings": "uPVC",
  "cpvc-pipes-fittings": "cPVC",
  "swr-systems": "SWR",
  "hdpe-pipes": "HDPE",
  "agricultural-pipes-fittings": "Agricultural & Column",
  "brass-ptmt-fittings": "Brass & PTMT",
  "pumps-civil": "Submersible Pumps & FRP",
};

interface ProductsCatalogueClientProps {
  categories: ProductCategory[];
  products: ProductDTO[];
}

export function ProductsCatalogueClient({
  categories,
  products,
}: ProductsCatalogueClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const {
    wishlistIds,
    compareIds,
    isHydrated,
    toggleCompare,
    clearCompare,
    addToCart,
  } = useCart();

  const validCategoryIds = useMemo(
    () => new Set(categories.map((c) => c.id)),
    [categories]
  );

  const rawCategory = searchParams.get("category") ?? "all";
  const mappedCategory =
    rawCategory === "brass-fittings" ? "brass-ptmt-fittings" : rawCategory;
  const selectedCategory: string = validCategoryIds.has(mappedCategory)
    ? mappedCategory
    : "all";

  const searchQuery = searchParams.get("q") ?? "";
  const wishlistOnly = searchParams.get("wishlist") === "1";

  const [selectedMaterial, setSelectedMaterial] = useState<string>("all");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  const materials = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.material) set.add(p.material);
    });
    return Array.from(set).sort();
  }, [products]);

  const countsByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of products) {
      counts[p.categoryId] = (counts[p.categoryId] ?? 0) + 1;
    }
    return counts;
  }, [products]);

  const updateUrlParams = (
    nextCat: string,
    nextQ: string,
    nextWishlist = wishlistOnly
  ) => {
    const params = new URLSearchParams();
    if (nextCat !== "all") params.set("category", nextCat);
    if (nextQ.trim()) params.set("q", nextQ.trim());
    if (nextWishlist) params.set("wishlist", "1");
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const handleSelectCategory = (cat: string) => {
    updateUrlParams(cat, searchQuery);
  };

  const handleSearchChange = (q: string) => {
    updateUrlParams(selectedCategory, q);
  };

  const handleResetFilters = () => {
    setSelectedMaterial("all");
    setSelectedBrand("all");
    setSortBy("featured");
    router.replace("/products", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (selectedCategory !== "all" && p.categoryId !== selectedCategory) {
        return false;
      }
      if (selectedMaterial !== "all" && p.material !== selectedMaterial) {
        return false;
      }
      if (selectedBrand !== "all" && p.subBrand !== selectedBrand) {
        return false;
      }
      if (wishlistOnly && !wishlistIds.includes(p.id)) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        (p.standardRef?.toLowerCase().includes(q) ?? false) ||
        (p.material?.toLowerCase().includes(q) ?? false) ||
        p.variants.some((v) => v.sku.toLowerCase().includes(q))
      );
    });

    const getMinPrice = (p: ProductDTO) => p.variants[0]?.demoPrice ?? 0;

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => getMinPrice(a) - getMinPrice(b));
        break;
      case "price-desc":
        sorted.sort((a, b) => getMinPrice(b) - getMinPrice(a));
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "featured":
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }
    return sorted;
  }, [
    products,
    selectedCategory,
    selectedMaterial,
    selectedBrand,
    wishlistOnly,
    wishlistIds,
    searchQuery,
    sortBy,
  ]);

  const compareProducts = useMemo(
    () => products.filter((p) => compareIds.includes(p.id)),
    [products, compareIds]
  );

  const activeCategoryObj =
    selectedCategory === "all"
      ? null
      : categories.find((c) => c.id === selectedCategory);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#0da0d8]">
            JeelFlow &amp; Waterzone Catalogue
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {wishlistOnly
              ? "Saved Wishlist Products"
              : activeCategoryObj
              ? activeCategoryObj.name
              : "All Pipes, Fittings, Brass Valves & Pumps"}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            {activeCategoryObj
              ? `${activeCategoryObj.description} (${activeCategoryObj.standards})`
              : "Browse our full range of piping systems, forged brass & PTMT hardware, and submersible pumps."}
          </p>
        </div>

        <div className="w-full md:w-80">
          <SearchBar
            value={searchQuery}
            onSearchChange={handleSearchChange}
            navigateOnSubmit={false}
            placeholder="Search products, ASTM/IS..."
          />
        </div>
      </div>

      {/* Sticky Horizontal Category Chip Bar + Compact Right Dropdowns */}
      <div className="sticky top-[68px] z-30 -mx-4 border-y border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Scrollable Category Chips */}
          <div
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label="Product categories"
          >
            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === "all"
                  ? "bg-[#0f172a] text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              All ({products.length})
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              const label = CHIP_LABELS[cat.id] ?? cat.shortName;
              const count = countsByCategory[cat.id] ?? 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#0f172a] text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {label} ({count})
                </button>
              );
            })}
          </div>

          {/* Right Compact Filter Dropdowns */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <select
              aria-label="Filter by brand line"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#0da0d8] focus:bg-white focus:outline-none"
            >
              <option value="all">Brand: All</option>
              <option value="JeelFlow">JeelFlow</option>
              <option value="Waterzone">Waterzone</option>
            </select>

            <select
              aria-label="Filter by material"
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#0da0d8] focus:bg-white focus:outline-none"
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
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#0da0d8] focus:bg-white focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>

            <button
              type="button"
              onClick={() => updateUrlParams(selectedCategory, searchQuery, !wishlistOnly)}
              className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                wishlistOnly
                  ? "border-rose-300 bg-rose-50 text-rose-700"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${wishlistOnly ? "fill-rose-500" : ""}`} />
              <span>{isHydrated ? wishlistIds.length : 0}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Product Grid */}
      <div className="mt-8">
        <ProductGrid
          products={filteredProducts}
          onResetFilters={handleResetFilters}
        />
      </div>

      {/* Floating Compare Tray */}
      {isHydrated && compareProducts.length > 0 && (
        <div
          id="compare"
          className="fixed bottom-4 right-4 z-40 hidden items-center gap-3 rounded-2xl border border-slate-700 bg-[#0f172a] px-4 py-3 text-white shadow-2xl md:flex"
        >
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-[#0da0d8]" />
            <span className="text-xs font-bold">
              Compare ({compareProducts.length}/3):
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {compareProducts.map((cp) => (
              <span
                key={cp.id}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px]"
              >
                <span className="max-w-[110px] truncate">{cp.name}</span>
                <button
                  type="button"
                  onClick={() => toggleCompare(cp.id, cp.name)}
                  aria-label={`Remove ${cp.name} from compare`}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setCompareModalOpen(true)}
            className="rounded-xl bg-[#0da0d8] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#0980ae]"
          >
            Compare
          </button>
          <button
            type="button"
            onClick={clearCompare}
            className="text-xs text-slate-400 hover:text-white"
          >
            Clear
          </button>
        </div>
      )}

      {/* Side-by-Side Comparison Modal (no SKUs shown here) */}
      {compareModalOpen && compareProducts.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Product comparison"
        >
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Technical &amp; Price Comparison ({compareProducts.length} products)
                </h2>
                <p className="text-xs text-slate-500">
                  Side-by-side comparison of standards, materials, sizes, and starting rates
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCompareModalOpen(false)}
                className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-x-auto p-6">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="w-40 py-3 pr-4 text-xs font-bold uppercase text-slate-500">
                      Attribute
                    </th>
                    {compareProducts.map((p) => (
                      <th key={p.id} className="px-4 py-3 align-top">
                        <div className="flex flex-col items-start gap-2">
                          <div className="flex h-20 w-24 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-2">
                            <Image
                              src={p.image}
                              alt={p.name}
                              width={72}
                              height={64}
                              className="max-h-16 w-auto object-contain"
                            />
                          </div>
                          <Link
                            href={`/products/${p.slug}`}
                            onClick={() => setCompareModalOpen(false)}
                            className="text-sm font-bold text-slate-900 hover:text-[#0da0d8]"
                          >
                            {p.name}
                          </Link>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-600">Starting Rate</td>
                    {compareProducts.map((p) => {
                      const base = p.variants[0]?.demoPrice ?? 0;
                      const eff = getEffectiveDealerPrice(
                        base,
                        user?.role,
                        user?.tierDiscountPct ?? 0
                      );
                      return (
                        <td key={p.id} className="px-4 py-3 font-bold tabular-nums text-[#0980ae]">
                          {formatINR(eff)}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-600">Category</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="px-4 py-3 text-slate-800">
                        {p.categoryName}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-600">Standard</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="px-4 py-3 text-slate-800">
                        {p.standardRef ?? "—"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-600">Material</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="px-4 py-3 text-slate-800">
                        {p.material ?? "—"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-600">Sizes Available</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="px-4 py-3 text-slate-800">
                        {p.variants.map((v) => v.sizeLabel).join(", ")}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-600">Action</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => addToCart(p, p.variants[0], 1)}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#0da0d8] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0980ae]"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Add Starting Variant
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
