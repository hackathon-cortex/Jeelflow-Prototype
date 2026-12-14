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
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <Link
          href={`/products/${item.slug}`}
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-slate-50 p-2"
        >
          <Image
            src={item.image}
            alt={item.name}
            width={64}
            height={64}
            className="max-h-16 w-auto object-contain"
          />
        </Link>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0da0d8]">
              {item.categoryName}
            </span>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600">
              {item.sku}
            </span>
          </div>

          <Link
            href={`/products/${item.slug}`}
            className="mt-0.5 block text-sm font-bold text-slate-900 hover:text-[#0da0d8] sm:text-base"
          >
            {item.name}
          </Link>

          {item.selectedSize && (
            <p className="mt-0.5 text-xs text-slate-600">
              Variant: <strong className="text-slate-800">{item.selectedSize}</strong>
            </p>
          )}

          <p className="mt-1 text-xs text-slate-500">
            Unit Rate:{" "}
            <strong className="tabular-nums text-slate-800">
              {formatINR(item.demoPrice)}
            </strong>{" "}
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

        <div className="min-w-[100px] text-right">
          <p className="text-sm font-bold tabular-nums text-slate-900 sm:text-base">
            {formatINR(lineTotal)}
          </p>
          <p className="text-[10px] font-medium uppercase text-slate-500">
            Line Total
          </p>
        </div>

        <button
          type="button"
          onClick={() => onRemove(item.variantId)}
          aria-label={`Remove ${item.name} from cart`}
          className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
