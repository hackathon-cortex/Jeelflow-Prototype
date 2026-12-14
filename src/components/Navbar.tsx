"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ShoppingCart,
  Menu,
  X,
  Phone,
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
  const isHome = pathname === "/";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = isHome && !scrolled && !megaOpen && !mobileOpen;

  const anchorLinks = [{ href: "/#about", label: "About" }];

  return (
    <>
      {/* Main Navigation Header */}
      <header
        className={`${
          isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
        } z-40 transition-all duration-300 ${
          isTransparent
            ? "bg-transparent text-white"
            : "border-b border-slate-200/80 bg-white/95 text-slate-900 shadow-sm backdrop-blur-md"
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          {/* Left: Brand + Primary Nav (Home -> About -> Products) */}
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className={`flex shrink-0 items-center rounded-xl transition focus:outline-none ${
                isTransparent ? "bg-white/95 px-2.5 py-1 shadow-xs" : ""
              }`}
              aria-label="JeelFlow Home"
            >
              <Image
                src="/images/jeelflow/logo-dark.png"
                alt="JeelFlow Pipes & Fittings"
                width={136}
                height={40}
                className="h-9 w-auto object-contain"
                priority
              />
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              <Link
                href="/"
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isTransparent
                    ? "text-white/90 hover:bg-white/10 hover:text-white"
                    : pathname === "/"
                    ? "bg-[#e6f6fc] font-semibold text-[#0980ae]"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                Home
              </Link>

              {anchorLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isTransparent
                      ? "text-white/90 hover:bg-white/10 hover:text-white"
                      : pathname === link.href
                      ? "bg-[#e6f6fc] font-semibold text-[#0980ae]"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <div className="relative" onMouseEnter={() => setMegaOpen(true)}>
                <Link
                  href="/products"
                  onClick={() => setMegaOpen(false)}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isTransparent
                      ? "text-white/90 hover:bg-white/10 hover:text-white"
                      : pathname.startsWith("/products")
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
            </nav>
          </div>

          {/* Center-Right: Compact Search */}
          <div className="hidden max-w-[240px] flex-1 xl:block">
            <SearchBar
              compact
              tone={isTransparent ? "glass" : "light"}
              placeholder="Search products..."
            />
          </div>

          {/* Right: Phone, Compare, Wishlist, Account, Cart */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              className={`hidden items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition 2xl:inline-flex ${
                isTransparent
                  ? "text-white/85 hover:bg-white/10 hover:text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
              title="Call JeelFlow Works"
            >
              <Phone className="h-3.5 w-3.5 text-[#0da0d8]" />
              {COMPANY_INFO.phone}
            </a>

            {isHydrated && compareIds.length > 0 && (
              <Link
                href="/products#compare"
                className={`hidden items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition sm:inline-flex ${
                  isTransparent
                    ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0da0d8] hover:text-[#0980ae]"
                }`}
                title="Compare selected products"
              >
                <Scale className="h-3.5 w-3.5 text-[#0da0d8]" />
                <span>{compareIds.length}</span>
              </Link>
            )}

            <Link
              href="/products?wishlist=1"
              className={`relative hidden items-center justify-center rounded-xl border p-2 transition sm:inline-flex ${
                isTransparent
                  ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#0da0d8] hover:text-[#0980ae]"
              }`}
              aria-label="Saved wishlist items"
              title="Saved wishlist"
            >
              <Heart className="h-4 w-4" />
              {isHydrated && wishlistIds.length > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0da0d8] px-1 text-[10px] font-bold text-white">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <Link
              href="/login"
              className={`hidden items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition md:inline-flex ${
                isTransparent
                  ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0da0d8] hover:text-[#0980ae]"
              }`}
            >
              <User className="h-3.5 w-3.5 text-[#0da0d8]" />
              <span>{user ? user.role : "Login"}</span>
            </Link>

            <Link
              href="/cart"
              className={`relative inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                isTransparent
                  ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                  : "border-slate-200 bg-white text-slate-800 hover:border-[#0da0d8] hover:text-[#0980ae]"
              }`}
              aria-label={`Shopping cart with ${totalItemsCount} items`}
            >
              <ShoppingCart className="h-4 w-4 text-[#0da0d8]" />
              <span className="hidden sm:inline">Cart</span>
              {isHydrated && totalItemsCount > 0 && (
                <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-[#0da0d8] px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-white">
                  {totalItemsCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className={`inline-flex items-center justify-center rounded-xl border p-2 transition lg:hidden ${
                isTransparent
                  ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                  : "border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega-Menu Panel */}
        {megaOpen && (
          <div className="hidden border-t border-slate-200 bg-white text-slate-900 shadow-xl lg:block">
            <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0da0d8]">
                    JeelFlow &amp; Waterzone Portfolio
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    Complete Piping, Brass &amp; Pumping Categories
                  </p>
                </div>
                <Link
                  href="/products"
                  onClick={() => setMegaOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0da0d8] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0980ae]"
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
                    className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 transition hover:-translate-y-0.5 hover:border-[#0da0d8] hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200/70 bg-white p-1.5">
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
                        {cat.shortName}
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
          <div className="border-t border-slate-200 bg-white px-4 py-5 text-slate-900 shadow-lg lg:hidden">
            <div className="mb-4">
              <SearchBar compact placeholder="Search products..." />
            </div>
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
              >
                Home
              </Link>
              {anchorLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/products"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
              >
                Products Catalogue
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0980ae] hover:bg-[#e6f6fc]"
              >
                Demo Portal ({user ? `${user.customerCode} • ${user.role}` : "Login"})
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Global Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white shadow-xl"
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
