import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Factory,
  MapPin,
  ShieldCheck,
  Target,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about R. K. Irrigation Systems Limited (JeelFlow), established in 2010 in Rajkot, Gujarat — ISO 9001:2015 certified manufacturer of piping systems and pumps.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Header Banner */}
      <section className="border-b border-slate-200 bg-[#0f172a] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0da0d8]">
            Corporate Profile • Since {COMPANY_INFO.foundedYear}
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            About {COMPANY_INFO.legalName}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Operating under the trusted brand names <strong>JeelFlow</strong> and{" "}
            <strong>Waterzone</strong>, we manufacture reliable polymer piping
            networks, brass transition hardware, and submersible pumping systems
            from our integrated Rajkot campus.
          </p>
        </div>
      </section>

      {/* Main Story + Image */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Engineering Dependable Water Infrastructure Across India
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Founded in 2010 in Rajkot, Gujarat, R. K. Irrigation Systems
              Limited was built around a single operational commitment: delivering
              dimensionally accurate pipes, leak-proof fittings, and energy-efficient
              pumps that perform reliably under demanding Indian agricultural and
              urban building conditions.
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              From an 8-acre integrated campus in Village Amreli (Paddhari), our
              lines produce over 6,000 metric tons annually of uPVC, cPVC, SWR,
              HDPE, rigid agricultural PVC, and square-thread column pipes,
              complemented by forged brass valves, PTMT taps, FRP manhole covers,
              and submersible pumpsets.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-2xl font-bold text-[#0980ae]">2010</p>
                <p className="mt-0.5 text-xs font-medium text-slate-600">
                  Year Established
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-2xl font-bold text-[#0980ae]">6,000+ MT</p>
                <p className="mt-0.5 text-xs font-medium text-slate-600">
                  Annual Piping Capacity
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <div className="relative h-72 w-full sm:h-80">
                <Image
                  src="/images/jeelflow/hero-pipes-2.jpg"
                  alt="JeelFlow piping stockyard and manufacturing"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between bg-slate-50 px-5 py-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <MapPin className="h-3.5 w-3.5 text-[#0da0d8]" />
                  Paddhari, Rajkot, Gujarat
                </span>
                <span>{COMPANY_INFO.certification}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Pillars */}
      <section className="border-y border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <Target className="h-7 w-7 text-[#0da0d8]" />
              <h3 className="mt-3 text-lg font-bold text-slate-900">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                To be a preferred fluid-management partner for plumbing contractors,
                farmers, and infrastructure distributors through consistent quality
                and responsive supply.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <ShieldCheck className="h-7 w-7 text-[#0da0d8]" />
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                Quality Discipline
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                ISO 9001:2015 aligned batch inspection across virgin resin intake,
                wall thickness concentricity, hydrostatic pressure testing, and
                thread tolerances.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <Factory className="h-7 w-7 text-[#0da0d8]" />
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                Single-Source Ecosystem
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Complete compatibility across pipes, solvent cements, brass
                transitions, PTMT utility taps, and submersible pumps under one
                manufacturer warranty.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <Award className="h-8 w-8 shrink-0 text-[#0da0d8]" />
              <div>
                <p className="font-bold text-slate-900">
                  Explore our Rajkot manufacturing capabilities &amp; full product range
                </p>
                <p className="text-xs text-slate-500">
                  View extrusion capacity, QA testing protocols, or request a dealer partnership.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/infrastructure"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                Infrastructure
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0da0d8] px-4 py-2 text-sm font-bold text-white hover:bg-[#0980ae]"
              >
                Browse Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
