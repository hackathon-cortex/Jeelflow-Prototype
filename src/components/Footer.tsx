import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, ExternalLink, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PRODUCT_CATEGORIES } from "@/data/products";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-[#08111d] text-slate-300">
      {/* Classic Quality & Payment Assurance Strip */}
      <div className="border-b border-slate-800 bg-[#0d192b]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 text-xs text-slate-300 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#0da0d8]" />
            <span>
              <strong className="text-white">ISO 9001:2015 Certified</strong> •
              ASTM &amp; IS Standard Piping Systems
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-wide text-slate-400">
            <span className="text-slate-300">Secured by Razorpay:</span>
            <span className="rounded border border-slate-700 bg-slate-900/80 px-2 py-0.5 text-slate-200">
              UPI
            </span>
            <span className="rounded border border-slate-700 bg-slate-900/80 px-2 py-0.5 text-slate-200">
              VISA / Mastercard / RuPay
            </span>
            <span className="rounded border border-slate-700 bg-slate-900/80 px-2 py-0.5 text-slate-200">
              Net Banking
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand Column */}
        <div>
          <div className="inline-block rounded-md bg-white p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/jeelflow/f_logo-dark.png"
              alt="JeelFlow"
              className="h-9 w-auto object-contain"
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            At JEEL FLOW ({COMPANY_INFO.legalName}), we manufacture complete
            uPVC, cPVC, SWR, HDPE, and agricultural piping systems engineered
            since {COMPANY_INFO.foundedYear} ({COMPANY_INFO.certification}).
          </p>
          <a
            href={COMPANY_INFO.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0da0d8] hover:underline"
          >
            jeelflow.com
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-white">
            Product Categories
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {PRODUCT_CATEGORIES.map((cat) => (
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

        {/* Quick Links */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-white">
            Direct Store
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/" className="text-slate-400 transition hover:text-[#0da0d8]">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className="text-slate-400 transition hover:text-[#0da0d8]"
              >
                Full Product Catalogue
              </Link>
            </li>
            <li>
              <Link
                href="/cart"
                className="text-slate-400 transition hover:text-[#0da0d8]"
              >
                Shopping Cart
              </Link>
            </li>
            <li>
              <Link
                href="/checkout"
                className="text-slate-400 transition hover:text-[#0da0d8]"
              >
                Online Checkout
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-white">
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
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.brandName} —{" "}
            {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p>{COMPANY_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
}
