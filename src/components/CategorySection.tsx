import React from "react";
import type { ProductCategory } from "@/types";
import { SectionHeading } from "@/components/SectionHeading";
import { CollectionTile } from "@/components/CollectionTile";
import { Reveal } from "@/components/Reveal";

interface CategorySectionProps {
  categories: ProductCategory[];
}

const GRID_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-6",
  "lg:col-span-6",
];

export function CategorySection({ categories }: CategorySectionProps) {
  return (
    <section className="border-b border-[#E4DDD3] bg-[#FAF7F2] py-28 lg:py-36">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="01 — Curated Architecture"
            title="Featured Collections"
            subtitle="Seven engineered fluid-transport systems manufactured under JeelFlow and Waterzone standards."
            actionLabel="All Collections"
            actionHref="/products"
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {categories.map((category, index) => (
            <Reveal
              key={category.id}
              delay={Math.min(index * 0.05, 0.25)}
              className={GRID_SPANS[index] ?? "lg:col-span-4"}
            >
              <CollectionTile
                category={category}
                index={index}
                size={index <= 1 || index >= 5 ? "large" : "medium"}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
