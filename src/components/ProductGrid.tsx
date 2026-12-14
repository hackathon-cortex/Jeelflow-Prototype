import React from "react";
import { PackageSearch } from "lucide-react";
import { ProductDTO } from "@/types";
import { ProductCard } from "@/components/ProductCard";

interface ProductGridProps {
  products: ProductDTO[];
  onResetFilters?: () => void;
}

export function ProductGrid({ products, onResetFilters }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
        <PackageSearch className="h-10 w-10 text-slate-400" />
        <h3 className="mt-3 text-base font-bold text-slate-900">
          No matching products found
        </h3>
        <p className="mt-1 max-w-md text-sm text-slate-600">
          Try clearing your search term, material filter, or switching to another
          JeelFlow product category.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 rounded-xl bg-[#0da0d8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0980ae]"
          >
            Show All Products
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
