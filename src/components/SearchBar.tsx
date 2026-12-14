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
}

export function SearchBar({
  value,
  initialQuery = "",
  onSearchChange,
  placeholder = "Search uPVC, cPVC, SWR, HDPE pipes, brass valves, SKU...",
  navigateOnSubmit = true,
  className = "",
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

  return (
    <form
      onSubmit={handleSubmit}
      className={`relative flex w-full items-center ${className}`}
      role="search"
      aria-label="Product catalogue search"
    >
      <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
      <input
        type="search"
        value={query}
        onChange={(e) => handleInput(e.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
        className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-24 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0da0d8] focus:outline-none focus:ring-2 focus:ring-[#0da0d8]/20"
      />
      {query && (
        <button
          type="button"
          onClick={() => handleInput("")}
          aria-label="Clear search"
          className="absolute right-20 rounded p-1 text-slate-400 hover:text-slate-600"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      <button
        type="submit"
        className="absolute right-1.5 rounded-md bg-[#0da0d8] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0980ae]"
      >
        Search
      </button>
    </form>
  );
}
