import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { TechnicianBand } from "@/components/home/TechnicianBand";

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main" className="flex-1">
        <HeroSection />
        <CategoryGrid />
        <FeaturedServices />
        <HowItWorksSection />
        <TechnicianBand />
      </main>
      <SiteFooter />
    </div>
  );
}
