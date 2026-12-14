import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";

export function EnquirySection() {
  return (
    <section
      id="enquiry"
      className="border-t border-slate-200/80 bg-[#e9f4fa] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Heading + Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0da0d8]">
              Direct Sales &amp; Dealership Desk
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Partner With JeelFlow
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Looking for authorized dealership terms, bulk project quotes, or
              technical datasheets? Reach our Rajkot works directly.
            </p>

            <ul className="mt-8 space-y-5 text-sm text-slate-700">
              <li className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0da0d8] shadow-xs ring-1 ring-slate-200/80">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Factory &amp; Works</p>
                  {COMPANY_INFO.addressLines.map((line) => (
                    <p key={line} className="text-xs leading-relaxed text-slate-600">
                      {line}
                    </p>
                  ))}
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0da0d8] shadow-xs ring-1 ring-slate-200/80">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Phone</p>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                    className="text-xs text-slate-600 hover:text-[#0da0d8]"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0da0d8] shadow-xs ring-1 ring-slate-200/80">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Email</p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-xs text-slate-600 hover:text-[#0da0d8]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0da0d8] shadow-xs ring-1 ring-slate-200/80">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Business Hours</p>
                  <p className="text-xs text-slate-600">{COMPANY_INFO.hours}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactEnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
