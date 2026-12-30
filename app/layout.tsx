import type React from "react";
import type { Metadata } from "next";
import { Inter, Fredoka, Quicksand } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const inter = Inter({ subsets: ["latin"] });

// Closest web-safe fallbacks when local "Aardvark Cafe" / "GardensC" fonts are not installed
const aardvarkFallback = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-aardvark-fallback",
});

const gardensFallback = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-gardens-fallback",
});

export const metadata: Metadata = {
  title: "SkillKwiz - Skill Assessment Solutions",
  description:
    "SkillKwiz provides innovative skill assessment solutions for recruitment and employee development.",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${aardvarkFallback.variable} ${gardensFallback.variable}`}
    >
      <body className={inter.className}>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-grow">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
