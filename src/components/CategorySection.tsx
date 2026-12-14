import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ProductCategory } from "@/types";

interface CategorySectionProps {
  categories: ProductCategory[];
}

export function CategorySection({ categories }: CategorySectionProps) {
  return (
    <section className="border-b border-slate-200/70 bg-[#eef6fb] py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#0da0d8]">
            Product Lines
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Shop by Piping &amp; Pumping Category
          </h2>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0da0d8] transition hover:text-[#0980ae]"
        >
          View Full Catalogue
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* 4-column desktop flex-wrap grid so the last row centers with zero empty gap */}
      <div className="mt-12 flex flex-wrap justify-center gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/products?category=${category.id}`}
            className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1.5 hover:border-[#0da0d8]/50 hover:shadow-[0_16px_36px_rgba(15,23,42,0.08)] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
          >
            {/* Soft Tinted Image Area */}
            <div className="relative flex h-44 items-center justify-center bg-[#f3f9fc] p-6">
              <Image
                src={category.image}
                alt={category.name}
                width={150}
                height={130}
                className="max-h-32 w-auto object-contain transition duration-300 group-hover:scale-105"
              />
              {/* Standards shown only on hover */}
              <span className="pointer-events-none absolute bottom-3 left-4 right-4 translate-y-1 truncate rounded-full bg-white/95 px-2.5 py-1 text-center text-[10px] font-bold uppercase tracking-wider text-[#0980ae] opacity-0 shadow-xs backdrop-blur-xs transition duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                {category.standards}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 px-5 py-4">
              <h3 className="text-sm font-bold leading-snug text-slate-900 transition group-hover:text-[#0980ae]">
                {category.name}
              </h3>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition group-hover:bg-[#0da0d8] group-hover:text-white">
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
      </div>
    </section>
  );
}
