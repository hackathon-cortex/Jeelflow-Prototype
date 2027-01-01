import React from "react";
import type { Metadata } from "next";
import { StudioSection } from "@/components/StudioSection";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Inside R. K. Irrigation Systems Limited (JeelFlow & Waterzone): 8-acre Rajkot manufacturing facility, material craft, infrastructure, and ISO 9001:2015 standards.",
};

export default function StudioPage() {
  return <StudioSection variant="full" />;
}
