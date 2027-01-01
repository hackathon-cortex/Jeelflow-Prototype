import React from "react";
import Link from "next/link";
import Image from "next/image";
import { COMPANY_INFO } from "@/data/company";
import { Reveal } from "@/components/Reveal";

interface StudioSectionProps {
  variant?: "teaser" | "full";
}

const PLANT_DISCIPLINES = [
  {
    index: "01",
    title: "Multi-Line Extrusion",
    detail:
      "8-acre Paddhari (Rajkot) plant producing uPVC, cPVC, SWR, HDPE, and borewell column pipes up to 6,000 MT annually.",
  },
  {
    index: "02",
    title: "Forged Brass & Moulding",
    detail:
      "Precision injection moulding for ASTM & IS fittings paired with CNC-machined brass transitions and PTMT hardware.",
  },
  {
    index: "03",
    title: "Submersible Wet Testing",
    detail:
      "Dedicated borewell and openwell pump assembly bay with head-discharge curve verification and motor load inspection.",
  },
  {
    index: "04",
    title: "Virgin Compound QA",
    detail:
      "Hydrostatic burst, Vicat softening, impact drop, and concentricity checkpoints documented under ISO 9001:2015.",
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

export function StudioSection({ variant = "teaser" }: StudioSectionProps) {
  const isFull = variant === "full";

  return (
    <section
      id="studio"
      className={`scroll-mt-24 border-b border-[#E4DDD3] ${
        isFull ? "bg-white py-20 lg:py-28" : "bg-[#F4EFE8] py-28 lg:py-36"
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
        {/* Top Philosophy Row */}
        <Reveal>
          <div className="grid grid-cols-1 gap-12 border-b border-[#E4DDD3] pb-16 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
                The Studio — Rajkot, Gujarat
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.02em] text-[#111111] sm:text-5xl lg:text-6xl">
                Industrial discipline shaped into calm architecture.
              </h2>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="space-y-4 text-sm leading-relaxed text-[#525252] sm:text-base">
                <p>
                  Operating since {COMPANY_INFO.foundedYear} and incorporated as{" "}
                  <strong className="font-semibold text-[#111111]">
                    {COMPANY_INFO.legalName}
                  </strong>{" "}
                  (CIN:{" "}
                  <span className="font-mono text-xs text-[#111111]">
                    {COMPANY_INFO.cin}
                  </span>
                  ), our works in Village Amreli, Paddhari span 8 integrated
                  acres dedicated to fluid transport and pumping reliability.
                </p>
                <p>
                  Across <strong className="text-[#111111]">JeelFlow</strong> and{" "}
                  <strong className="text-[#111111]">Waterzone</strong>, we pair
                  virgin lead-free polymers, forged brass transition fittings,
                  and stainless-shaft submersible pumpset engineering.
                </p>
              </div>

              <div className="border-l-2 border-[#B08D57] pl-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
                  Corporate Vision
                </p>
                <p className="mt-1.5 font-display text-base font-medium text-[#111111]">
                  &ldquo;{COMPANY_INFO.vision}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Plant Image + Infrastructure 4-Column Grid */}
        <div className="mt-16 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative h-80 overflow-hidden bg-[#111111] lg:h-full lg:min-h-[380px]">
              <Image
                src="/images/jeelflow/hero-pipes-2.jpg"
                alt="JeelFlow Rajkot manufacturing stockyard"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#F4EFE8]">
                <span>8-Acre Facility</span>
                <span className="text-[#B08D57]">{COMPANY_INFO.annualCapacity}</span>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-px border border-[#E4DDD3] bg-[#E4DDD3] sm:grid-cols-2 lg:col-span-7">
            {PLANT_DISCIPLINES.map((item, idx) => (
              <Reveal
                key={item.index}
                delay={idx * 0.05}
                className="flex flex-col justify-between bg-white p-7"
              >
                <span className="font-display text-xs font-semibold tracking-[0.2em] text-[#B08D57]">
                  {item.index}
                </span>
                <div className="mt-8">
                  <h3 className="font-display text-lg font-medium text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#525252] sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Quality & Standards Table */}
        <Reveal className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
                Quality Verification
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-[#111111]">
                Engineering Standards Matrix
              </h3>
            </div>
            <span className="border border-[#111111] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#111111]">
              {COMPANY_INFO.certification}
            </span>
          </div>

          <div className="overflow-x-auto border border-[#E4DDD3] bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#E4DDD3] bg-[#FAF7F2] text-[10px] font-medium uppercase tracking-[0.2em] text-[#525252]">
                <tr>
                  <th className="px-6 py-4">Product Line</th>
                  <th className="px-6 py-4">Reference Standard</th>
                  <th className="px-6 py-4">Quality Checkpoints</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DDD3]">
                {STANDARDS_TABLE.map((row) => (
                  <tr key={row.line} className="transition hover:bg-[#FAF7F2]/60">
                    <td className="px-6 py-4 font-medium text-[#111111]">
                      {row.line}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-[#8D6E3F]">
                      {row.standard}
                    </td>
                    <td className="px-6 py-4 text-xs text-[#525252] sm:text-sm">
                      {row.checkpoints}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {!isFull && (
          <div className="mt-10 flex justify-end">
            <Link
              href="/studio"
              className="group inline-flex items-center gap-2 border-b border-[#111111] pb-1 text-xs font-medium uppercase tracking-[0.18em] text-[#111111] transition hover:border-[#B08D57] hover:text-[#8D6E3F]"
            >
              <span>Enter the Studio</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
