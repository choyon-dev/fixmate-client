import React from "react";
import { Clock, MapPin, ShieldCheck, Wrench } from "lucide-react";
import type { Service } from "@/lib/api";

export function ServiceSpecsGrid({ service }: { service: Service }) {
  const durationText = service.durationHours
    ? `${service.durationHours} ${service.durationHours === 1 ? "hour" : "hours"}`
    : service.estimatedDuration || "1 - 2 hours";

  const areaText = service.serviceArea || "All service areas";

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div className="flex flex-col gap-1 rounded-card border border-line bg-sunken/60 p-3.5">
        <div className="flex items-center gap-1.5 text-caption font-semibold uppercase tracking-wider text-muted">
          <Clock className="size-4 text-brand" aria-hidden />
          <span>Duration</span>
        </div>
        <p className="font-semibold text-ink tabular-nums">{durationText}</p>
      </div>

      <div className="flex flex-col gap-1 rounded-card border border-line bg-sunken/60 p-3.5">
        <div className="flex items-center gap-1.5 text-caption font-semibold uppercase tracking-wider text-muted">
          <Wrench className="size-4 text-brand" aria-hidden />
          <span>Service Mode</span>
        </div>
        <p className="font-semibold text-ink">{service.serviceMode}</p>
      </div>

      <div className="flex flex-col gap-1 rounded-card border border-line bg-sunken/60 p-3.5">
        <div className="flex items-center gap-1.5 text-caption font-semibold uppercase tracking-wider text-muted">
          <MapPin className="size-4 text-brand" aria-hidden />
          <span>Coverage</span>
        </div>
        <p className="font-semibold text-ink truncate" title={areaText}>{areaText}</p>
      </div>

      <div className="flex flex-col gap-1 rounded-card border border-line bg-sunken/60 p-3.5">
        <div className="flex items-center gap-1.5 text-caption font-semibold uppercase tracking-wider text-muted">
          <ShieldCheck className="size-4 text-brand" aria-hidden />
          <span>Warranty</span>
        </div>
        <p className="font-semibold text-ink">90-Day Warranty</p>
      </div>
    </div>
  );
}
