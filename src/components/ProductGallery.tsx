"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface ProductGalleryProps {
  productName: string;
  mainImage: string;
  categoryImage?: string;
  standardRef?: string | null;
}

export function ProductGallery({
  productName,
  mainImage,
  standardRef,
}: ProductGalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const views = [
    {
      label: "Profile",
      src: mainImage,
      imgClass: "object-contain p-10 sm:p-16 mix-blend-multiply",
    },
    {
      label: "Macro Detail",
      src: mainImage,
      imgClass: "object-contain scale-[1.28] p-8 sm:p-12 mix-blend-multiply",
    },
    {
      label: "Studio Context",
      src: "/images/jeelflow/hero-pipes-2.jpg",
      imgClass: "object-cover",
    },
  ];

  const activeView = views[activeIndex] ?? views[0];

  return (
    <div className="space-y-4">
      {/* Main Architectural Stage */}
      <div className="group relative aspect-square overflow-hidden border border-[#E4DDD3] bg-[#F0E9DF] sm:aspect-[4/5]">
        <motion.div
          key={activeIndex}
          initial={prefersReducedMotion ? false : { opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex h-full w-full items-center justify-center"
        >
          <Image
            src={activeView.src}
            alt={`${productName} — ${activeView.label}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className={`${activeView.imgClass} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
          />
        </motion.div>

        {standardRef && (
          <span className="pointer-events-none absolute bottom-4 left-4 border border-[#111111]/15 bg-[#FAF7F2]/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#111111] backdrop-blur-xs">
            {standardRef}
          </span>
        )}
      </div>

      {/* Minimal Thumbnails */}
      <div className="grid grid-cols-3 gap-3">
        {views.map((view, idx) => {
          const active = activeIndex === idx;
          return (
            <button
              key={view.label}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${view.label}`}
              aria-pressed={active}
              className={`group relative aspect-[4/3] overflow-hidden border bg-[#F0E9DF] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] ${
                active
                  ? "border-[#141413]"
                  : "border-[#E4DDD3] opacity-75 hover:opacity-100"
              }`}
            >
              <Image
                src={view.src}
                alt={`${productName} thumbnail ${view.label}`}
                fill
                sizes="160px"
                className={
                  idx === 2
                    ? "object-cover"
                    : idx === 1
                    ? "object-contain p-3 scale-125 mix-blend-multiply"
                    : "object-contain p-3 mix-blend-multiply"
                }
              />
              <span className="absolute bottom-1.5 left-2 bg-white/90 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.16em] text-[#111111]">
                {view.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
