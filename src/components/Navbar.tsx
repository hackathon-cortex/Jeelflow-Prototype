"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
  ChevronDown,
  ArrowRight,
  User,
  Heart,
  Scale,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { COMPANY_INFO } from "@/data/company";
import { SearchBar } from "@/components/SearchBar";
import type { ProductCategory } from "@/types";

interface NavbarProps {
  categories: ProductCategory[];
}

export function Navbar({ categories }: NavbarProps) {
  const pathname = usePathname();
  const { user } = useAuth();
  const {
    totalItemsCount,
    wishlistIds,
    compareIds,
    isHydrated,
    toast,
    dismissToast,
  } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/infrastructure", label: "Infrastructure" },
    { href: "/quality", label: "Quality & ISO" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      {/* Top Manufacturer Strip */}
      <div className="bg-[#08111d] text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-semibold tracking-wide text-white">
              {COMPANY_INFO.legalName}
            </span>
            <span className="hidden items-center gap-1.5 text-slate-300 md:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0da0d8]" />
              {COMPANY_INFO.certification}
            </span>
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              className="hidden items-center gap-1.5 text-slate-300 transition hover:text-white sm:inline-flex"
            >
              <Phone className="h-3 w-3 text-[#0da0d8]" />
              {COMPANY_INFO.phone}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden items-center gap-1.5 text-slate-300 transition hover:text-white lg:inline-flex"
            >
              <Mail className="h-3 w-3 text-[#0da0d8]" />
              {COMPANY_INFO.email}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded bg-slate-800 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200 ring-1 ring-slate-700 transition hover:border-[#0da0d8] hover:text-white"
            >
              <User className="h-3 w-3 text-[#0da0d8]" />
              {user ? (
                <span>
                  {user.customerCode} • {user.tier} {user.role}
                </span>
              ) : (
                <span>Account Login</span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header
        className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur"
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2.5 focus:outline-none"
              aria-label="JeelFlow Home"
            >
              <Image
                src="/images/jeelflow/logo-dark.png"
                alt="JeelFlow Pipes & Fittings"
                width={148}
                height={44}
                className="h-10 w-auto object-contain"
                priority
              />
            </Link>

            <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
              <Link
                href="/"
                className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                  pathname === "/"
                    ? "bg-[#e6f6fc] font-semibold text-[#0980ae]"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                Home
              </Link>

              {/* Products Mega-Menu Trigger */}
              <div
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
              >
                <Link
                  href="/products"
                  onClick={() => setMegaOpen(false)}
                  className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition ${
                    pathname.startsWith("/products")
                      ? "bg-[#e6f6fc] font-semibold text-[#0980ae]"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  Products
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition ${megaOpen ? "rotate-180" : ""}`}
                  />
                </Link>
              </div>

              {navLinks.slice(1).map((link) => {
                const active = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition ${
                      active
                        ? "bg-[#e6f6fc] font-semibold text-[#0980ae]"
                        : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="hidden max-w-xs flex-1 xl:block">
            <SearchBar placeholder="Search pipes, SKU, ASTM..." />
          </div>

          <div className="flex items-center gap-2">
            {isHydrated && compareIds.length > 0 && (
              <Link
                href="/products#compare"
                className="hidden items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#0da0d8] hover:text-[#0980ae] sm:inline-flex"
                title="Compare selected products"
              >
                <Scale className="h-3.5 w-3.5 text-[#0da0d8]" />
                <span>Compare ({compareIds.length})</span>
              </Link>
            )}

            <Link
              href="/products?wishlist=1"
              className="relative hidden items-center justify-center rounded-md border border-slate-200 bg-white p-2 text-slate-700 transition hover:border-[#0da0d8] hover:text-[#0980ae] sm:inline-flex"
              aria-label="Saved wishlist items"
              title="Saved wishlist"
            >
              <Heart className="h-4 w-4" />
              {isHydrated && wishlistIds.length > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#f7941f] px-1 text-[10px] font-bold text-slate-950">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              className="relative inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 transition hover:border-[#0da0d8] hover:text-[#0980ae]"
              aria-label={`Shopping cart with ${totalItemsCount} items`}
            >
              <ShoppingCart className="h-4 w-4 text-[#0da0d8]" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex min-w-[22px] items-center justify-center rounded-full bg-[#0da0d8] px-1.5 py-0.5 text-xs font-bold tabular-nums text-white">
                {isHydrated ? totalItemsCount : 0}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center rounded-md border border-slate-300 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega-Menu Panel */}
        {megaOpen && (
          <div className="hidden border-t border-slate-200 bg-white shadow-xl lg:block">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0da0d8]">
                    JeelFlow &amp; Waterzone Portfolio
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    Complete Fluid Management &amp; Pumping Categories
                  </p>
                </div>
                <Link
                  href="/products"
                  onClick={() => setMegaOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0da0d8] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0980ae]"
                >
                  View Full Catalogue
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products?category=${cat.id}`}
                    onClick={() => setMegaOpen(false)}
                    className="group flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3 transition hover:border-[#0da0d8] hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white p-1.5">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        width={40}
                        height={40}
                        className="h-9 w-9 object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900 group-hover:text-[#0da0d8]">
                        {cat.name}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-slate-500">
                        {cat.standards}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="mb-4 xl:hidden">
              <SearchBar />
            </div>
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
              >
                Home
              </Link>
              <Link
                href="/products"
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
              >
                All Products Catalogue
              </Link>
              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-semibold text-[#0980ae] hover:bg-[#e6f6fc]"
              >
                Account Portal ({user ? user.customerCode : "Login"})
              </Link>
            </nav>

            <div className="mt-4 border-t border-slate-100 pt-3">
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Categories
              </p>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {categories.map((cat) => (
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
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-lg border border-slate-700 bg-[#08111d] px-4 py-3 text-sm text-white shadow-xl"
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
