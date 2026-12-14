"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "@/types";
import { formatINR } from "@/lib/pricing";
import { QuantitySelector } from "@/components/QuantitySelector";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (variantId: string, quantity: number) => void;
  onRemove: (variantId: string) => void;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const lineTotal = item.demoPrice * item.quantity;

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_16px_rgba(15,23,42,0.03)] sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <Link
          href={`/products/${item.slug}`}
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 p-2.5"
        >
          <Image
            src={item.image}
            alt={item.name}
            width={64}
            height={64}
            className="max-h-14 w-auto object-contain"
          />
        </Link>

        <div className="min-w-0">
          <Link
            href={`/products/${item.slug}`}
            className="block truncate text-sm font-bold text-slate-900 hover:text-[#0da0d8] sm:text-base"
          >
            {item.name}
          </Link>

          {item.selectedSize && (
            <p className="mt-0.5 text-xs text-slate-500">
              Variant:{" "}
              <span className="font-semibold text-slate-700">{item.selectedSize}</span>
            </p>
          )}

          <p className="mt-1 text-xs text-slate-500">
            <span className="font-semibold tabular-nums text-slate-700">
              {formatINR(item.demoPrice)}
            </span>{" "}
            <span className="text-[11px]">({item.unitLabel})</span>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 sm:border-t-0 sm:pt-0">
        <QuantitySelector
          quantity={item.quantity}
          onChange={(qty) => onUpdateQuantity(item.variantId, qty)}
          label={`Quantity for ${item.name}`}
        />

        <div className="min-w-[96px] text-right">
          <p className="text-sm font-bold tabular-nums text-slate-900 sm:text-base">
            {formatINR(lineTotal)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onRemove(item.variantId)}
          aria-label={`Remove ${item.name} from cart`}
          className="rounded-xl p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
