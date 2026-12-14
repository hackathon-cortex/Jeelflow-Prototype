import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import type { ProductCategory } from "@/types";

interface FooterProps {
  categories: ProductCategory[];
}

export function Footer({ categories }: FooterProps) {
  return (
    <footer className="bg-[#0b1220] text-slate-300">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {/* Column 1: Brand */}
        <div>
          <div className="inline-block rounded-xl bg-white px-3 py-2">
            <Image
              src="/images/jeelflow/f_logo-dark.png"
              alt="JeelFlow"
              width={132}
              height={34}
              className="h-8 w-auto object-contain"
            />
          </div>
          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            {COMPANY_INFO.legalName} — ISO 9001:2015 manufacturer of JeelFlow
            &amp; Waterzone piping systems and submersible pumps.
          </p>
        </div>

        {/* Column 2: Products */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">
            Products
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs">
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

        {/* Column 3: Company */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">
            Company
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs">
            <li>
              <Link href="/#about" className="text-slate-400 transition hover:text-[#0da0d8]">
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/#infrastructure"
                className="text-slate-400 transition hover:text-[#0da0d8]"
              >
                Infrastructure
              </Link>
            </li>
            <li>
              <Link
                href="/#quality"
                className="text-slate-400 transition hover:text-[#0da0d8]"
              >
                Quality &amp; ISO
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-slate-400 transition hover:text-[#0da0d8]">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/login" className="text-slate-400 transition hover:text-[#0da0d8]">
                Dealer Portal
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">
            Works &amp; Contact
          </h3>
          <ul className="mt-4 space-y-3 text-xs text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0da0d8]" />
              <span>{COMPANY_INFO.addressLines.join(", ")}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#0da0d8]" />
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                className="hover:text-white"
              >
                {COMPANY_INFO.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#0da0d8]" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                {COMPANY_INFO.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-6">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.brandName} —{" "}
            {COMPANY_INFO.legalName}.
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-[11px] font-medium text-slate-400">
            Prototype — demo data
          </span>
        </div>
      </div>
    </footer>
  );
}
