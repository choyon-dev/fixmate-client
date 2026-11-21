import React from "react";
import { BadgeCheck, CreditCard, Receipt, ShieldCheck, Wallet, Wrench } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SearchPill } from "@/components/patterns/SearchPill";
import { ServiceCard, ServiceCardSkeleton } from "@/components/patterns/ServiceCard";
import { TechnicianSummary } from "@/components/patterns/TechnicianSummary";
import { AllServicesTile, CategoryTile, CategoryTileSkeleton, categoryTone } from "@/components/patterns/CategoryTile";
import { StepCard } from "@/components/patterns/StepCard";
import { StatChip } from "@/components/patterns/StatChip";
import { FeatureItem } from "@/components/patterns/FeatureItem";
import { HeroPanel } from "@/components/patterns/HeroPanel";
import { MediaMosaic } from "@/components/patterns/MediaMosaic";
import { CtaBand } from "@/components/patterns/CtaBand";
import type { Service } from "@/lib/api";
import { KitRow, KitSection } from "./KitSection";

const sampleService: Service = {
  _id: "kit-sample",
  title: "Frost-free refrigerator inverter compressor replacement",
  description: "",
  category: "Refrigerator",
  basePrice: 110,
  estimatedDuration: "3-4 hours",
  serviceMode: "Home Visit",
  serviceArea: "Mirpur & Dhanmondi, Dhaka",
  image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=800&q=80",
  technicianName: "Rahim Ahmed",
  isAvailable: true,
  averageRating: 5,
  reviewCount: 4,
  createdAt: "2026-11-19T00:00:00.000Z",
};

const sampleCategories = [
  { value: "Smartphone", label: "Smartphone", labelBn: "স্মার্টফোন", icon: "smartphone", startingPrice: 45 },
  { value: "AC", label: "Air conditioner", labelBn: "এসি", icon: "air-vent", startingPrice: 40 },
  { value: "TV", label: "TV", labelBn: "টিভি", icon: "tv", startingPrice: null },
];

export function PatternSections() {
  return (
    <>
      <KitSection id="hero-patterns" title="Hero patterns">
        <HeroPanel>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
            <div className="flex flex-col gap-6">
              <p className="font-head text-h3 font-bold">Hero panel with search pill and stat chips</p>
              <SearchPill tone="onDeep" />
              <div className="flex flex-wrap gap-2.5">
                <StatChip tone="onDeep" icon={<BadgeCheck aria-hidden />}>
                  <strong>2</strong> verified technicians
                </StatChip>
                <StatChip tone="onDeep" icon={<Wrench aria-hidden />}>
                  <strong>14</strong> services
                </StatChip>
                <StatChip tone="onDeep" icon={<Wallet aria-hidden />}>
                  Pay after repair
                </StatChip>
              </div>
            </div>
            <MediaMosaic
              videoSrc="/videos/Technician_repairing_appliances.mp4"
              posterSrc="/videos/hero-poster.jpg"
              images={[
                { src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80", alt: "An electrician testing a wall socket" },
                { src: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80", alt: "A smartphone on a workbench" },
              ]}
            />
          </div>
        </HeroPanel>
        <KitRow label="Search pill on a normal background, stat chip">
          <SearchPill className="w-full max-w-xl" />
          <StatChip icon={<BadgeCheck aria-hidden />}>
            <strong>2</strong> verified technicians
          </StatChip>
        </KitRow>
      </KitSection>

      <KitSection id="service-patterns" title="Service and category patterns">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ServiceCard service={sampleService} />
          <ServiceCard service={{ ...sampleService, _id: "kit-2", serviceMode: "Shop Drop-off", reviewCount: 0, title: "iPhone OLED screen and digitizer replacement", category: "Smartphone", basePrice: 75 }} />
          <ServiceCardSkeleton />
        </div>
        <KitRow label="Technician summary">
          <TechnicianSummary name="Karim Ullah" area="Gulshan & Banani, Dhaka" />
          <TechnicianSummary name="Rahim Ahmed" area="Mirpur & Dhanmondi, Dhaka" size="md" />
        </KitRow>
        <ul className="grid grid-cols-2 gap-3.5 md:grid-cols-5">
          {sampleCategories.map((category, index) => (
            <li key={category.value}>
              <CategoryTile href="#service-patterns" tone={categoryTone(index)} {...category} />
            </li>
          ))}
          <li>
            <AllServicesTile href="#service-patterns" />
          </li>
          <li>
            <CategoryTileSkeleton />
          </li>
        </ul>
      </KitSection>

      <KitSection id="content-patterns" title="Steps, features and calls to action">
        <ol className="grid gap-4 rounded-tile bg-sunken p-4 md:grid-cols-2 lg:grid-cols-4">
          <StepCard number={1} accent="yellow" title="Find a service" description="Search for your device and pick a technician." status="requested" />
          <StepCard number={2} accent="red" title="Send a request" description="Choose a date and describe what is wrong." status="accepted" />
          <StepCard number={3} accent="green" title="Technician fixes it" description="At home or at their shop." status="in-progress" />
          <StepCard number={4} accent="solid" title="Pay after completion" description="Pay by card once it is fixed." status="paid" />
        </ol>
        <div className="grid gap-7 md:grid-cols-3">
          <FeatureItem icon={<ShieldCheck />} title="Technicians are checked first">
            Our team reviews every service before it goes live.
          </FeatureItem>
          <FeatureItem icon={<Receipt />} title="Price before the visit">
            Every service shows where its price starts.
          </FeatureItem>
          <FeatureItem icon={<CreditCard />} title="Pay after the repair">
            Payment opens only when the job is complete.
          </FeatureItem>
        </div>
        <CtaBand
          title="Fix things for a living?"
          description="List your services, set your own price and get repair requests from people in your area."
          action={
            <ButtonLink href="#content-patterns" variant="dark" size="lg">
              Join as a technician
            </ButtonLink>
          }
        />
      </KitSection>
    </>
  );
}
