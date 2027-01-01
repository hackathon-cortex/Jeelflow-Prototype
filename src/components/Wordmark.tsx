import React from "react";

interface WordmarkProps {
  variant?: "hero" | "footer";
  className?: string;
}

export function Wordmark({ variant = "hero", className = "" }: WordmarkProps) {
  const toneClass =
    variant === "hero"
      ? "text-white/95"
      : "text-[#F4EFE8]/[0.07] select-none pointer-events-none";

  return (
    <span
      aria-hidden={variant === "footer" ? true : undefined}
      className={`block font-display font-bold uppercase tracking-[-0.045em] leading-[0.82] select-none text-[clamp(3.6rem,16.5vw,15.5rem)] ${toneClass} ${className}`}
    >
      JEELFLOW
    </span>
  );
}
