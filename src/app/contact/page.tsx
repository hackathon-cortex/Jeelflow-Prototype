import React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact & Works Desk",
  description:
    "Contact R. K. Irrigation Systems Limited (JeelFlow) in Rajkot, Gujarat for product enquiries, bulk quotes, and dealership partnerships.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0da0d8]">
          Registered Works &amp; Office
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Contact {COMPANY_INFO.legalName}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Reach our Rajkot manufacturing campus or submit your requirement
          using the enquiry form directly below.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <MapPin className="h-5 w-5 text-[#0da0d8]" />
          <h2 className="mt-3 text-sm font-bold text-slate-900">Plant Address</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            {COMPANY_INFO.addressLines.join(", ")}
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <Phone className="h-5 w-5 text-[#0da0d8]" />
          <h2 className="mt-3 text-sm font-bold text-slate-900">Phone</h2>
          <a
            href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
            className="mt-1.5 block text-xs font-medium text-slate-600 hover:text-[#0da0d8]"
          >
            {COMPANY_INFO.phone}
          </a>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <Mail className="h-5 w-5 text-[#0da0d8]" />
          <h2 className="mt-3 text-sm font-bold text-slate-900">Email</h2>
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="mt-1.5 block text-xs font-medium text-slate-600 hover:text-[#0da0d8]"
          >
            {COMPANY_INFO.email}
          </a>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <Clock className="h-5 w-5 text-[#0da0d8]" />
          <h2 className="mt-3 text-sm font-bold text-slate-900">Working Hours</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            {COMPANY_INFO.hours}
          </p>
        </div>
      </div>
    </div>
  );
}
