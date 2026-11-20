import React from "react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { ServiceModesSection } from "@/components/home/ServiceModesSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { TrustMatrixSection } from "@/components/home/TrustMatrixSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { DualCtaBanner } from "@/components/home/DualCtaBanner";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)] text-[var(--text-primary)]">
      <PublicNavbar />
      <main className="flex-1 pt-20 sm:pt-24">
        <HeroSection />
        <CategoryGrid />
        <FeaturedServices />
        <ServiceModesSection />
        <HowItWorksSection />
        <TrustMatrixSection />
        <CaseStudiesSection />
        <DualCtaBanner />
      </main>
      <PublicFooter />
    </div>
  );
}
