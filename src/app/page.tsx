import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CreditCard,
  Factory,
  ShieldCheck,
  Truck,
  CheckCircle2,
} from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { COMPANY_INFO } from "@/data/company";
import { ProductGrid } from "@/components/ProductGrid";
import { SearchBar } from "@/components/SearchBar";

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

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
              Complete Pipe &amp; Fitting Solutions —{" "}
              <span className="text-[#0da0d8]">Direct Online Purchase</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Interactive e-commerce &amp; Razorpay payment gateway prototype for
              JeelFlow. Browse industrial-grade uPVC, cPVC, SWR, HDPE,
              agricultural piping, and forged brass fittings with instant
              checkout simulation.
            </p>

            <div className="mt-6 max-w-xl">
              <SearchBar placeholder="Search pipes, fittings, sizes, or SKU (e.g. SCH 80, SDR 11, Brass)..." />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0da0d8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0980ae]"
              >
                Browse Full Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/checkout"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
              >
                <CreditCard className="h-4 w-4 text-[#0da0d8]" />
                Test Razorpay Checkout
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-800 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xl font-bold text-white">Since {COMPANY_INFO.foundedYear}</p>
                <p className="text-xs text-slate-400">Manufacturing Excellence</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white">{COMPANY_INFO.annualCapacity}</p>
                <p className="text-xs text-slate-400">Annual Plant Capacity</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xl font-bold text-white">Razorpay Ready</p>
                <p className="text-xs text-slate-400">UPI • Cards • Net Banking</p>
              </div>
            </div>
          </div>

          {/* Right Showcase Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl">
              <div className="relative h-64 w-full sm:h-72">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/jeelflow/hero-pipes-1.jpg"
                  alt="JeelFlow Industrial Piping Systems"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block rounded bg-[#f7941f] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-950">
                    Client Prototype
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    Rajkot Plant • {COMPANY_INFO.factoryArea} State-of-the-Art Facility
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-slate-800 border-t border-slate-800 bg-slate-900/90 p-4 text-xs">
                <div className="pr-3">
                  <p className="font-semibold text-[#0da0d8]">Demo Catalogue</p>
                  <p className="mt-0.5 text-slate-400">
                    6 Core Categories • {PRODUCTS.length} Verified Items
                  </p>
                </div>
                <div className="pl-3">
                  <p className="font-semibold text-[#0da0d8]">Payment Architecture</p>
                  <p className="mt-0.5 text-slate-400">
                    Demo Mode + Server-Verified Razorpay
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prototype Notice Strip */}
      <section className="border-b border-amber-200 bg-amber-50/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs text-amber-950 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="rounded bg-amber-200 px-2 py-0.5 font-bold uppercase text-amber-900">
              Demonstration Only
            </span>
            <span>
              All unit prices, GST (18%), freight charges, and stock badges are
              sample figures prepared for client approval.
            </span>
          </div>
          <Link
            href="/products"
            className="font-semibold text-[#0980ae] hover:underline"
          >
            Start Ordering Demo →
          </Link>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0da0d8]">
              Verified Product Lines
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Shop by Piping Category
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

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.id}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-[#0da0d8] hover:shadow-md"
            >
              <div className="flex h-44 items-center justify-center border-b border-slate-100 bg-slate-50 p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="max-h-36 w-auto object-contain transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0da0d8]">
                  {category.standards}
                </span>
                <h3 className="mt-1 text-lg font-bold text-slate-900 group-hover:text-[#0da0d8]">
                  {category.name}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {category.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-[#0da0d8]">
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
                Direct Purchase Selection
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                Featured Pipes &amp; Fittings
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#0da0d8] hover:underline"
            >
              View All {PRODUCTS.length} Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8">
            <ProductGrid products={featuredProducts} />
          </div>
        </div>
      </section>

      {/* Commercial Trust & Payment Flow Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <Factory className="h-7 w-7 text-[#0da0d8]" />
            <h3 className="mt-3 text-base font-bold text-slate-900">
              Manufacturer Direct
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Produced at R. K. Irrigation Systems Ltd.&apos;s 8-acre Rajkot plant
              with stringent quality checks.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <Award className="h-7 w-7 text-[#0da0d8]" />
            <h3 className="mt-3 text-base font-bold text-slate-900">
              ISO 9001:2015 Quality
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Engineered to ASTM &amp; IS specifications across domestic,
              agricultural, and industrial lines.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <CreditCard className="h-7 w-7 text-[#0da0d8]" />
            <h3 className="mt-3 text-base font-bold text-slate-900">
              Razorpay Standard Checkout
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Supports UPI, Credit/Debit Cards, and Net Banking with HMAC-SHA256
              backend verification.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <Truck className="h-7 w-7 text-[#0da0d8]" />
            <h3 className="mt-3 text-base font-bold text-slate-900">
              Transparent Order Summary
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Automated subtotal, demo GST (18%), and sample freight rules
              recalculated server-side.
            </p>
          </div>
        </div>

        {/* How the Prototype Works Banner */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-[#0f172a] p-6 text-white sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-xl font-bold">
                Test the End-to-End Online Payment Flow
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-300 sm:grid-cols-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0da0d8]" />
                  Add products &amp; adjust quantities in localStorage cart
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0da0d8]" />
                  Complete validated billing &amp; dispatch details
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0da0d8]" />
                  Simulate Success, Failure, Pending &amp; Retry flows
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0da0d8]" />
                  Switch seamlessly to Razorpay Test Mode via .env.local
                </li>
              </ul>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-lg bg-[#0da0d8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0980ae]"
              >
                Shop Products
              </Link>
              <Link
                href="/cart"
                className="rounded-lg border border-slate-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Review Cart
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
