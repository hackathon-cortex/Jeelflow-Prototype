"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Wordmark } from "@/components/Wordmark";
import { COMPANY_INFO } from "@/data/company";

const PRIMARY_HERO_SRC = "/hero/faucet.jpg";
const FALLBACK_HERO_SRC = "/images/jeelflow/hero-pipes-1.jpg";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [heroSrc, setHeroSrc] = useState(PRIMARY_HERO_SRC);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const wordmarkY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0E0E0E] text-white"
    >
      {/* Parallax Photographic Layer (swappable via /public/hero/faucet.jpg) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: imageY }}
        className="pointer-events-none absolute -inset-y-10 inset-x-0"
      >
        <Image
          src={heroSrc}
          alt="JeelFlow architectural brushed brass and matte black faucet with flowing water"
          fill
          priority
          sizes="100vw"
          unoptimized={heroSrc === PRIMARY_HERO_SRC}
          onError={() => {
            if (heroSrc !== FALLBACK_HERO_SRC) {
              setHeroSrc(FALLBACK_HERO_SRC);
            }
          }}
          className="object-cover object-center"
        />
      </motion.div>

      {/* Subtle architectural dark gradient overlay preserving top nav contrast & faucet focal point */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-black/15 to-[#0D0D0C]/92" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-black/15" />

      {/* Top Spacer below fixed minimal nav */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] items-start justify-between px-6 pt-24 sm:px-10 sm:pt-28">
        <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#FAF8F4]/75">
          {COMPANY_INFO.legalName}
        </p>
        <p className="hidden text-[11px] font-medium uppercase tracking-[0.26em] text-[#C29B61] sm:block">
          {COMPANY_INFO.certification}
        </p>
      </div>

      {/* Bottom Editorial Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 pb-6 pt-16 sm:px-10 sm:pb-8">
        <div className="mb-6 flex flex-col justify-between gap-6 border-b border-white/15 pb-6 sm:mb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#C29B61]">
              Engineered Fluid Systems — Since {COMPANY_INFO.foundedYear}
            </p>
            <h1 className="mt-2.5 max-w-xl font-display text-2xl font-medium leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Architectural piping, forged brass &amp; precision pumping.
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 border border-white/35 bg-white/10 px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Explore Collections</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              href="/dealers"
              className="group relative pb-1 text-xs font-medium uppercase tracking-[0.18em] text-[#F4EFE8]/85 transition hover:text-[#B08D57]"
            >
              Dealer Portal
              <span className="absolute bottom-0 left-0 h-px w-full bg-white/35 transition-colors group-hover:bg-[#B08D57]" />
            </Link>

            {/* Animated Scroll Indicator */}
            <div
              className="hidden items-center gap-2.5 text-[10px] uppercase tracking-[0.24em] text-[#F4EFE8]/60 lg:flex"
              aria-hidden="true"
            >
              <span>Scroll</span>
              <span className="relative h-8 w-px overflow-hidden bg-white/20">
                {!prefersReducedMotion && (
                  <motion.span
                    animate={{ y: ["-100%", "100%"] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.8,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-x-0 top-0 h-1/2 bg-[#B08D57]"
                  />
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Giant Overlapping Display Wordmark */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: wordmarkY }}
          className="-mx-1 overflow-hidden"
        >
          <Wordmark variant="hero" />
        </motion.div>
      </div>
    </section>
  );
}
