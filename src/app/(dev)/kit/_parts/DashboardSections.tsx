"use client";

import React from "react";
import { CalendarCheck, PlusCircle, Wallet, Wrench } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/Container";
import { StatMetricCard } from "@/components/dashboard/StatMetricCard";
import { StatCardSkeleton, TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { KitRow, KitSection } from "./KitSection";

export function DashboardSections() {
  return (
    <KitSection id="dashboard" title="Dashboard patterns">
      <KitRow label="Page header, compact size for dashboard pages">
        <PageHeader
          size="compact"
          className="w-full"
          title="My services"
          description="Edit prices and turn listings on or off."
          actions={
            <ButtonLink href="#dashboard" leftIcon={<PlusCircle className="size-4" />}>
              Add service
            </ButtonLink>
          }
        />
      </KitRow>
      <KitRow label="Stat cards in every tone, then loading" className="grid w-full gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <StatMetricCard label="Active jobs" value={3} subtext="2 waiting to start" icon={Wrench} tone="progress" />
        <StatMetricCard label="Completed jobs" value={18} icon={CalendarCheck} tone="done" />
        <StatMetricCard label="Total earnings" value="$1,240" icon={Wallet} tone="brand" />
        <StatCardSkeleton />
      </KitRow>
      <KitRow label="Table loading state" className="w-full">
        <TableSkeleton rows={3} columns={5} />
      </KitRow>
    </KitSection>
  );
}
