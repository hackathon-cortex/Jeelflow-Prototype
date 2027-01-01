import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getAllCategories, getAllProducts } from "@/lib/catalogue";
import { ProductsCatalogueClient } from "@/components/ProductsCatalogueClient";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore JeelFlow & Waterzone uPVC, cPVC, SWR, HDPE, Column pipes, Forged Brass & PTMT fittings, Submersible pumps, and FRP covers.",
};

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const [categories, products] = await Promise.all([
    getAllCategories(),
    getAllProducts(),
  ]);

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-500 sm:px-6 lg:px-8">
          Loading JeelFlow product catalogue...
        </div>
      }
    >
      <ProductsCatalogueClient categories={categories} products={products} />
    </Suspense>
  );
}
