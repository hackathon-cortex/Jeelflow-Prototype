import React from "react";
import type { Metadata } from "next";
import { getAllProducts } from "@/lib/catalogue";
import { WishlistClient } from "@/components/WishlistClient";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Saved JeelFlow & Waterzone piping, brass, and pump selections.",
};

export const dynamic = "force-dynamic";

export default async function WishlistPage() {
  const products = await getAllProducts();
  return <WishlistClient products={products} />;
}
