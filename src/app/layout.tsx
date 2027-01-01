import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { TierPreviewProvider } from "@/context/TierPreviewContext";
import { CartProvider } from "@/context/CartContext";
import { MotionRoot } from "@/components/MotionRoot";
import { Navbar } from "@/components/Navbar";
import { EnquirySection } from "@/components/EnquirySection";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { DemoTierSwitcher } from "@/components/DemoTierSwitcher";
import { getSession } from "@/lib/auth";
import { getAllCategories } from "@/lib/catalogue";

const spaceGrotesk = localFont({
  src: [
    {
      path: "./fonts/space-grotesk-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/space-grotesk-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/space-grotesk-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/space-grotesk-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

const manrope = localFont({
  src: [
    {
      path: "./fonts/manrope-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/manrope-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/manrope-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/manrope-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JeelFlow — Engineered Fluid Systems | R. K. Irrigation Systems Limited",
    template: "%s | JeelFlow",
  },
  description:
    "Editorial digital gallery and direct trade storefront for JeelFlow & Waterzone uPVC, cPVC, SWR, HDPE, Column pipes, Forged Brass & PTMT fittings, and Submersible pumps.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [session, categories] = await Promise.all([
    getSession(),
    getAllCategories(),
  ]);

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#FAF8F4] text-[#141413] font-sans">
        <AuthProvider initialUser={session}>
          <TierPreviewProvider>
            <CartProvider>
              <MotionRoot>
                <Navbar categories={categories} />
                <main className="flex-1">{children}</main>
                <EnquirySection />
                <Footer categories={categories} />
                <CartDrawer />
                <DemoTierSwitcher />
              </MotionRoot>
            </CartProvider>
          </TierPreviewProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
