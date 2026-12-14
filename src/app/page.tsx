import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Cpu,
  Factory,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { getAllCategories, getAllProducts } from "@/lib/catalogue";
import { CategorySection } from "@/components/CategorySection";
import { ProductGrid } from "@/components/ProductGrid";

export const dynamic = "force-dynamic";

const INFRASTRUCTURE_PILLARS = [
  {
    icon: Factory,
    title: "8-Acre Campus & Extrusion",
    description:
      "Multi-line extrusion at Village Amreli (Paddhari, Rajkot) producing uPVC, cPVC, SWR, HDPE, and borewell column pipes up to 6,000 MT annually.",
  },
  {
    icon: Layers,
    title: "Injection Moulding & Brass",
    description:
      "Precision moulding for ASTM & IS fittings, SWR inspection access parts, PTMT taps, and CNC-machined brass transition hardware.",
  },
  {
    icon: Cpu,
    title: "Pump Assembly & QA Testing",
    description:
      "Dedicated submersible pump assembly and wet-testing bay alongside in-house hydrostatic pressure, impact, and dimensional verification.",
  },
];

const STANDARDS_TABLE = [
  {
    line: "uPVC Pipes & Fittings",
    standard: "ASTM D-1785 / D-2467 (SCH 40 & SCH 80)",
    checkpoints: "Hydrostatic burst, wall concentricity, solvent-weld fit",
  },
  {
    line: "cPVC Hot & Cold Water",
    standard: "ASTM D-2846 (SDR 11 & SDR 13.5)",
    checkpoints: "Sustained hot pressure up to 93°C, Vicat softening",
  },
  {
    line: "SWR Drainage Systems",
    standard: "IS 13592 & IS 14735 (Ring-Fit & Solvfit)",
    checkpoints: "EPDM ring leak-tightness, UV stability, drop impact",
  },
  {
    line: "HDPE & Agri / Column Pipes",
    standard: "IS 4984 (PE 80) / IS 4985 / Column Spec",
    checkpoints: "Pull-load thread lock, surge rating, carbon dispersion",
  },
  {
    line: "Submersible Pumpsets",
    standard: "IS 8034 (Borewell) & IS 14220 (Openwell)",
    checkpoints: "Head & discharge curve, winding insulation, load amp check",
  },
];

export default async function HomePage() {
  const [categories, allProducts] = await Promise.all([
    getAllCategories(),
    getAllProducts(),
  ]);

  const featuredProducts = allProducts.filter((p) => p.featured).slice(0, 8);

  return (
    <div>
      {/* 1. Full-Viewport Hero */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0f172a] text-white">
        <Image
          src="/images/jeelflow/hero-pipes-1.jpg"
          alt="JeelFlow Industrial Piping Manufacturing"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/95 via-[#0f172a]/80 to-[#0f172a]/55" />

        <div className="relative mx-auto w-full max-w-[1200px] px-4 py-28 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0da0d8]">
              {COMPANY_INFO.legalName}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Precision Pipes, Fittings &amp; Pumping Systems.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Direct manufacturer supply for builders, farmers, and dealers —
              combining JeelFlow and Waterzone lines under ISO 9001:2015
              quality discipline.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0da0d8] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0da0d8]/25 transition hover:bg-[#0980ae]"
              >
                Explore Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                Dealer Portal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Slim Stats Strip Directly Below Hero */}
      <section className="border-b border-slate-200/80 bg-white text-slate-900">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-y divide-slate-200/80 px-4 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-6">
          <div className="py-5 sm:px-6 sm:first:pl-0">
            <p className="text-lg font-bold text-[#0f172a]">Since {COMPANY_INFO.foundedYear}</p>
            <p className="text-xs font-medium text-slate-500">Manufacturing Legacy</p>
          </div>
          <div className="py-5 pl-4 sm:px-6">
            <p className="text-lg font-bold text-[#0f172a]">{COMPANY_INFO.factoryArea}</p>
            <p className="text-xs font-medium text-slate-500">Integrated Rajkot Campus</p>
          </div>
          <div className="py-5 sm:px-6">
            <p className="text-lg font-bold text-[#0f172a]">{COMPANY_INFO.annualCapacity}</p>
            <p className="text-xs font-medium text-slate-500">Pipes &amp; Fittings Capacity</p>
          </div>
          <div className="py-5 pl-4 sm:px-6">
            <p className="text-lg font-bold text-[#0980ae]">{COMPANY_INFO.certification}</p>
            <p className="text-xs font-medium text-slate-500">Verified Quality System</p>
          </div>
        </div>
      </section>

      {/* 3. Category Section (4-col desktop, centered last row) */}
      <CategorySection categories={categories} />

      {/* 4. Featured Products */}
      <section className="border-b border-slate-200/70 bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0da0d8]">
                Direct Purchase
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Featured Pipes, Valves &amp; Pumps
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0da0d8] transition hover:text-[#0980ae]"
            >
              Browse All {allProducts.length} Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12">
            <ProductGrid products={featuredProducts} />
          </div>
        </div>
      </section>

      {/* 5. About R. K. Irrigation Systems Limited (#about) */}
      <section id="about" className="scroll-mt-24 bg-[#0f172a] py-24 text-white lg:py-28">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0da0d8]">
              Company Story
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {COMPANY_INFO.legalName}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              With roots dating back to {COMPANY_INFO.foundedYear} and public
              limited incorporation in {COMPANY_INFO.incorporatedDate.slice(-4)}{" "}
              (CIN: <span className="font-mono text-xs text-slate-200">{COMPANY_INFO.cin}</span>),
              we manufacture water transport and pumping hardware at Village
              Amreli, Taluka Paddhari, Rajkot.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Our portfolio spans two complementary brands —{" "}
              <strong className="text-white">JeelFlow</strong> and{" "}
              <strong className="text-white">Waterzone</strong> — delivering
              up to 6,000 metric tons annually across uPVC, cPVC, SWR Ring-Fit
              &amp; Solvfit, HDPE, rigid agricultural &amp; borewell column
              pipes, forged brass &amp; PTMT fittings, solvent cements, and
              domestic/agricultural submersible pumps.
            </p>

            <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-xs">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5fd0fb]">
                Our Vision
              </p>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-100">
                &ldquo;{COMPANY_INFO.vision}&rdquo;
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-900 shadow-2xl">
              <div className="relative h-80 w-full sm:h-96">
                <Image
                  src="/images/jeelflow/hero-pipes-2.jpg"
                  alt="JeelFlow piping stockyard at Rajkot campus"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-6 py-4 text-xs text-slate-300">
                <span className="font-semibold text-white">
                  Brands: JeelFlow &amp; Waterzone
                </span>
                <span>Paddhari, Rajkot, Gujarat</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Infrastructure (#infrastructure — 3-card row with icons) */}
      <section
        id="infrastructure"
        className="scroll-mt-24 border-b border-slate-200/70 bg-[#f1f5f9] py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0980ae]">
              Manufacturing Infrastructure
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              8-Acre Integrated Rajkot Facility
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Segregated extrusion, injection moulding, pump assembly, QA
              testing, and dispatch warehousing designed for consistent batch
              supply.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {INFRASTRUCTURE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-[0_6px_24px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#0da0d8]/50 hover:shadow-[0_14px_32px_rgba(15,23,42,0.09)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0f172a] text-[#0da0d8]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Quality & ISO (#quality — compact standards table + ISO badge) */}
      <section id="quality" className="scroll-mt-24 bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0da0d8]">
                Quality Assurance
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Quality &amp; Engineering Standards
              </h2>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-4 py-2 text-xs font-bold text-white">
              <Award className="h-4 w-4 text-[#0da0d8]" />
              {COMPANY_INFO.certification}
            </span>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.05)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#0f172a] text-xs font-bold uppercase tracking-wider text-slate-200">
                  <tr>
                    <th className="px-6 py-4">Product Line</th>
                    <th className="px-6 py-4">Reference Standard</th>
                    <th className="px-6 py-4">Key Quality Checkpoints</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {STANDARDS_TABLE.map((row) => (
                    <tr key={row.line} className="transition hover:bg-[#f4f9fc]">
                      <td className="px-6 py-4 font-semibold text-slate-900">
                        {row.line}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-[#0980ae]">
                        {row.standard}
                      </td>
                      <td className="px-6 py-4 text-slate-600">{row.checkpoints}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center gap-2 border-t border-slate-200/80 bg-slate-50 px-6 py-3.5 text-xs text-slate-600">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#0da0d8]" />
              <span>
                Virgin lead-free polymer compounds and batch-tested pump motors
                across every production lot.
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
