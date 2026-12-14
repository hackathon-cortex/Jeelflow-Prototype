"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpDown,
  SlidersHorizontal,
  Scale,
  Heart,
  X,
  Check,
  ShieldCheck,
} from "lucide-react";
import { CategoryId, ProductCategory, ProductDTO } from "@/types";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ProductGrid } from "@/components/ProductGrid";
import { SearchBar } from "@/components/SearchBar";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { formatINR } from "@/lib/pricing";
import { getEffectiveDealerPrice } from "@/lib/tiers";

type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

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
  const { wishlistIds, compareIds, toggleCompare, clearCompare, addToCart } =
    useCart();

  const validCategoryIds = useMemo(
    () => new Set(categories.map((c) => c.id)),
    [categories]
  );

  const rawCategory = searchParams.get("category") ?? "all";
  const mappedCategory =
    rawCategory === "brass-fittings" ? "brass-ptmt-fittings" : rawCategory;
  const selectedCategory: CategoryId | "all" = validCategoryIds.has(mappedCategory)
    ? (mappedCategory as CategoryId)
    : "all";

  const searchQuery = searchParams.get("q") ?? "";
  const wishlistOnly = searchParams.get("wishlist") === "1";

  const [selectedMaterial, setSelectedMaterial] = useState<string>("all");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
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
    setMobileFilterOpen(false);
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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0980ae]">
          JeelFlow &amp; Waterzone Industrial Catalogue
        </p>
        <div className="mt-1 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              {wishlistOnly
                ? "Saved Wishlist Products"
                : activeCategoryObj
                ? activeCategoryObj.name
                : "Pipes, Fittings, Brass Valves & Pumps"}
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              {activeCategoryObj
                ? activeCategoryObj.description
                : "Browse the complete JeelFlow portfolio across 7 industrial, agricultural, and plumbing lines with multi-size SKU variants."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 sm:inline-flex">
              <ShieldCheck className="h-4 w-4 text-[#0da0d8]" />
              <span>ISO 9001:2015 • GST Invoicing</span>
            </span>
            <button
              type="button"
              onClick={() => updateUrlParams(selectedCategory, searchQuery, !wishlistOnly)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold transition ${
                wishlistOnly
                  ? "border-rose-300 bg-rose-50 text-rose-700"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${wishlistOnly ? "fill-rose-500" : ""}`} />
              Wishlist ({wishlistIds.length})
            </button>
            {compareIds.length > 0 && (
              <button
                type="button"
                onClick={() => setCompareModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#08111d] px-3 py-2 text-xs font-bold text-white hover:bg-slate-800"
              >
                <Scale className="h-3.5 w-3.5 text-[#0da0d8]" />
                Compare ({compareIds.length}/3)
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#0da0d8]" />
            Filters
          </button>
          <div className="w-full max-w-md">
            <SearchBar
              value={searchQuery}
              onSearchChange={handleSearchChange}
              navigateOnSubmit={false}
              placeholder="Search name, SKU (e.g. JF-COL), ASTM/IS..."
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
          <span className="text-xs font-medium text-slate-500">
            Showing <strong className="text-slate-900">{filteredProducts.length}</strong>{" "}
            of {products.length} products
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
        {/* Sidebar Filters */}
        <aside
          className={`lg:col-span-3 ${
            mobileFilterOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div className="sticky top-24 space-y-4">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
              countsByCategory={countsByCategory}
              totalCount={products.length}
            />

            {/* Brand & Material Facet Card */}
            <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Brand Line
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["all", "JeelFlow", "Waterzone"].map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setSelectedBrand(brand)}
                      className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition ${
                        selectedBrand === brand
                          ? "border-[#0da0d8] bg-[#e6f6fc] text-[#0980ae]"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {brand === "all" ? "All Lines" : brand}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Material
                </h3>
                <select
                  aria-label="Filter by material"
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                  className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-[#0da0d8] focus:outline-none"
                >
                  <option value="all">All Materials</option>
                  {materials.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>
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

      {/* Floating Compare Tray */}
      {compareProducts.length > 0 && (
        <div
          id="compare"
          className="fixed bottom-4 right-4 z-40 hidden items-center gap-3 rounded-lg border border-slate-700 bg-[#08111d] px-4 py-3 text-white shadow-2xl md:flex"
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
                className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-1 text-[11px]"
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
            className="rounded-md bg-[#0da0d8] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0980ae]"
          >
            Compare Now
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

      {/* Side-by-Side Comparison Modal */}
      {compareModalOpen && compareProducts.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Product comparison"
        >
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-2xl">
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
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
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
                          <div className="flex h-20 w-24 items-center justify-center rounded-md border border-slate-200 bg-slate-50 p-2">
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
                          className="inline-flex items-center gap-1 rounded-md bg-[#0da0d8] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0980ae]"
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
