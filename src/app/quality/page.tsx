import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Award, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "Quality & ISO 9001:2015",
  description:
    "JeelFlow quality management system, ISO 9001:2015 certification, and ASTM/IS testing standards across uPVC, cPVC, SWR, HDPE, and submersible pumps.",
};

const STANDARDS_MATRIX = [
  {
    line: "uPVC Plumbing Pipes & Fittings",
    standard: "ASTM D-1785 / D-2467 (SCH 40 & SCH 80)",
    checks: "Hydrostatic burst test, dimensional tolerance, solvent-weld fit",
  },
  {
    line: "cPVC Hot & Cold Water Systems",
    standard: "ASTM D-2846 (SDR 11 & SDR 13.5)",
    checks: "Thermal stability up to 93°C, Vicat softening, sustained pressure",
  },
  {
    line: "SWR Ring-Fit & Solvfit Drainage",
    standard: "IS 13592 & IS 14735 (Type A & B)",
    checks: "EPDM ring leak-tightness, UV stability, impact drop test",
  },
  {
    line: "HDPE & Sprinkler Pipes",
    standard: "IS 4984 (PE 80) & IS 14151",
    checks: "Carbon black dispersion, melt flow rate, elongation at break",
  },
  {
    line: "Agricultural PVC & Column Pipes",
    standard: "IS 4985 & Heavy Borewell Column Spec",
    checks: "Square-thread pull load test, hydraulic surge, circlip lock",
  },
  {
    line: "Submersible Pumpsets",
    standard: "IS 8034 (Borewell) & IS 14220 (Openwell)",
    checks: "Full-curve head/discharge test, insulation resistance, voltage drop",
  },
];

export default function QualityPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-[#0f172a] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0da0d8]/40 bg-[#0da0d8]/15 px-3 py-1 text-xs font-semibold text-[#5fd0fb]">
            <Award className="h-3.5 w-3.5" />
            {COMPANY_INFO.certification}
          </div>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Quality Assurance &amp; Engineering Standards
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Every pipe, fitting, brass valve, and submersible pump dispatched from
            R. K. Irrigation Systems Limited undergoes documented batch-level
            inspection aligned with ISO 9001:2015 quality controls.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <ShieldCheck className="h-7 w-7 text-[#0da0d8]" />
            <h2 className="mt-3 text-base font-bold text-slate-900">
              100% Virgin Compounds
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Lead-free virgin PVC, cPVC, and PE-80 resins ensure potable water
              safety, uniform wall density, and long service life.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <FileCheck2 className="h-7 w-7 text-[#0da0d8]" />
            <h2 className="mt-3 text-base font-bold text-slate-900">
              Stage-Gate Lab Verification
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Incoming raw material checks, hourly inline micrometer checks, and
              destructive pressure sampling before warehouse release.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <CheckCircle2 className="h-7 w-7 text-[#0da0d8]" />
            <h2 className="mt-3 text-base font-bold text-slate-900">
              Full Batch Traceability
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Laser/inkjet batch markings on pipes enable unambiguous tracking
              across dealer stock and project site inspections.
            </p>
          </div>
        </div>

        {/* Standards Compliance Table */}
        <div className="mt-10">
          <h2 className="text-xl font-bold text-slate-900">
            Product Standards &amp; Inspection Benchmarks
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Reference standards followed across our product families (contact us
            for official test reports &amp; certificate copies).
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-5 py-3.5">Product Line</th>
                  <th className="px-5 py-3.5">Reference Standard</th>
                  <th className="px-5 py-3.5">Key Quality Checkpoints</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {STANDARDS_MATRIX.map((row) => (
                  <tr key={row.line}>
                    <td className="px-5 py-4 font-semibold text-slate-900">
                      {row.line}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-[#0980ae]">
                      {row.standard}
                    </td>
                    <td className="px-5 py-4 text-slate-600">{row.checks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm font-medium text-slate-700">
            Need ISO 9001:2015 certificate copies or tender compliance datasheets?
          </p>
          <Link
            href="/contact"
            className="rounded-lg bg-[#0da0d8] px-4 py-2 text-sm font-bold text-white hover:bg-[#0980ae]"
          >
            Request Quality Documentation
          </Link>
        </div>
      </section>
    </div>
  );
}
