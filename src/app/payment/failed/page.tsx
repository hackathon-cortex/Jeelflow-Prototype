import React from "react";
import type { Metadata } from "next";
import { PaymentStatus } from "@/components/PaymentStatus";

export const metadata: Metadata = {
  title: "Payment Failed",
};

export default function PaymentFailedPage() {
  return <PaymentStatus expectedStatus="failed" />;
}
