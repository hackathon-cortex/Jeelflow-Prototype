import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Cpu,
  Factory,
  FlaskConical,
  Layers,
  Warehouse,
  ArrowRight,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "Infrastructure & Plant",
  description:
    "Explore JeelFlow's 8-acre manufacturing plant in Rajkot, Gujarat with 6,000+ MT annual pipe extrusion capacity, injection moulding, QA lab, and warehousing.",
};

const DIVISIONS = [
  {
    icon: Factory,
    title: "High-Speed Pipe Extrusion Lines",
    summary:
      "Multi-line twin-screw extrusion bays for uPVC (SCH 40/80), cPVC (SDR 11/13.5), SWR Ring-Fit, HDPE PE-80 coils, and deep-borewell Column pipes.",
    highlights: [
      "Automated haul-off & inline belling/socketing",
      "Laser-monitored wall thickness & ovality",
    ],
  },
  {
    icon: Layers,
    title: "Precision Injection Moulding",
    summary:
      "Microprocessor-controlled moulding machines producing ASTM & IS fittings, SWR inspection doors, agricultural couplers, and PTMT taps.",
    highlights: [
      "Multi-cavity hardened tool steel moulds",
      "CNC square-threading for heavy column pipes",
    ],
  },
  {
    icon: Cpu,
    title: "Submersible Pump Assembly & Testing",
    summary:
      "Dedicated assembly and wet-testing bay for V4/V6 borewell and horizontal openwell agricultural & domestic submersible pumpsets.",
    highlights: [
      "Head, discharge & ampere load bench verification",
      "SS-304 shell & pure EC copper stator winding",
    ],
  },
  {
    icon: FlaskConical,
    title: "In-House Quality & R&D Lab",
    summary:
      "Segregated testing laboratory validating raw compound stability, hydrostatic burst strength, impact resistance, and dimensional accuracy.",
    highlights: [
      "Hydrostatic pressure & Vicat softening tests",
      "Drop-weight impact & reversion checks",
    ],
  },
  {
    icon: Warehouse,
    title: "Organized Yard & Dispatch Logistics",
    summary:
      "Structured indoor fitting racks and covered pipe stockyards enabling rapid loading for Gujarat, Maharashtra, Rajasthan, and MP routes.",
    highlights: [
      "Batch-coded inventory & bundle strapping",
      "Simultaneous parcel & full-truck dispatch bays",
    ],
  },
];

export default function InfrastructurePage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-[#0f172a] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0da0d8]">
            Rajkot Manufacturing Campus
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            8-Acre Integrated Plant &amp; Infrastructure
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Located at Survey No. 463/464, Village Amreli, Taluka Paddhari,
            Rajkot — engineered for high-throughput polymer extrusion, moulding,
            and pump manufacturing.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-2xl font-bold text-[#0da0d8]">
                {COMPANY_INFO.factoryArea}
              </p>
              <p className="mt-1 text-xs text-slate-400">Total Plant Campus</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-2xl font-bold text-[#0da0d8]">6,000+ MT</p>
              <p className="mt-1 text-xs text-slate-400">Annual Piping Output</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-2xl font-bold text-[#0da0d8]">7 Lines</p>
              <p className="mt-1 text-xs text-slate-400">Core Product Divisions</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-2xl font-bold text-[#0da0d8]">ISO 9001</p>
              <p className="mt-1 text-xs text-slate-400">2015 Certified QMS</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DIVISIONS.map((div) => {
            const Icon = div.icon;
            return (
              <div
                key={div.title}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition hover:border-[#0da0d8]/60 hover:shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6f6fc] text-[#0980ae]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-slate-900">
                  {div.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {div.summary}
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                  {div.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0da0d8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Planning a bulk project or factory visit?
            </h3>
            <p className="text-sm text-slate-600">
              Submit an enquiry to connect directly with our Rajkot plant dispatch
              and technical engineering desk.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0da0d8] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0980ae]"
          >
            Contact Works Desk
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
