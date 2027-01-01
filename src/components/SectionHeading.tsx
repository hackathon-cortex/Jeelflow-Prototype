import React from "react";
import Link from "next/link";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionHref,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-6 border-b border-[#E4DDD3] pb-8 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8D6E3F]">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#525252] sm:text-base">
            {subtitle}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="group relative inline-flex shrink-0 items-center gap-2 pb-1 text-xs font-medium uppercase tracking-[0.18em] text-[#111111] transition hover:text-[#8D6E3F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
        >
          <span>{actionLabel}</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
          <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-100 bg-[#111111]/40 transition-transform duration-300 group-hover:scale-x-0" />
          <span className="absolute bottom-0 left-0 h-px w-full origin-right scale-x-0 bg-[#B08D57] transition-transform duration-300 group-hover:scale-x-100" />
        </Link>
      )}
    </div>
  );
}
