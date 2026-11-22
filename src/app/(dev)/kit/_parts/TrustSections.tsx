"use client";

import React, { useState } from "react";
import { AreaPicker } from "@/components/patterns/AreaPicker";
import { RatingBreakdown } from "@/components/patterns/RatingBreakdown";
import { ReviewItem } from "@/components/patterns/ReviewItem";
import { TechnicianByline } from "@/components/patterns/TechnicianByline";
import { TechnicianHeader } from "@/components/patterns/TechnicianHeader";
import { TechnicianTile } from "@/components/patterns/TechnicianTile";
import type { TechnicianPublicProfile } from "@/lib/api";
import { KitRow, KitSection } from "./KitSection";

const sampleTechnician: TechnicianPublicProfile = {
  slug: "kit-sample",
  name: "Sample Technician",
  image: "",
  bio: "Fixes cooling problems and replaces compressors. Brings parts for the common models.",
  areas: [
    { value: "kit-a", label: "First area" },
    { value: "kit-b", label: "Second area" },
  ],
  memberSince: "2026-01-15T00:00:00.000Z",
  verified: true,
  verifiedAt: "2026-02-01T00:00:00.000Z",
  categories: [],
  stats: {
    completedJobs: 24,
    averageRating: 4.6,
    reviewCount: 9,
    ratingBreakdown: [
      { stars: 5, count: 6 },
      { stars: 4, count: 2 },
      { stars: 3, count: 1 },
      { stars: 2, count: 0 },
      { stars: 1, count: 0 },
    ],
    responseHours: 3.5,
    activeServices: 4,
  },
};

export function TrustSections() {
  const [areas, setAreas] = useState<string[]>([]);

  return (
    <KitSection id="trust" title="Trust patterns">
      <KitRow label="Technician byline on service cards, verified and not verified">
        <TechnicianByline name="Sample Technician" slug="kit-sample" verified area="First area & Second area" />
        <TechnicianByline name="New Technician" area="First area" size="compact" />
      </KitRow>
      <KitRow label="Technician tile in the directory" className="grid w-full gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        <TechnicianTile
          technician={{ slug: "kit-sample", name: "Sample Technician", image: "", areas: sampleTechnician.areas, verified: true, averageRating: 4.6, reviewCount: 9 }}
        />
        <TechnicianTile technician={{ slug: "kit-new", name: "New Technician", image: "", areas: [], verified: false, averageRating: 0, reviewCount: 0 }} />
      </KitRow>
      <KitRow label="Technician profile header" className="w-full">
        <TechnicianHeader technician={sampleTechnician} />
      </KitRow>
      <KitRow label="Rating breakdown and review" className="grid w-full gap-6 lg:grid-cols-2">
        <RatingBreakdown averageRating={4.6} reviewCount={9} breakdown={sampleTechnician.stats.ratingBreakdown} />
        <ReviewItem
          review={{ customerName: "Sample C.", rating: 5, comment: "Came on time and explained the fault before starting.", createdAt: "2026-03-02T00:00:00.000Z", serviceTitle: "Sample repair" }}
        />
      </KitRow>
      <KitRow label="Area picker, options from the server" className="w-full">
        <AreaPicker label="Areas you cover" value={areas} onChange={setAreas} helperText="Pick every area you can reach." />
      </KitRow>
    </KitSection>
  );
}
