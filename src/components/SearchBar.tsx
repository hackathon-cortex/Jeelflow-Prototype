"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  value?: string;
  initialQuery?: string;
  onSearchChange?: (query: string) => void;
  placeholder?: string;
  navigateOnSubmit?: boolean;
  className?: string;
  tone?: "light" | "glass";
  compact?: boolean;
}

export function SearchBar({
  value,
  initialQuery = "",
  onSearchChange,
  placeholder = "Search pipes, pumps, fittings...",
  navigateOnSubmit = true,
  className = "",
  tone = "light",
  compact = false,
}: SearchBarProps) {
  const [internalQuery, setInternalQuery] = useState(initialQuery);
  const router = useRouter();

  const query = value !== undefined ? value : internalQuery;

  const handleInput = (val: string) => {
    if (value === undefined) {
      setInternalQuery(val);
    }
    if (onSearchChange) {
      onSearchChange(val);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (navigateOnSubmit) {
      const trimmed = query.trim();
      router.push(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products");
    }
  };

  const isGlass = tone === "glass";

  return (
    <form
      onSubmit={handleSubmit}
      className={`relative flex w-full items-center ${className}`}
      role="search"
      aria-label="Product catalogue search"
    >
      <Search
        className={`pointer-events-none absolute left-3.5 h-4 w-4 ${
          isGlass ? "text-white/70" : "text-slate-400"
        }`}
      />
      <input
        type="search"
        value={query}
        onChange={(e) => handleInput(e.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
        className={`w-full rounded-xl border pl-10 text-sm transition focus:outline-none focus:ring-2 ${
          compact ? "py-2 pr-16" : "py-2.5 pr-24"
        } ${
          isGlass
            ? "border-white/25 bg-white/10 text-white placeholder:text-white/70 backdrop-blur-md focus:border-[#0da0d8] focus:ring-[#0da0d8]/30"
            : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-[#0da0d8] focus:bg-white focus:ring-[#0da0d8]/20"
        }`}
      />
      {query && (
        <button
          type="button"
          onClick={() => handleInput("")}
          aria-label="Clear search"
          className={`absolute rounded p-1 ${
            compact ? "right-14" : "right-20"
          } ${isGlass ? "text-white/70 hover:text-white" : "text-slate-400 hover:text-slate-600"}`}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
      <button
        type="submit"
        className={`absolute right-1.5 rounded-lg bg-[#0da0d8] font-semibold text-white transition hover:bg-[#0980ae] ${
          compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs"
        }`}
      >
        Go
      </button>
    </form>
  );
}
