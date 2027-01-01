"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (nextQty: number) => void;
  min?: number;
  max?: number;
  label?: string;
}

export function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 999,
  label = "Quantity",
}: QuantitySelectorProps) {
  const decrement = () => {
    if (quantity > min) onChange(quantity - 1);
  };

  const increment = () => {
    if (quantity < max) onChange(quantity + 1);
  };

  return (
    <div
      className="inline-flex items-center border border-[#E4DDD3] bg-white"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={decrement}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className="flex h-11 w-10 items-center justify-center text-[#111111] transition hover:bg-[#F4EFE8] disabled:opacity-35"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <input
        type="number"
        min={min}
        max={max}
        value={quantity}
        aria-label={label}
        onChange={(e) => {
          const parsed = parseInt(e.target.value, 10);
          if (!Number.isNaN(parsed)) {
            onChange(Math.max(min, Math.min(max, parsed)));
          }
        }}
        className="h-11 w-12 border-x border-[#E4DDD3] bg-transparent text-center text-xs font-semibold text-[#111111] tabular-nums focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <button
        type="button"
        onClick={increment}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className="flex h-11 w-10 items-center justify-center text-[#111111] transition hover:bg-[#F4EFE8] disabled:opacity-35"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
