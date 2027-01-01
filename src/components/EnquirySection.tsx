import React from "react";
import { COMPANY_INFO } from "@/data/company";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { Reveal } from "@/components/Reveal";

export function EnquirySection() {
  return (
    <section
      id="enquiry"
      className="border-t border-[#E4DDD3] bg-[#F4EFE8] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Left: Oversized Heading + Direct Contact Metadata */}
          <Reveal className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8D6E3F]">
              Works &amp; Trade Desk
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.025em] text-[#111111] sm:text-5xl lg:text-6xl">
              Let&apos;s build your water system.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#525252] sm:text-base">
              Dealership enquiries, project BOQs, or specification requests —
              saved directly to our Rajkot works desk.
            </p>

            <dl className="mt-12 space-y-6 border-t border-[#E4DDD3] pt-8 text-sm">
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
                  Plant Address
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-[#111111] sm:text-sm">
                  {COMPANY_INFO.addressLines.join(", ")}
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
                    Telephone
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                      className="text-sm font-medium text-[#111111] transition hover:text-[#8D6E3F]"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
                    Email
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm font-medium text-[#111111] transition hover:text-[#8D6E3F]"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
                  Working Hours
                </dt>
                <dd className="mt-1.5 text-xs text-[#525252]">
                  {COMPANY_INFO.hours}
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Right: Underline-Style Editorial Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <ContactEnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
