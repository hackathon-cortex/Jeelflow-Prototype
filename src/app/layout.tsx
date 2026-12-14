import type { Metadata } from "next";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { EnquirySection } from "@/components/EnquirySection";
import { Footer } from "@/components/Footer";
import { DemoUserSwitcher } from "@/components/DemoUserSwitcher";
import { getCurrentUser, getHeroDemoAccounts } from "@/lib/auth";
import { getAllCategories } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: {
    default: "JeelFlow — Direct & B2B Store | R. K. Irrigation Systems Limited",
    template: "%s | JeelFlow",
  },
  description:
    "Official direct-purchase and B2B storefront for JeelFlow & Waterzone uPVC, cPVC, SWR, HDPE, Column pipes, Brass & PTMT fittings, and Submersible pumps by R. K. Irrigation Systems Limited.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [initialUser, heroAccounts, categories] = await Promise.all([
    getCurrentUser(),
    getHeroDemoAccounts(),
    getAllCategories(),
  ]);

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white text-slate-900">
        <AuthProvider initialUser={initialUser} heroAccounts={heroAccounts}>
          <CartProvider>
            <Navbar categories={categories} />
            <main className="flex-1">{children}</main>
            <EnquirySection />
            <Footer categories={categories} />
            <DemoUserSwitcher />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
