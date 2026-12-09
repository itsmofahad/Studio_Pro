import React from "react";
import { getLatestRelease } from "../lib/release";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import SuiteShowcase from "../components/SuiteShowcase";
import DownloadCtaFooter from "../components/DownloadCtaFooter";

export const revalidate = 3600;

export default async function HomePage() {
  const release = await getLatestRelease();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Studio Pro by ItsMoFahad",
    operatingSystem: "Windows 7, Windows 10, Windows 11",
    applicationCategory: "DesignApplication",
    softwareVersion: release.latestVersion,
    downloadUrl: release.downloadUrl,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free Preview & 30-Day Free Trial",
    },
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar version={release.latestVersion} downloadUrl={release.downloadUrl} />
      <main>
        <HeroSection release={release} />
        <FeaturesSection />
        <SuiteShowcase />
        <DownloadCtaFooter release={release} />
      </main>
    </div>
  );
}
