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
  placeholder = "Search pipes, brass fittings, pumps...",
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
      router.push(
        trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products"
      );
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
        className={`pointer-events-none absolute left-0 h-4 w-4 ${
          isGlass ? "text-white/70" : "text-[#525252]"
        }`}
      />
      <input
        type="search"
        value={query}
        onChange={(e) => handleInput(e.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
        className={`w-full border-b bg-transparent pl-7 text-sm transition focus:outline-none ${
          compact ? "py-2 pr-14" : "py-2.5 pr-16"
        } ${
          isGlass
            ? "border-white/30 text-white placeholder:text-white/55 focus:border-[#B08D57]"
            : "border-[#E4DDD3] text-[#111111] placeholder:text-[#525252]/65 focus:border-[#111111]"
        }`}
      />
      {query && (
        <button
          type="button"
          onClick={() => handleInput("")}
          aria-label="Clear search"
          className={`absolute p-1 ${compact ? "right-10" : "right-12"} ${
            isGlass
              ? "text-white/60 hover:text-white"
              : "text-[#525252] hover:text-[#111111]"
          }`}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
      <button
        type="submit"
        className={`absolute right-0 text-[10px] font-semibold uppercase tracking-[0.18em] transition ${
          isGlass
            ? "text-[#B08D57] hover:text-white"
            : "text-[#111111] hover:text-[#8D6E3F]"
        }`}
      >
        Search
      </button>
    </form>
  );
}
