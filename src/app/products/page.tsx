import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsCatalogueClient } from "@/components/ProductsCatalogueClient";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description:
    "Browse JeelFlow uPVC, cPVC, SWR, HDPE, Agricultural pipes & fittings, and Brass valves with demo pricing.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-500 sm:px-6 lg:px-8">
          Loading JeelFlow product catalogue...
        </div>
      }
    >
      <ProductsCatalogueClient />
    </Suspense>
  );
}
