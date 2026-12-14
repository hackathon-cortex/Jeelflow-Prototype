"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShoppingCart,
  Menu,
  X,
  Phone,
  Mail,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Info,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { COMPANY_INFO } from "@/data/company";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { SearchBar } from "@/components/SearchBar";

export function Navbar() {
  const pathname = usePathname();
  const { totalItemsCount, isHydrated, toast, dismissToast } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Catalogue" },
    { href: "/cart", label: "Cart" },
    { href: "/checkout", label: "Checkout" },
  ];

  return (
    <>
      {/* Top Industrial Utility Bar */}
      <div className="bg-[#0f172a] text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-semibold text-white">
              {COMPANY_INFO.legalName}
            </span>
            <span className="hidden items-center gap-1 text-slate-300 md:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0da0d8]" />
              {COMPANY_INFO.certification}
            </span>
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              className="hidden items-center gap-1 text-slate-300 hover:text-white sm:inline-flex"
            >
              <Phone className="h-3 w-3 text-[#0da0d8]" />
              {COMPANY_INFO.phone}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden items-center gap-1 text-slate-300 hover:text-white lg:inline-flex"
            >
              <Mail className="h-3 w-3 text-[#0da0d8]" />
              {COMPANY_INFO.email}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded bg-[#f7941f]/15 px-2 py-0.5 font-semibold text-[#fbbf24] ring-1 ring-[#f7941f]/40">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f7941f]" />
              PROTOTYPE DEMO MODE • RAZORPAY READY
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-3 focus:outline-none"
              aria-label="JeelFlow Home"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/jeelflow/logo-dark.png"
                alt="JeelFlow Pipes & Fittings"
                className="h-10 w-auto object-contain sm:h-11"
              />
              <div className="hidden border-l border-slate-200 pl-3 xl:block">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0da0d8]">
                  Direct Online Store
                </p>
                <p className="text-xs text-slate-500">Payment Gateway Prototype</p>
              </div>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                      active
                        ? "bg-[#e6f6fc] text-[#0980ae] font-semibold"
                        : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="hidden max-w-md flex-1 md:block">
            <SearchBar />
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/cart"
              className="relative inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 transition hover:border-[#0da0d8] hover:text-[#0980ae]"
              aria-label={`Shopping cart with ${totalItemsCount} items`}
            >
              <ShoppingCart className="h-4 w-4 text-[#0da0d8]" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex min-w-[22px] items-center justify-center rounded-full bg-[#0da0d8] px-1.5 py-0.5 text-xs font-bold text-white">
                {isHydrated ? totalItemsCount : 0}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Category Quick Strip (Desktop) */}
        <div className="hidden border-t border-slate-100 bg-slate-50 lg:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 overflow-x-auto px-4 py-1.5 text-xs sm:px-6 lg:px-8">
            <div className="flex items-center gap-1.5">
              <span className="mr-1 font-semibold uppercase tracking-wider text-slate-500">
                Categories:
              </span>
              {PRODUCT_CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.id}`}
                  className="whitespace-nowrap rounded px-2.5 py-1 font-medium text-slate-700 transition hover:bg-white hover:text-[#0da0d8] hover:shadow-xs"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
            <Link
              href="/products"
              className="whitespace-nowrap font-semibold text-[#0da0d8] hover:underline"
            >
              View Full Catalogue →
            </Link>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="mb-4 md:hidden">
              <SearchBar />
            </div>
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 border-t border-slate-100 pt-3">
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Product Categories
              </p>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products?category=${cat.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-[#e6f6fc] hover:text-[#0980ae]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-lg border border-slate-200 bg-slate-900 px-4 py-3 text-sm text-white shadow-xl"
        >
          {toast.tone === "success" && (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          )}
          {toast.tone === "error" && (
            <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" />
          )}
          {toast.tone === "info" && (
            <Info className="h-5 w-5 shrink-0 text-[#0da0d8]" />
          )}
          <span className="flex-1">{toast.text}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
