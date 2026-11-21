"use client";

import React from "react";
import { CreditCard, Receipt, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section, SectionHeader } from "@/components/ui/Container";
import { AllServicesTile, CategoryTile, CategoryTileSkeleton, categoryTone } from "@/components/patterns/CategoryTile";
import { FeatureItem } from "@/components/patterns/FeatureItem";
import { categoryHref } from "@/lib/catalog";
import { useCategories } from "@/lib/useCategories";

function CategoryTiles() {
  const { status, categories, retry } = useCategories();

  if (status === "error") {
    return (
      <EmptyState
        title="Categories could not be loaded"
        description="The category list did not respond. Check your connection and try again."
        action={
          <Button variant="secondary" onClick={retry}>
            Try again
          </Button>
        }
      />
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-3.5 md:grid-cols-4" aria-busy={status === "loading"}>
      {status === "loading"
        ? Array.from({ length: 7 }, (_, index) => (
            <li key={index}>
              <CategoryTileSkeleton />
            </li>
          ))
        : categories.map((category, index) => (
            <li key={category.value}>
              <CategoryTile
                href={categoryHref(category.value)}
                label={category.label}
                labelBn={category.labelBn}
                icon={category.icon}
                startingPrice={category.startingPrice}
                tone={categoryTone(index)}
              />
            </li>
          ))}
      <li>
        <AllServicesTile />
      </li>
    </ul>
  );
}

export function CategoryGrid() {
  return (
    <Section aria-labelledby="categories-title">
      <SectionHeader id="categories-title" title="What needs fixing?" description="Choose a category to see the technicians who repair it." />
      <CategoryTiles />
      <div className="mt-14 grid gap-7 lg:grid-cols-[1.1fr_1fr_1fr_1fr] lg:items-start">
        <SectionHeader title="Why people book on FixMate" className="mb-0 sm:mb-0" />
        <FeatureItem icon={<ShieldCheck />} title="Technicians are checked first">
          Our team reviews every service before it goes live.
        </FeatureItem>
        <FeatureItem icon={<Receipt />} title="Price before the visit">
          Every service shows where its price starts. No surprises at the door.
        </FeatureItem>
        <FeatureItem icon={<CreditCard />} title="Pay after the repair">
          Payment opens only when the job is complete, by card through Stripe.
        </FeatureItem>
      </div>
    </Section>
  );
}
