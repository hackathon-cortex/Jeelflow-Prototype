"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import type { CartItem as CartItemType } from "@/types";
import { formatINR } from "@/lib/pricing";
import { QuantitySelector } from "@/components/QuantitySelector";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (variantId: string, quantity: number) => void;
  onRemove: (variantId: string) => void;
  compact?: boolean;
}

export function CartItem({
  item,
  onUpdateQuantity,
  onRemove,
  compact = false,
}: CartItemProps) {
  const lineTotal = item.demoPrice * item.quantity;

  return (
    <div
      className={`flex flex-col gap-4 border-b border-[#E4DDD3] py-6 ${
        compact ? "" : "sm:flex-row sm:items-center sm:justify-between"
      }`}
    >
      <div className="flex items-center gap-4">
        <Link
          href={`/products/${item.slug}`}
          className="flex h-20 w-20 shrink-0 items-center justify-center border border-[#E4DDD3]/70 bg-[#F0E9DF] p-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
        >
          <Image
            src={item.image}
            alt={item.name}
            width={64}
            height={64}
            className="max-h-14 w-auto object-contain mix-blend-multiply"
          />
        </Link>

        <div className="min-w-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#8D6E3F]">
            {item.categoryName}
          </p>
          <Link
            href={`/products/${item.slug}`}
            className="mt-0.5 block truncate font-display text-sm font-medium text-[#111111] transition hover:text-[#8D6E3F] sm:text-base"
          >
            {item.name}
          </Link>

          <p className="mt-1 text-xs text-[#525252]">
            {item.selectedSize ? `${item.selectedSize} · ` : ""}
            <span className="tabular-nums text-[#111111]">
              {formatINR(item.demoPrice)}
            </span>{" "}
            <span className="text-[11px]">({item.unitLabel})</span>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <QuantitySelector
          quantity={item.quantity}
          onChange={(qty) => onUpdateQuantity(item.variantId, qty)}
          label={`Quantity for ${item.name}`}
        />

        <div className="min-w-[92px] text-right">
          <p className="font-display text-sm font-semibold tabular-nums text-[#111111] sm:text-base">
            {formatINR(lineTotal)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onRemove(item.variantId)}
          aria-label={`Remove ${item.name} from cart`}
          className="p-2 text-[#525252] transition hover:text-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
