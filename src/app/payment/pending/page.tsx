import React from "react";
import type { Metadata } from "next";
import { PaymentStatus } from "@/components/PaymentStatus";

export const metadata: Metadata = {
  title: "Payment Pending",
};

export default function PaymentPendingPage() {
  return <PaymentStatus expectedStatus="pending" />;
}
