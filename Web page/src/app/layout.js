import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://studiopro-itsmofahad.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Studio Pro by ItsMoFahad — CorelDRAW & Adobe Illustrator Automation Suite",
    template: "%s | Studio Pro by ItsMoFahad",
  },
  description:
    "Download Studio Pro for Windows: Vector Halftone FX, Rhinestone Pro, Embroidery DST Studio, Zig-Zag Path, and Typography & ASCII Art for CorelDRAW (X4–2026) and Adobe Illustrator.",
  keywords: [
    "Studio Pro by ItsMoFahad",
    "CorelDRAW Halftone Plugin",
    "CorelDRAW Rhinestone Software",
    "CorelDRAW Embroidery DST",
    "Adobe Illustrator Halftone Vector",
    "Zig-Zag Path CorelDRAW",
    "ASCII Art Vector Converter",
    "Screen Printing Software Windows",
  ],
  authors: [{ name: "ItsMoFahad" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Studio Pro by ItsMoFahad — CorelDRAW & Illustrator Automation Suite",
    description:
      "5 production-ready engines in one Windows app: Halftone FX, Rhinestone Pro, Embroidery Studio, Zig-Zag Path, and Typography & ASCII.",
    siteName: "Studio Pro by ItsMoFahad",
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Pro by ItsMoFahad — Download for Windows",
    description:
      "Vector Halftone, Rhinestone, Embroidery DST, Zig-Zag Path & Typography Suite for CorelDRAW & Illustrator.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
