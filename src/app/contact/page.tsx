import React from "react";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/data/company";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact R. K. Irrigation Systems Limited (JeelFlow) in Rajkot, Gujarat for product enquiries, bulk quotes, and dealership partnerships.",
};

export default function ContactPage() {
  return (
    <div className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8D6E3F]">
              Registered Works &amp; Office
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.025em] text-[#111111] sm:text-6xl">
              {COMPANY_INFO.legalName}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-base">
              Reach our Rajkot manufacturing works directly or submit your
              commercial requirement in the enquiry desk below.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px border border-[#E4DDD3] bg-[#E4DDD3] sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#FAF7F2] p-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
              01 · Works
            </p>
            <h2 className="mt-4 font-display text-lg font-medium text-[#111111]">
              Plant Address
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#525252]">
              {COMPANY_INFO.addressLines.join(", ")}
            </p>
          </div>

          <div className="bg-[#FAF7F2] p-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
              02 · Voice
            </p>
            <h2 className="mt-4 font-display text-lg font-medium text-[#111111]">
              Telephone
            </h2>
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              className="mt-2 block text-sm font-medium text-[#111111] transition hover:text-[#8D6E3F]"
            >
              {COMPANY_INFO.phone}
            </a>
          </div>

          <div className="bg-[#FAF7F2] p-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
              03 · Direct
            </p>
            <h2 className="mt-4 font-display text-lg font-medium text-[#111111]">
              Email
            </h2>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="mt-2 block text-sm font-medium text-[#111111] transition hover:text-[#8D6E3F]"
            >
              {COMPANY_INFO.email}
            </a>
          </div>

          <div className="bg-[#FAF7F2] p-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
              04 · Hours
            </p>
            <h2 className="mt-4 font-display text-lg font-medium text-[#111111]">
              Schedule
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#525252]">
              {COMPANY_INFO.hours}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
