import React from "react";
import type { Metadata } from "next";
import { PaymentStatus } from "@/components/PaymentStatus";

export const metadata: Metadata = {
  title: "Payment Successful",
};

export default function PaymentSuccessPage() {
  return <PaymentStatus expectedStatus="success" />;
}
