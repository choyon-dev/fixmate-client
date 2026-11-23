import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { areaHref } from "@/lib/catalog";
import { formatPrice } from "@/lib/utils";

export interface AreaTileData {
  value: string;
  label: string;
  serviceCount: number;
  technicianCount: number;
  startingPrice: number | null;
}

export function AreaTile({ area }: { area: AreaTileData }) {
  return (
    <Card variant="interactive" fullHeight className="relative gap-3 p-5">
      <span className="inline-flex size-10 items-center justify-center rounded-control bg-brand-soft text-brand">
        <MapPin className="size-5" aria-hidden />
      </span>
      <h2 className="font-head text-h3 font-bold text-ink">
        <Link href={areaHref(area.value)} className="after:absolute after:inset-0 after:content-['']">
          {area.label}
        </Link>
      </h2>
      <p className="text-small text-muted">
        {area.serviceCount} {area.serviceCount === 1 ? "repair" : "repairs"} · {area.technicianCount} {area.technicianCount === 1 ? "technician" : "technicians"}
      </p>
      <span className="mt-auto inline-flex items-center gap-1.5 text-small font-semibold text-brand">
        {area.startingPrice !== null ? `From ${formatPrice(area.startingPrice)}` : "See repairs"}
        <ArrowRight className="size-4" aria-hidden />
      </span>
    </Card>
  );
}
