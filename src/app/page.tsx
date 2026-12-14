import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { getAllCategories, getAllProducts } from "@/lib/catalogue";
import { ProductGrid } from "@/components/ProductGrid";
import { SearchBar } from "@/components/SearchBar";

const STANDARDS_LINKS = [
  { code: "ASTM D-1785", label: "uPVC SCH 40 & 80", category: "upvc-pipes-fittings" },
  { code: "ASTM D-2846", label: "cPVC Hot & Cold", category: "cpvc-pipes-fittings" },
  { code: "IS 14735", label: "SWR Ring-Fit", category: "swr-systems" },
  { code: "IS 4984", label: "HDPE PE-80", category: "hdpe-pipes" },
  { code: "IS 4985", label: "Agriculture PVC", category: "agricultural-pipes-fittings" },
  { code: "BSP FORGED", label: "Brass & PTMT", category: "brass-ptmt-fittings" },
];

const ENGINEERING_PILLARS = [
  {
    num: "01",
    title: "Virgin Lead-Free Compounds",
    detail:
      "Extruded from food-grade uPVC, cPVC, and PE-80 resins for zero contamination and long-term structural stability.",
  },
  {
    num: "02",
    title: "Precision Dimensional Tolerances",
    detail:
      "Every pipe and fitting is calibrated for watertight socket fusion or elastomeric ring-fit sealing under high surge pressure.",
  },
  {
    num: "03",
    title: "Direct Factory & B2B Tier Pricing",
    detail:
      "Transparent ex-works pricing with automated 18% GST invoicing, dealer slab discounts, and direct dispatch from our Rajkot campus.",
  },
  {
    num: "04",
    title: "Instant Razorpay Online Settlement",
    detail:
      "Complete orders securely via UPI, corporate Credit/Debit Cards, or Net Banking with server-verified order confirmation.",
  },
];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, allProducts] = await Promise.all([
    getAllCategories(),
    getAllProducts(),
  ]);

  const featuredProducts = allProducts.filter((p) => p.featured).slice(0, 6);

  return (
    <div>
      {/* Classic Industrial Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#08111d] bg-engineering-grid text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#0da0d8] pl-3 text-xs font-bold uppercase tracking-widest text-[#7ad4f7]">
              {COMPANY_INFO.legalName} • Est. {COMPANY_INFO.foundedYear}
            </div>

            <h1 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Engineered Piping Systems,{" "}
              <span className="text-[#0da0d8]">Direct from Factory.</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Precision uPVC, cPVC, SWR drainage, HDPE pressure lines, column
              pipes, forged brass &amp; PTMT valves, and submersible pumping
              solutions — engineered in Rajkot for direct retail and B2B
              ordering.
            </p>

            <div className="mt-7 max-w-xl">
              <SearchBar placeholder="Search pipes, fittings, sizes, or SKU (e.g. SCH 80, SDR 11, Brass)..." />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-md bg-[#0da0d8] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0980ae]"
              >
                Explore Full Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?category=brass-ptmt-fittings"
                className="inline-flex items-center gap-2 rounded-md border border-slate-600 bg-transparent px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-400 hover:bg-white/5 hover:text-white"
              >
                Brass &amp; PTMT Valves
              </Link>
            </div>
          </div>

          {/* Layered Architectural Photo Composition */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-slate-700/90 bg-[#0d192b] shadow-2xl">
              <div className="relative h-64 w-full sm:h-72">
                <Image
                  src="/images/jeelflow/hero-pipes-1.jpg"
                  alt="JeelFlow Industrial Piping Systems"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08111d] via-[#08111d]/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#0da0d8]">
                      {COMPANY_INFO.certification}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Rajkot Manufacturing Works
                    </p>
                  </div>
                  <span className="border border-white/25 bg-[#08111d]/80 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-200">
                    6,000 MT / YR
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-slate-800 border-t border-slate-800 bg-[#0b1524] px-4 py-3.5 text-center">
                <div>
                  <p className="font-mono text-sm font-bold text-white">
                    {COMPANY_INFO.foundedYear}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">Since</p>
                </div>
                <div>
                  <p className="font-mono text-sm font-bold text-white">
                    {COMPANY_INFO.factoryArea}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">Campus</p>
                </div>
                <div>
                  <p className="font-mono text-sm font-bold text-[#0da0d8]">
                    {allProducts.length} Lines
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">Online Store</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Classic Engineering Standards Index Bar */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-x divide-y divide-slate-200 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
            {STANDARDS_LINKS.map((item) => (
              <Link
                key={item.code}
                href={`/products?category=${item.category}`}
                className="group flex flex-col justify-center px-3 py-3.5 transition hover:bg-white"
              >
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#0980ae]">
                  {item.code}
                </span>
                <span className="mt-0.5 flex items-center justify-between text-xs font-semibold text-slate-800 group-hover:text-[#0da0d8]">
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Numbered Product Categories Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#0980ae]">
              Product Architecture
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Shop by Piping &amp; Pumping System
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0980ae] hover:underline"
          >
            View Complete Catalogue
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, idx) => (
            <Link
              key={category.id}
              href={`/products?category=${category.id}`}
              className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:border-[#0da0d8] hover:shadow-md"
            >
              <div className="relative flex h-48 items-center justify-center border-b border-slate-100 bg-slate-50 p-5">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={150}
                  height={130}
                  className="max-h-36 w-auto object-contain transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 font-mono text-xs font-bold text-slate-400">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0980ae]">
                  {category.standards}
                </span>
                <h3 className="mt-1 text-lg font-bold text-slate-900 group-hover:text-[#0980ae]">
                  {category.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {category.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold text-slate-900 group-hover:text-[#0980ae]">
                  <span>Browse {category.shortName}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="border-y border-slate-200 bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0980ae]">
                Direct &amp; B2B Selection
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                Featured Pipes, Valves &amp; Pumps
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0980ae] hover:underline"
            >
              Browse All {allProducts.length} Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8">
            <ProductGrid products={featuredProducts} />
          </div>
        </div>
      </section>

      {/* Classic Editorial Manufacturing & Quality Split */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between overflow-hidden rounded-lg border border-slate-200 bg-[#08111d] text-white lg:col-span-5">
            <div className="relative h-64 flex-1 sm:h-80">
              <Image
                src="/images/jeelflow/hero-pipes-2.jpg"
                alt="JeelFlow Pipe Manufacturing & Stockyard"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08111d] via-transparent to-transparent" />
            </div>
            <div className="border-t border-slate-800 p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0da0d8]">
                <ShieldCheck className="h-4 w-4" />
                World of Fittings
              </div>
              <h3 className="mt-2 text-xl font-bold text-white">
                Built in Rajkot for Residential, Agricultural &amp; Industrial Networks
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Spread across {COMPANY_INFO.factoryArea}, R. K. Irrigation Systems
                Limited combines precision extrusion with stringent pressure and
                dimensional inspection before every dispatch.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0980ae]">
                Why Buy Direct
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                Industrial Reliability, Streamlined Online Checkout
              </h2>
            </div>

            <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
              {ENGINEERING_PILLARS.map((pillar) => (
                <div
                  key={pillar.num}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-start"
                >
                  <span className="font-mono text-xs font-bold text-[#0980ae] sm:col-span-1 sm:pt-1">
                    {pillar.num}
                  </span>
                  <div className="sm:col-span-11">
                    <h3 className="text-base font-bold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 px-5 py-4">
              <div className="text-sm text-slate-700">
                Ready to place a direct factory order?{" "}
                <strong className="text-slate-900">
                  Free shipping on orders above ₹5,000.
                </strong>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-md bg-[#08111d] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#0980ae]"
              >
                Order Online
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
