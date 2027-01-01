import React from "react";
import Link from "next/link";
import { COMPANY_INFO } from "@/data/company";
import type { ProductCategory } from "@/types";
import { Wordmark } from "@/components/Wordmark";

interface FooterProps {
  categories: ProductCategory[];
}

export function Footer({ categories }: FooterProps) {
  return (
    <footer className="overflow-hidden bg-[#111111] text-[#F4EFE8]">
      <div className="mx-auto max-w-[1360px] px-6 pt-20 sm:px-10 lg:pt-28">
        {/* Top Minimal 4-Column Row */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-16 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Collections */}
          <div>
            <h3 className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B08D57]">
              Collections
            </h3>
            <ul className="mt-5 space-y-2.5 text-xs text-[#F4EFE8]/75">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.id}`}
                    className="transition hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Studio */}
          <div>
            <h3 className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B08D57]">
              Studio
            </h3>
            <ul className="mt-5 space-y-2.5 text-xs text-[#F4EFE8]/75">
              <li>
                <Link href="/studio" className="transition hover:text-white">
                  Manufacturing &amp; Craft
                </Link>
              </li>
              <li>
                <Link href="/studio#studio" className="transition hover:text-white">
                  ISO 9001:2015 Standards
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition hover:text-white">
                  Full Archive
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="transition hover:text-white">
                  Saved Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Dealers */}
          <div>
            <h3 className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B08D57]">
              Dealers &amp; Account
            </h3>
            <ul className="mt-5 space-y-2.5 text-xs text-[#F4EFE8]/75">
              <li>
                <Link href="/dealers" className="transition hover:text-white">
                  Dealer Tier Programme
                </Link>
              </li>
              <li>
                <Link href="/login" className="transition hover:text-white">
                  Sign In Portal
                </Link>
              </li>
              <li>
                <Link href="/account" className="transition hover:text-white">
                  My Account &amp; Rewards
                </Link>
              </li>
              <li>
                <Link href="/cart" className="transition hover:text-white">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B08D57]">
              Contact
            </h3>
            <div className="mt-5 space-y-3 text-xs leading-relaxed text-[#F4EFE8]/75">
              <p>{COMPANY_INFO.addressLines.join(", ")}</p>
              <p>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                  className="transition hover:text-white"
                >
                  {COMPANY_INFO.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="transition hover:text-white"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p className="pt-1 text-[11px] text-[#F4EFE8]/50">
                <Link href="/contact" className="hover:text-[#B08D57]">
                  Works &amp; Trade Desk →
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Legal Row */}
        <div className="flex flex-col items-start justify-between gap-4 py-8 text-[11px] text-[#F4EFE8]/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.brandName} ·{" "}
            {COMPANY_INFO.legalName} · CIN {COMPANY_INFO.cin}
          </p>
          <p className="uppercase tracking-[0.16em]">
            Prototype — Demo Pricing &amp; Stock Data
          </p>
        </div>

        {/* Giant Faded Editorial Wordmark */}
        <div className="-mx-2 pb-4 pt-4">
          <Wordmark variant="footer" />
        </div>
      </div>
    </footer>
  );
}
