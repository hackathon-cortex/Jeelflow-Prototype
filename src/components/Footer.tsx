import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import type { ProductCategory } from "@/types";

interface FooterProps {
  categories: ProductCategory[];
}

export function Footer({ categories }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-[#0b1220] text-slate-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand Column */}
        <div>
          <div className="inline-block rounded-lg bg-white p-2">
            <Image
              src="/images/jeelflow/f_logo-dark.png"
              alt="JeelFlow"
              width={136}
              height={36}
              className="h-9 w-auto object-contain"
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            At {COMPANY_INFO.brandName} ({COMPANY_INFO.legalName}), we engineer
            complete uPVC, cPVC, SWR, HDPE, Column pipes, Brass &amp; PTMT
            fittings, and submersible pumping systems since{" "}
            {COMPANY_INFO.foundedYear} ({COMPANY_INFO.certification}).
          </p>
          <a
            href={COMPANY_INFO.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0da0d8] hover:underline"
          >
            Official Legacy Site (jeelflow.com)
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Product Lines
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/products?category=${cat.id}`}
                  className="text-slate-400 transition hover:text-[#0da0d8]"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Corporate & Portal Links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Company &amp; Portal
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/about" className="text-slate-400 transition hover:text-[#0da0d8]">
                About R. K. Irrigation
              </Link>
            </li>
            <li>
              <Link
                href="/infrastructure"
                className="text-slate-400 transition hover:text-[#0da0d8]"
              >
                8-Acre Plant &amp; Infrastructure
              </Link>
            </li>
            <li>
              <Link href="/quality" className="text-slate-400 transition hover:text-[#0da0d8]">
                Quality &amp; ISO 9001:2015
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-slate-400 transition hover:text-[#0da0d8]">
                Contact &amp; Dealership Enquiry
              </Link>
            </li>
            <li>
              <Link href="/login" className="text-slate-400 transition hover:text-[#0da0d8]">
                Demo Account Switcher
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Registered Works &amp; Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0da0d8]" />
              <span>
                {COMPANY_INFO.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#0da0d8]" />
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                className="hover:text-white"
              >
                {COMPANY_INFO.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#0da0d8]" />
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="hover:text-white"
              >
                {COMPANY_INFO.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.brandName} —{" "}
            {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Prototype — demo data
          </span>
        </div>
      </div>
    </footer>
  );
}
