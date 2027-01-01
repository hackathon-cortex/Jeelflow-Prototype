"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Search,
  Heart,
  Menu,
  X,
  CheckCircle2,
  AlertCircle,
  Info,
  ChevronDown,
  User,
  Package,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { SearchBar } from "@/components/SearchBar";
import type { ProductCategory } from "@/types";

interface NavbarProps {
  categories: ProductCategory[];
}

export function Navbar({ categories }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const isHome = pathname === "/";

  const { user, logout } = useAuth();
  const {
    totalItemsCount,
    wishlistIds,
    isHydrated,
    openCartDrawer,
    toast,
    dismissToast,
  } = useCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [collectionsHover, setCollectionsHover] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setSearchOpen(false);
        setAccountMenuOpen(false);
        setCollectionsHover(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(e.target as Node)
      ) {
        setAccountMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const handleLogout = async () => {
    setAccountMenuOpen(false);
    setMobileOpen(false);
    await logout();
    router.push("/");
    router.refresh();
  };

  const isTransparent =
    isHome && !scrolled && !collectionsHover && !mobileOpen && !searchOpen;

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Collections", hasCollections: true },
    { href: "/studio", label: "Studio" },
    { href: "/dealers", label: "Dealers" },
    { href: "/contact", label: "Contact" },
  ];

  const userInitials = user?.name
    ? user.name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("")
    : "JF";

  return (
    <>
      <header
        onMouseLeave={() => setCollectionsHover(false)}
        className={`${
          isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
        } z-40 transition-colors duration-300 ${
          isTransparent
            ? "bg-transparent text-white"
            : "border-b border-[#E4DDD3] bg-[#FAF7F2]/95 text-[#111111] backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-6 px-6 sm:h-[72px] sm:px-10">
          {/* Left Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {navItems.map((item) => {
              const active =
                item.href === "/products"
                  ? pathname.startsWith("/products")
                  : pathname === item.href;

              return (
                <div
                  key={item.href}
                  onMouseEnter={() =>
                    setCollectionsHover(Boolean(item.hasCollections))
                  }
                  className="relative"
                >
                  <Link
                    href={item.href}
                    onClick={() => setCollectionsHover(false)}
                    className={`group relative inline-flex items-center gap-1 py-1 text-[11px] font-medium uppercase tracking-[0.18em] transition focus:outline-none focus-visible:ring-2 ${
                      isTransparent
                        ? "text-white/90 hover:text-white focus-visible:ring-white"
                        : active
                        ? "text-[#111111]"
                        : "text-[#525252] hover:text-[#111111] focus-visible:ring-[#111111]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.hasCollections && (
                      <ChevronDown
                        className={`h-3 w-3 transition-transform duration-200 ${
                          collectionsHover ? "rotate-180" : ""
                        }`}
                      />
                    )}
                    <span
                      className={`absolute bottom-0 left-0 h-px w-full origin-left bg-[#B08D57] transition-transform duration-300 ${
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Center / Left Mobile Logo */}
          <Link
            href="/"
            className={`flex shrink-0 items-center transition focus:outline-none focus-visible:ring-2 ${
              isTransparent
                ? "bg-[#FAF7F2]/95 px-2.5 py-1 focus-visible:ring-white"
                : "focus-visible:ring-[#111111]"
            }`}
            aria-label="JeelFlow Home"
          >
            <Image
              src="/images/jeelflow/logo-dark.png"
              alt="JeelFlow Pipes & Fittings"
              width={136}
              height={38}
              className="h-8 w-auto object-contain"
              priority
            />
          </Link>

          {/* Right Functional Links */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle product search"
              aria-expanded={searchOpen}
              className={`inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition focus:outline-none focus-visible:ring-2 ${
                isTransparent
                  ? "text-white/90 hover:text-white focus-visible:ring-white"
                  : "text-[#111111] hover:text-[#8D6E3F] focus-visible:ring-[#111111]"
              }`}
            >
              <Search className="h-4 w-4" />
              <span className="hidden md:inline">Search</span>
            </button>

            <Link
              href="/wishlist"
              aria-label="Saved wishlist"
              className={`relative hidden items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition sm:inline-flex focus:outline-none focus-visible:ring-2 ${
                isTransparent
                  ? "text-white/90 hover:text-white focus-visible:ring-white"
                  : "text-[#111111] hover:text-[#8D6E3F] focus-visible:ring-[#111111]"
              }`}
            >
              <Heart className="h-4 w-4" />
              {isHydrated && wishlistIds.length > 0 && (
                <span className="tabular-nums text-[10px] font-semibold">
                  ({wishlistIds.length})
                </span>
              )}
            </Link>

            {/* Auth Controls */}
            {!user && (
              <Link
                href="/login"
                className={`hidden border px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition md:inline-block focus:outline-none focus-visible:ring-2 ${
                  isTransparent
                    ? "border-white/35 text-white hover:border-white hover:bg-white hover:text-[#111111] focus-visible:ring-white"
                    : "border-[#111111]/25 text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-white focus-visible:ring-[#111111]"
                }`}
              >
                Sign in
              </Link>
            )}

            {user?.role === "ADMIN" && (
              <div className="hidden items-center gap-3 md:flex">
                <span className="inline-flex items-center gap-1 border border-[#B08D57]/60 bg-[#111111] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F4EFE8]">
                  <ShieldCheck className="h-3 w-3 text-[#B08D57]" />
                  Admin
                </span>
                <Link
                  href="/admin/orders"
                  className={`text-[11px] font-medium uppercase tracking-[0.16em] transition ${
                    isTransparent
                      ? "text-white hover:text-[#B08D57]"
                      : "text-[#111111] hover:text-[#8D6E3F]"
                  }`}
                >
                  Orders
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`text-[11px] font-medium uppercase tracking-[0.16em] transition ${
                    isTransparent
                      ? "text-white/75 hover:text-white"
                      : "text-[#525252] hover:text-[#111111]"
                  }`}
                >
                  Logout
                </button>
              </div>
            )}

            {user?.role === "CUSTOMER" && (
              <div ref={accountMenuRef} className="relative hidden md:block">
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((prev) => !prev)}
                  aria-expanded={accountMenuOpen}
                  aria-haspopup="menu"
                  className={`inline-flex items-center gap-2 border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] transition ${
                    isTransparent
                      ? "border-white/35 bg-black/25 text-white hover:border-white"
                      : "border-[#E4DDD3] bg-white text-[#111111] hover:border-[#111111]"
                  }`}
                >
                  <span className="flex h-5 w-5 items-center justify-center bg-[#111111] text-[10px] font-semibold text-[#F4EFE8]">
                    {userInitials}
                  </span>
                  <span className="max-w-[84px] truncate">
                    {user.name.split(" ")[0]}
                  </span>
                  <ChevronDown
                    className={`h-3 w-3 transition-transform ${
                      accountMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {accountMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-56 border border-[#E4DDD3] bg-white py-1.5 text-[#111111] shadow-lg"
                  >
                    <div className="border-b border-[#E4DDD3] px-4 py-2.5">
                      <p className="truncate text-xs font-semibold text-[#111111]">
                        {user.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#8D6E3F]">
                        {user.customerId}
                      </p>
                    </div>
                    <Link
                      href="/account"
                      role="menuitem"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#111111] hover:bg-[#F4EFE8]"
                    >
                      <User className="h-3.5 w-3.5 text-[#B08D57]" />
                      My Account
                    </Link>
                    <Link
                      href="/account/orders"
                      role="menuitem"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#111111] hover:bg-[#F4EFE8]"
                    >
                      <Package className="h-3.5 w-3.5 text-[#B08D57]" />
                      My Orders
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 border-t border-[#E4DDD3] px-4 py-2 text-left text-xs font-medium text-[#525252] hover:bg-[#F4EFE8] hover:text-[#111111]"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Cart Trigger (count shown ONLY when cart has items) */}
            <button
              type="button"
              onClick={openCartDrawer}
              aria-label={`Open shopping cart${
                totalItemsCount > 0 ? ` (${totalItemsCount} items)` : ""
              }`}
              className={`inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition focus:outline-none focus-visible:ring-2 ${
                isTransparent
                  ? "text-white hover:text-[#B08D57] focus-visible:ring-white"
                  : "text-[#111111] hover:text-[#8D6E3F] focus-visible:ring-[#111111]"
              }`}
            >
              <span>Cart</span>
              {isHydrated && totalItemsCount > 0 && (
                <span className="tabular-nums font-semibold text-[#B08D57]">
                  ({totalItemsCount})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`inline-flex items-center justify-center p-1 transition lg:hidden ${
                isTransparent ? "text-white" : "text-[#111111]"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Expandable Search Drawer Strip */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-[#E4DDD3] bg-[#FAF7F2] px-6 py-4 text-[#111111]"
            >
              <div className="mx-auto flex max-w-[680px] items-center gap-3">
                <div className="flex-1">
                  <SearchBar
                    compact
                    tone="light"
                    placeholder="Search pipes, brass valves, SWR, submersible pumps..."
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-2 text-[#525252] hover:text-[#111111]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Desktop Collections Hover Panel */}
        <AnimatePresence>
          {collectionsHover && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="hidden border-t border-[#E4DDD3] bg-[#FAF7F2] text-[#111111] lg:block"
            >
              <div className="mx-auto max-w-[1360px] px-10 py-8">
                <div className="mb-5 flex items-baseline justify-between border-b border-[#E4DDD3] pb-3">
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
                    JeelFlow &amp; Waterzone Collections
                  </p>
                  <Link
                    href="/products"
                    onClick={() => setCollectionsHover(false)}
                    className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#111111] hover:text-[#8D6E3F]"
                  >
                    View All Collections →
                  </Link>
                </div>
                <div className="grid grid-cols-4 gap-px bg-[#E4DDD3] border border-[#E4DDD3]">
                  {categories.map((cat, idx) => (
                    <Link
                      key={cat.id}
                      href={`/products?category=${cat.id}`}
                      onClick={() => setCollectionsHover(false)}
                      className="group flex items-center gap-4 bg-white p-4 transition hover:bg-[#F4EFE8]"
                    >
                      <span className="font-display text-xs font-semibold tabular-nums text-[#B08D57]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-[#111111] group-hover:text-[#8D6E3F]">
                          {cat.name}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-[#525252]">
                          {cat.shortName}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Full-Screen Mobile Editorial Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111] px-6 py-6 text-[#F4EFE8] lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <span className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-[#B08D57]">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-[#F4EFE8] hover:text-[#B08D57]"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="my-6">
              <SearchBar compact tone="glass" placeholder="Search catalogue..." />
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-4">
              {[
                { href: "/", label: "Home" },
                { href: "/products", label: "Collections" },
                { href: "/studio", label: "Studio" },
                { href: "/dealers", label: "Dealers" },
                { href: "/wishlist", label: `Wishlist${wishlistIds.length > 0 ? ` (${wishlistIds.length})` : ""}` },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-3xl font-medium tracking-tight text-[#F4EFE8] transition hover:text-[#B08D57]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="space-y-3 border-t border-white/15 pt-5 text-xs uppercase tracking-[0.16em]">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openCartDrawer();
                  }}
                  className="font-medium text-[#F4EFE8] hover:text-[#B08D57]"
                >
                  Cart{totalItemsCount > 0 ? ` (${totalItemsCount})` : ""}
                </button>
                {!user ? (
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="border border-white/30 px-4 py-2 text-[#F4EFE8]"
                  >
                    Sign in
                  </Link>
                ) : user.role === "ADMIN" ? (
                  <div className="flex items-center gap-4">
                    <Link
                      href="/admin/orders"
                      onClick={() => setMobileOpen(false)}
                      className="text-[#B08D57]"
                    >
                      Admin Orders
                    </Link>
                    <button type="button" onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <Link
                      href="/account"
                      onClick={() => setMobileOpen(false)}
                      className="text-[#B08D57]"
                    >
                      {user.customerId}
                    </Link>
                    <button type="button" onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editorial Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 border border-[#E4DDD3] bg-[#111111] px-4 py-3 text-xs text-[#F4EFE8] shadow-lg"
        >
          {toast.tone === "success" && (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B08D57]" />
          )}
          {toast.tone === "error" && (
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
          )}
          {toast.tone === "info" && (
            <Info className="h-4 w-4 shrink-0 text-[#B08D57]" />
          )}
          <span className="flex-1">{toast.text}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-white/60 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
