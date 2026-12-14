import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Factory,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { getAllCategories, getAllProducts } from "@/lib/catalogue";
import { ProductGrid } from "@/components/ProductGrid";
import { SearchBar } from "@/components/SearchBar";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, allProducts] = await Promise.all([
    getAllCategories(),
    getAllProducts(),
  ]);

  const featuredProducts = allProducts.filter((p) => p.featured).slice(0, 6);

  return (
    <div>
      {/* Industrial Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#0f172a] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0da0d8]/40 bg-[#0da0d8]/15 px-3 py-1 text-xs font-semibold text-[#5fd0fb]">
              <ShieldCheck className="h-3.5 w-3.5" />
              {COMPANY_INFO.legalName} • {COMPANY_INFO.certification}
            </div>

            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Engineered Fluid &amp; Pumping Systems —{" "}
              <span className="text-[#0da0d8]">Built Since 2010</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              One unified platform for JeelFlow &amp; Waterzone uPVC, cPVC, SWR,
              HDPE, Column pipes, Forged Brass &amp; PTMT fittings, and
              Submersible Pumps — serving homeowners, farmers, and B2B dealers
              across India.
            </p>

            <div className="mt-6 max-w-xl">
              <SearchBar placeholder="Search pipes, pumps, sizes, or SKU (e.g. SCH 80, Column, Brass)..." />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0da0d8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0980ae]"
              >
                Explore Product Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
              >
                <Building2 className="h-4 w-4 text-[#f7941f]" />
                Dealer &amp; Customer Portal
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-800 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xl font-bold text-white">
                  Since {COMPANY_INFO.foundedYear}
                </p>
                <p className="text-xs text-slate-400">Manufacturing Legacy</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white">
                  {COMPANY_INFO.factoryArea} Campus
                </p>
                <p className="text-xs text-slate-400">Rajkot Integrated Works</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xl font-bold text-white">6,000+ MT/Yr</p>
                <p className="text-xs text-slate-400">Pipes, Fittings &amp; Pumps</p>
              </div>
            </div>
          </div>

          {/* Right Plant & Product Showcase Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl">
              <div className="relative h-64 w-full sm:h-72">
                <Image
                  src="/images/jeelflow/hero-pipes-1.jpg"
                  alt="JeelFlow Industrial Piping Systems"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block rounded bg-[#f7941f] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-950">
                    ISO 9001:2015 Certified
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    Rajkot Plant • Extrusion, Moulding &amp; QA Testing Lab
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-slate-800 border-t border-slate-800 bg-slate-900/90 p-4 text-xs">
                <div className="pr-3">
                  <p className="font-semibold text-[#0da0d8]">7 Core Product Lines</p>
                  <p className="mt-0.5 text-slate-400">
                    {allProducts.length} Product Families • Multi-Size SKUs
                  </p>
                </div>
                <div className="pl-3">
                  <p className="font-semibold text-[#0da0d8]">B2C &amp; B2B Ready</p>
                  <p className="mt-0.5 text-slate-400">
                    Direct Store, Tier Pricing &amp; Schemes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0da0d8]">
              Complete Fluid Solutions
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Shop by Piping &amp; Pumping Category
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#0da0d8] hover:underline"
          >
            Explore All Categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.id}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-[#0da0d8] hover:shadow-md"
            >
              <div className="flex h-40 items-center justify-center border-b border-slate-100 bg-slate-50 p-4">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={150}
                  height={130}
                  className="max-h-32 w-auto object-contain transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0da0d8]">
                  {category.standards}
                </span>
                <h3 className="mt-1 text-base font-bold text-slate-900 group-hover:text-[#0da0d8]">
                  {category.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600">
                  {category.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-[#0da0d8]">
                  Browse {category.shortName}
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="border-y border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0da0d8]">
                High-Demand Industrial &amp; Agri SKUs
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                Featured Pipes, Valves &amp; Pumps
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#0da0d8] hover:underline"
            >
              View All {allProducts.length} Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8">
            <ProductGrid products={featuredProducts} />
          </div>
        </div>
      </section>

      {/* Corporate Infrastructure & Trust Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <Factory className="h-7 w-7 text-[#0da0d8]" />
            <h3 className="mt-3 text-base font-bold text-slate-900">
              8-Acre Rajkot Works
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Integrated extrusion, injection moulding, pump assembly, and
              warehousing in Paddhari, Rajkot.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <Award className="h-7 w-7 text-[#0da0d8]" />
            <h3 className="mt-3 text-base font-bold text-slate-900">
              ISO 9001:2015 Quality
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Manufactured to ASTM D-1785, ASTM D-2846, IS 4985, IS 13592, and
              IS 8034 benchmarks.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <Building2 className="h-7 w-7 text-[#0da0d8]" />
            <h3 className="mt-3 text-base font-bold text-slate-900">
              Dealer &amp; Loyalty Tiers
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Unique Customer IDs track lifetime spend, Silver/Gold/Platinum
              tier slabs, and quarterly rebate schemes.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <Truck className="h-7 w-7 text-[#0da0d8]" />
            <h3 className="mt-3 text-base font-bold text-slate-900">
              Pan-India Dispatch
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Serving Gujarat, Maharashtra, Rajasthan, MP, and agricultural
              corridors with direct factory support.
            </p>
          </div>
        </div>

        {/* Corporate & B2B Banner */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-[#0f172a] p-6 text-white sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0da0d8]">
                R. K. Irrigation Systems Limited
              </p>
              <h3 className="mt-1 text-2xl font-bold">
                Built for Builders, Farmers &amp; Authorized Dealers
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-slate-300 sm:grid-cols-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0da0d8]" />
                  Multi-variant sizing with real-time dealer tier rates
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0da0d8]" />
                  Unique Customer IDs with live scheme eligibility
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0da0d8]" />
                  Integrated corporate profile, QA &amp; enquiry inbox
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0da0d8]" />
                  Side-by-side product compare &amp; saved wishlists
                </li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href="/infrastructure"
                className="rounded-lg border border-slate-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Explore Our Plant
              </Link>
              <Link
                href="/contact"
                className="rounded-lg bg-[#0da0d8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0980ae]"
              >
                Become a Dealer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
