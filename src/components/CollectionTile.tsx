import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { ProductCategory } from "@/types";

interface CollectionTileProps {
  category: ProductCategory;
  index: number;
  size?: "large" | "medium";
  className?: string;
}

export function CollectionTile({
  category,
  index,
  size = "medium",
  className = "",
}: CollectionTileProps) {
  const indexCode = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/products?category=${category.id}`}
      className={`group flex flex-col border border-[#E4DDD3] bg-white transition-colors duration-300 hover:border-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${className}`}
    >
      {/* Editorial Image Stage */}
      <div
        className={`relative overflow-hidden bg-[#F0E9DF] ${
          size === "large" ? "h-72 sm:h-96" : "h-64 sm:h-72"
        }`}
      >
        <span className="absolute left-5 top-5 z-10 font-display text-3xl font-semibold tracking-tight tabular-nums text-[#141413]/20 transition-colors duration-300 group-hover:text-[#9A7442] sm:text-4xl">
          {indexCode}
        </span>

        <div className="flex h-full w-full items-center justify-center p-10 sm:p-14">
          <Image
            src={category.image}
            alt={category.name}
            width={340}
            height={280}
            sizes={
              size === "large"
                ? "(max-width: 1024px) 100vw, 55vw"
                : "(max-width: 640px) 100vw, 33vw"
            }
            className="max-h-full w-auto object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>

        {/* Standards Revealed Strictly on Hover */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 border-t border-[#E4DDD3] bg-[#FAF7F2]/95 px-5 py-2.5 opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="truncate text-[10px] font-medium uppercase tracking-[0.18em] text-[#8D6E3F]">
            {category.standards}
          </p>
        </div>
      </div>

      {/* Hairline Footer Caption */}
      <div className="flex items-center justify-between gap-4 border-t border-[#E4DDD3] px-5 py-4 sm:px-6 sm:py-5">
        <div className="min-w-0">
          <h3 className="truncate font-display text-base font-medium text-[#111111] transition-colors group-hover:text-[#8D6E3F] sm:text-lg">
            {category.name}
          </h3>
          <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#525252] transition-colors group-hover:text-[#111111]">
            View collection{" "}
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </p>
        </div>
      </div>
    </Link>
  );
}
