"use client";

import React, { useState } from "react";
import type { ProductDTO, ProductVariantDTO } from "@/types";
import { formatINR } from "@/lib/pricing";

interface SpecTableProps {
  product: ProductDTO;
  activeVariant?: ProductVariantDTO;
  effectiveUnitPrice: number;
}

type SpecTab = "dimensions" | "material" | "standards" | "bulk";

export function SpecTable({
  product,
  activeVariant,
  effectiveUnitPrice,
}: SpecTableProps) {
  const [activeTab, setActiveTab] = useState<SpecTab>("dimensions");

  const tabs: Array<{ id: SpecTab; label: string }> = [
    { id: "dimensions", label: "Dimensions & SKU" },
    { id: "material", label: "Material Specs" },
    { id: "standards", label: "Standards" },
    { id: "bulk", label: "Bulk Scheme" },
  ];

  const bulkMin = activeVariant?.bulkMinQty ?? 100;
  const bulkDiscount = activeVariant?.bulkDiscountPct ?? 6;
  const bulkRate =
    Math.round(effectiveUnitPrice * (1 - bulkDiscount / 100) * 100) / 100;

  return (
    <section className="mt-16 border-t border-[#E4DDD3] pt-12">
      {/* Hairline Tabs */}
      <div
        className="no-scrollbar flex gap-8 overflow-x-auto border-b border-[#E4DDD3]"
        role="tablist"
        aria-label="Product technical details"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 border-b-2 pb-3 text-[11px] font-medium uppercase tracking-[0.2em] transition focus:outline-none ${
                active
                  ? "border-[#111111] text-[#111111]"
                  : "border-transparent text-[#525252] hover:text-[#111111]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === "dimensions" && (
          <div className="border border-[#E4DDD3]">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-[#E4DDD3]">
                {activeVariant && (
                  <tr>
                    <th className="w-2/5 bg-[#FAF7F2] px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#525252]">
                      Variant SKU
                    </th>
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#111111]">
                      {activeVariant.sku}
                    </td>
                  </tr>
                )}
                {activeVariant && (
                  <tr>
                    <th className="w-2/5 bg-[#FAF7F2] px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#525252]">
                      Size / Rating
                    </th>
                    <td className="px-5 py-3.5 text-[#111111]">
                      {activeVariant.sizeLabel}
                      {activeVariant.pressureClass
                        ? ` (${activeVariant.pressureClass})`
                        : ""}
                    </td>
                  </tr>
                )}
                {activeVariant && (
                  <tr>
                    <th className="w-2/5 bg-[#FAF7F2] px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#525252]">
                      Unit Basis
                    </th>
                    <td className="px-5 py-3.5 text-[#111111]">
                      {activeVariant.unitLabel}
                    </td>
                  </tr>
                )}
                {product.specs.map((row) => (
                  <tr key={row.label}>
                    <th className="w-2/5 bg-[#FAF7F2] px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#525252]">
                      {row.label}
                    </th>
                    <td className="px-5 py-3.5 text-[#111111]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "material" && (
          <div className="grid grid-cols-1 divide-y divide-[#E4DDD3] border border-[#E4DDD3] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
                Compound &amp; Alloy
              </p>
              <p className="mt-2 font-display text-lg font-medium text-[#111111]">
                {product.material ?? "Virgin Polymer / Precision Hardware"}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                {product.description}
              </p>
            </div>
            <div className="p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
                Application &amp; Line
              </p>
              <p className="mt-2 font-display text-lg font-medium text-[#111111]">
                {product.application ?? "Architectural & Agricultural Fluid Lines"}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                Brand Line: <strong className="text-[#111111]">{product.subBrand}</strong>
                {" • "}HSN Reference:{" "}
                <span className="font-mono text-xs text-[#111111]">
                  {product.hsnCode}
                </span>
              </p>
            </div>
          </div>
        )}

        {activeTab === "standards" && (
          <div className="border border-[#E4DDD3] p-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
                  Reference Standard
                </p>
                <p className="mt-2 font-mono text-sm font-semibold text-[#111111]">
                  {product.standardRef ?? "Manufacturer Engineering Spec"}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
                  Quality Management
                </p>
                <p className="mt-2 text-sm font-medium text-[#111111]">
                  ISO 9001:2015 Certified Works
                </p>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D6E3F]">
                  Plant Inspection
                </p>
                <p className="mt-2 text-sm text-[#525252]">
                  Hydrostatic pressure, dimensional concentricity, and lot batch checks at Paddhari, Rajkot.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "bulk" && (
          <div className="border border-[#E4DDD3]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E4DDD3] bg-[#FAF7F2] text-[10px] font-medium uppercase tracking-[0.18em] text-[#525252]">
                <tr>
                  <th className="px-5 py-3.5">Order Slab</th>
                  <th className="px-5 py-3.5">Incentive (Demo)</th>
                  <th className="px-5 py-3.5 text-right">Indicative Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DDD3]">
                <tr>
                  <td className="px-5 py-3.5 text-[#111111]">
                    1 – {bulkMin - 1} units
                  </td>
                  <td className="px-5 py-3.5 text-[#525252]">Active Tier Rate</td>
                  <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-[#111111]">
                    {formatINR(effectiveUnitPrice)}
                  </td>
                </tr>
                <tr className="bg-[#FAF7F2]/60">
                  <td className="px-5 py-3.5 font-semibold text-[#111111]">
                    Buy {bulkMin}+ units
                  </td>
                  <td className="px-5 py-3.5 font-medium text-[#8D6E3F]">
                    Save {bulkDiscount}% (Demo Bulk Slab)
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-[#111111]">
                    {formatINR(bulkRate)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
