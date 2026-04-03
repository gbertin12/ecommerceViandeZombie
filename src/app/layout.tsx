import type { Metadata } from "next";
import { Anton, Space_Mono } from "next/font/google";
import { Toaster } from "sonner";
import Navbar from "@/components/layout/Navbar";
import MarqueeBanner from "@/components/layout/MarqueeBanner";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "H.S. JERKY — 100% méchants, 0% innocents",
  description:
    "Le snack qui a du mordant. Viande humaine séchée — recyclage éthique depuis 2026.",
  keywords: ["jerky", "snack", "protéines", "recyclage", "humour noir"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${anton.variable} ${spaceMono.variable}`}>
      <body className="bg-[#f2ede6] text-[#0a0a0a] font-mono min-h-screen flex flex-col">
        {/* Notifications Sonner — style brutaliste */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#0a0a0a",
              color: "#f2ede6",
              border: "3px solid #c41818",
              borderRadius: "0",
              fontFamily: "var(--font-space-mono)",
              fontSize: "0.85rem",
              fontWeight: "700",
            },
          }}
        />

        {/* ── Structure globale ── */}
        <Navbar />
        <MarqueeBanner />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
