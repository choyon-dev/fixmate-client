"use client";

import React, { useState } from "react";
import { AreaPicker } from "@/components/patterns/AreaPicker";
import { AreaTile } from "@/components/patterns/AreaTile";
import { AvailabilityEditor, type AvailabilityValue } from "@/components/patterns/AvailabilityEditor";
import { AvailabilitySummary } from "@/components/patterns/AvailabilitySummary";
import { ReportDialog } from "@/components/patterns/ReportDialog";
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
  availability: {
    days: [
      { value: 0, label: "Sunday", short: "Sun" },
      { value: 1, label: "Monday", short: "Mon" },
      { value: 2, label: "Tuesday", short: "Tue" },
      { value: 4, label: "Thursday", short: "Thu" },
    ],
    startHour: 9,
    endHour: 18,
    hours: "9 am to 6 pm",
  },
  categories: [],
  stats: {
    completedJobs: 24,
    activeJobs: 2,
    acceptanceRate: 92,
    decidedRequests: 26,
    repeatCustomers: 3,
    lastActiveAt: "2026-03-10T00:00:00.000Z",
    priceRange: { min: 20, max: 120 },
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

const sampleWeekdays = [
  { value: 0, label: "Sunday", short: "Sun" },
  { value: 1, label: "Monday", short: "Mon" },
  { value: 2, label: "Tuesday", short: "Tue" },
  { value: 3, label: "Wednesday", short: "Wed" },
  { value: 4, label: "Thursday", short: "Thu" },
  { value: 5, label: "Friday", short: "Fri" },
  { value: 6, label: "Saturday", short: "Sat" },
];

export function TrustSections() {
  const [areas, setAreas] = useState<string[]>([]);
  const [hours, setHours] = useState<AvailabilityValue>({ days: [0, 1, 2, 3, 4], startHour: 9, endHour: 18 });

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
        <TechnicianHeader technician={sampleTechnician} weekdays={sampleWeekdays} />
      </KitRow>
      <KitRow label="Rating breakdown and review" className="grid w-full gap-6 lg:grid-cols-2">
        <RatingBreakdown averageRating={4.6} reviewCount={9} breakdown={sampleTechnician.stats.ratingBreakdown} />
        <ReviewItem
          review={{ customerName: "Sample C.", rating: 5, comment: "Came on time and explained the fault before starting.", createdAt: "2026-03-02T00:00:00.000Z", serviceTitle: "Sample repair" }}
        />
      </KitRow>
      <KitRow label="Working hours summary, default and compact" className="grid w-full gap-6 sm:grid-cols-2">
        <AvailabilitySummary availability={sampleTechnician.availability} weekdays={sampleWeekdays} />
        <AvailabilitySummary availability={sampleTechnician.availability} weekdays={sampleWeekdays} size="compact" />
      </KitRow>
      <KitRow label="Working hours editor, options from the server" className="w-full">
        <AvailabilityEditor value={hours} onChange={setHours} />
      </KitRow>
      <KitRow label="Area tiles, with and without repairs" className="grid w-full gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <AreaTile area={{ value: "kit-a", label: "First area", serviceCount: 12, technicianCount: 2, startingPrice: 20 }} />
        <AreaTile area={{ value: "kit-b", label: "Second area", serviceCount: 0, technicianCount: 0, startingPrice: null }} />
      </KitRow>
      <KitRow label="Report button, opens the report dialog for signed in users">
        <ReportDialog targetType="technician" targetId="kit-sample" targetName="Sample Technician" returnTo="/kit" />
      </KitRow>
      <KitRow label="Area picker, options from the server" className="w-full">
        <AreaPicker label="Areas you cover" value={areas} onChange={setAreas} helperText="Pick every area you can reach." />
      </KitRow>
    </KitSection>
  );
}
