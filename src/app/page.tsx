import React from "react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { TechnicianBand } from "@/components/home/TechnicianBand";

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <PublicNavbar />
      <main id="main" className="flex-1">
        <HeroSection />
        <FeaturedServices />
        <HowItWorksSection />
        <CategoryGrid />
        <TechnicianBand />
      </main>
      <PublicFooter />
    </div>
  );
}
