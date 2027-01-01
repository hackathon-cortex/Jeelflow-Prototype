import React from "react";
import Link from "next/link";
import Image from "next/image";
import { COMPANY_INFO } from "@/data/company";
import { getAllCategories, getAllProducts } from "@/lib/catalogue";
import { formatINR } from "@/lib/pricing";
import { Hero } from "@/components/Hero";
import { CategorySection } from "@/components/CategorySection";
import { StudioSection } from "@/components/StudioSection";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, allProducts] = await Promise.all([
    getAllCategories(),
    getAllProducts(),
  ]);

  // Curate 3 contrasting architectural objects for Editorial Product Showcase
  const showcaseSlugs = [
    "brass-ball-valve-heavy",
    "cpvc-hot-cold-sdr11-pipe",
    "v4-borewell-submersible-pumpset",
  ];
  const showcaseProducts = showcaseSlugs
    .map((slug) => allProducts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const fallbackShowcase =
    showcaseProducts.length >= 3
      ? showcaseProducts
      : allProducts.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="bg-[#FAF8F4]">
      {/* 1. Full-Viewport Architectural Faucet Hero + JEELFLOW Wordmark */}
      <Hero />

      {/* 2. Manifesto Strip + Typographic Plant Metrics */}
      <section className="border-b border-[#E4DDD3] bg-[#FAF8F4] py-28 lg:py-36">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#866534]">
              Manifesto — {COMPANY_INFO.brandName}
            </p>
            <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#141413] sm:text-6xl lg:text-7xl">
              Water, engineered as craft.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-16 grid grid-cols-2 divide-y divide-[#E4DDD3] border-y border-[#E4DDD3] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              <div className="py-6 sm:pr-8">
                <p className="font-display text-2xl font-semibold text-[#141413] sm:text-3xl">
                  Since {COMPANY_INFO.foundedYear}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#57524B]">
                  Rajkot Manufacturing
                </p>
              </div>
              <div className="py-6 pl-6 sm:px-8">
                <p className="font-display text-2xl font-semibold text-[#141413] sm:text-3xl">
                  {COMPANY_INFO.factoryArea}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#57524B]">
                  Integrated Plant
                </p>
              </div>
              <div className="py-6 sm:px-8">
                <p className="font-display text-2xl font-semibold text-[#141413] sm:text-3xl">
                  6,000+ MT
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#57524B]">
                  Annual Capacity
                </p>
              </div>
              <div className="py-6 pl-6 sm:pl-8">
                <p className="font-display text-2xl font-semibold text-[#866534] sm:text-3xl">
                  ISO 9001
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#57524B]">
                  2015 Quality System
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Featured Collections (01–07 Asymmetric Grid) */}
      <CategorySection categories={categories} />

      {/* 4. Editorial Product Showcase (3 Full-Width Alternating Rows) */}
      <section className="border-b border-[#E4DDD3] bg-[#FAF8F4] py-28 lg:py-36">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="02 — Selected Objects"
              title="Editorial Product Study"
              subtitle="Industrial piping, forged brass transitions, and borewell pumps presented at architectural scale."
              actionLabel={`Explore All ${allProducts.length}`}
              actionHref="/products"
            />
          </Reveal>

          <div className="mt-16 divide-y divide-[#E4DDD3]">
            {fallbackShowcase.map((product, index) => {
              const reversed = index % 2 === 1;
              const startingPrice = product.variants[0]?.demoPrice ?? 0;

              return (
                <Reveal
                  key={product.id}
                  delay={0.05}
                  className="grid grid-cols-1 items-center gap-10 py-14 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-16 lg:py-20"
                >
                  {/* Large Image Block */}
                  <div
                    className={`lg:col-span-7 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      className="group relative flex aspect-[16/10] items-center justify-center overflow-hidden border border-[#E4DDD3] bg-[#F0E9DF] p-10 sm:p-16 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
                    >
                      <span className="pointer-events-none absolute left-5 top-5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#866534]">
                        Study {String(index + 1).padStart(2, "0")}
                      </span>
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={540}
                        height={400}
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="max-h-full w-auto object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </Link>
                  </div>

                  {/* Editorial Text Block */}
                  <div
                    className={`lg:col-span-5 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
                      {String(index + 1).padStart(2, "0")} · {product.categoryName}
                    </p>
                    <h3 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[#111111] sm:text-4xl">
                      {product.name}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-base">
                      {product.shortDescription}
                    </p>
                    <p className="mt-6 font-display text-xl font-medium tabular-nums text-[#111111]">
                      From {formatINR(startingPrice)}
                    </p>
                    <div className="mt-8">
                      <Link
                        href={`/products/${product.slug}`}
                        className="group inline-flex items-center gap-3 border border-[#111111] bg-[#111111] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#F4EFE8] transition hover:bg-transparent hover:text-[#111111]"
                      >
                        <span>Discover</span>
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Studio Teaser (About + Infrastructure + Quality Merged) */}
      <StudioSection variant="teaser" />
    </div>
  );
}
