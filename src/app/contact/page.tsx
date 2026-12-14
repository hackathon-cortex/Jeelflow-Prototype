import React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Contact & Dealership Enquiry",
  description:
    "Contact R. K. Irrigation Systems Limited (JeelFlow) in Rajkot, Gujarat for product enquiries, bulk quotes, and authorized dealership opportunities.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-[#0f172a] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0da0d8]">
            Get in Touch
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            Contact Works &amp; Dealership Desk
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Reach our Rajkot manufacturing office for dealer onboarding,
            project bulk pricing, or technical assistance.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-lg font-bold text-slate-900">
                {COMPANY_INFO.legalName}
              </h2>
              <p className="mt-0.5 text-xs font-semibold text-[#0980ae]">
                Brand: {COMPANY_INFO.brandName} • {COMPANY_INFO.certification}
              </p>

              <ul className="mt-6 space-y-4 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0da0d8]" />
                  <div>
                    <p className="font-semibold text-slate-900">Factory &amp; Works</p>
                    {COMPANY_INFO.addressLines.map((line) => (
                      <p key={line} className="text-slate-600">
                        {line}
                      </p>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0da0d8]" />
                  <div>
                    <p className="font-semibold text-slate-900">Phone</p>
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                      className="text-slate-600 hover:text-[#0da0d8]"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0da0d8]" />
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-slate-600 hover:text-[#0da0d8]"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0da0d8]" />
                  <div>
                    <p className="font-semibold text-slate-900">Business Hours</p>
                    <p className="text-slate-600">{COMPANY_INFO.hours}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactEnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
