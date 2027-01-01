"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Scale, X, Check } from "lucide-react";
import type { ProductCategory, ProductDTO } from "@/types";
import { ProductGrid } from "@/components/ProductGrid";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar, type SortOption } from "@/components/FilterBar";
import { useCart } from "@/context/CartContext";
import { useTierPreview } from "@/context/TierPreviewContext";
import { formatINR } from "@/lib/pricing";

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
  const { getDisplayPrice } = useTierPreview();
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
    <div className="bg-[#FAF8F4] pb-28">
      {/* Editorial Title Band */}
      <div className="mx-auto max-w-[1360px] px-6 pb-12 pt-14 sm:px-10 sm:pt-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
          {wishlistOnly
            ? "Saved Selection"
            : activeCategoryObj
            ? activeCategoryObj.standards
            : "JeelFlow & Waterzone Archive"}
        </p>

        <div className="mt-4 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="flex items-baseline gap-4 sm:gap-6">
            <h1 className="font-display text-5xl font-semibold tracking-[-0.03em] text-[#111111] sm:text-7xl lg:text-8xl">
              {wishlistOnly
                ? "Wishlist"
                : activeCategoryObj
                ? activeCategoryObj.shortName
                : "Collections"}
            </h1>
            <span className="font-display text-2xl font-medium tabular-nums text-[#B08D57] sm:text-4xl">
              {String(filteredProducts.length).padStart(2, "0")}
            </span>
          </div>

          <div className="w-full md:w-72">
            <SearchBar
              value={searchQuery}
              onSearchChange={handleSearchChange}
              navigateOnSubmit={false}
              placeholder="Search ASTM, IS, size, product..."
            />
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#525252] sm:text-base">
          {activeCategoryObj
            ? activeCategoryObj.description
            : "Architectural fluid-transport assemblies across uPVC, cPVC, SWR drainage, HDPE, agricultural column piping, forged brass fittings, and submersible pumping systems."}
        </p>
      </div>

      {/* Sticky Horizontal Text Filter Bar */}
      <FilterBar
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        selectedBrand={selectedBrand}
        onBrandChange={setSelectedBrand}
        selectedMaterial={selectedMaterial}
        onMaterialChange={setSelectedMaterial}
        materials={materials}
        sortBy={sortBy}
        onSortChange={setSortBy}
        wishlistOnly={wishlistOnly}
        wishlistCount={wishlistIds.length}
        isHydrated={isHydrated}
        onToggleWishlistOnly={() =>
          updateUrlParams(selectedCategory, searchQuery, !wishlistOnly)
        }
      />

      {/* Editorial Product Gallery Grid */}
      <div className="mx-auto mt-12 max-w-[1360px] px-6 sm:mt-16 sm:px-10">
        <ProductGrid
          products={filteredProducts}
          onResetFilters={handleResetFilters}
          alternating={true}
          columns={4}
        />
      </div>

      {/* Floating Compare Bar */}
      {isHydrated && compareProducts.length > 0 && (
        <div
          id="compare"
          className="fixed bottom-5 right-5 z-40 hidden items-center gap-4 border border-[#111111] bg-[#111111] px-5 py-3 text-[#F4EFE8] md:flex"
        >
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em]">
            <Scale className="h-3.5 w-3.5 text-[#B08D57]" />
            <span>Compare ({compareProducts.length}/3)</span>
          </div>
          <div className="flex items-center gap-2">
            {compareProducts.map((cp) => (
              <span
                key={cp.id}
                className="inline-flex items-center gap-1.5 border border-white/15 px-2.5 py-1 text-[11px]"
              >
                <span className="max-w-[110px] truncate">{cp.name}</span>
                <button
                  type="button"
                  onClick={() => toggleCompare(cp.id, cp.name)}
                  aria-label={`Remove ${cp.name} from compare`}
                  className="text-white/60 hover:text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setCompareModalOpen(true)}
            className="bg-[#B08D57] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111] transition hover:bg-white"
          >
            Inspect
          </button>
          <button
            type="button"
            onClick={clearCompare}
            className="text-[11px] uppercase tracking-[0.14em] text-white/60 hover:text-white"
          >
            Clear
          </button>
        </div>
      )}

      {/* Side-by-Side Comparison Modal (no SKUs shown here) */}
      {compareModalOpen && compareProducts.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Product comparison"
        >
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#E4DDD3] bg-white">
            <div className="flex items-center justify-between border-b border-[#E4DDD3] px-6 py-5">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
                  Technical Comparison
                </p>
                <h2 className="mt-1 font-display text-xl font-medium text-[#111111]">
                  Comparing {compareProducts.length} Assemblies
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCompareModalOpen(false)}
                aria-label="Close comparison"
                className="p-2 text-[#525252] hover:text-[#111111]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-x-auto p-6">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E4DDD3]">
                    <th className="w-40 py-3 pr-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[#525252]">
                      Attribute
                    </th>
                    {compareProducts.map((p) => (
                      <th key={p.id} className="px-4 py-3 align-top">
                        <div className="flex flex-col items-start gap-3">
                          <div className="flex h-24 w-28 items-center justify-center bg-[#F0E9DF] p-3">
                            <Image
                              src={p.image}
                              alt={p.name}
                              width={84}
                              height={72}
                              className="max-h-16 w-auto object-contain mix-blend-multiply"
                            />
                          </div>
                          <Link
                            href={`/products/${p.slug}`}
                            onClick={() => setCompareModalOpen(false)}
                            className="font-display text-sm font-medium text-[#111111] hover:text-[#8D6E3F]"
                          >
                            {p.name}
                          </Link>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4DDD3] text-xs">
                  <tr>
                    <td className="py-3.5 pr-4 font-medium uppercase tracking-wider text-[#525252]">
                      Rate
                    </td>
                    {compareProducts.map((p) => (
                      <td
                        key={p.id}
                        className="px-4 py-3.5 font-semibold tabular-nums text-[#111111]"
                      >
                        {formatINR(getDisplayPrice(p.variants[0]?.demoPrice ?? 0))}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium uppercase tracking-wider text-[#525252]">
                      Collection
                    </td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="px-4 py-3.5 text-[#111111]">
                        {p.categoryName}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium uppercase tracking-wider text-[#525252]">
                      Standard
                    </td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="px-4 py-3.5 text-[#111111]">
                        {p.standardRef ?? "—"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium uppercase tracking-wider text-[#525252]">
                      Material
                    </td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="px-4 py-3.5 text-[#111111]">
                        {p.material ?? "—"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium uppercase tracking-wider text-[#525252]">
                      Sizes
                    </td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="px-4 py-3.5 text-[#525252]">
                        {p.variants.map((v) => v.sizeLabel).join(", ")}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium uppercase tracking-wider text-[#525252]">
                      Action
                    </td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => addToCart(p, p.variants[0], 1)}
                          className="inline-flex items-center gap-1.5 bg-[#111111] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F4EFE8] transition hover:bg-[#B08D57] hover:text-[#111111]"
                        >
                          <Check className="h-3 w-3" />
                          Add to Cart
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
