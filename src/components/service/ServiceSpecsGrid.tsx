import React from "react";
import { Clock, MapPin, Wallet, Wrench } from "lucide-react";
import type { Service } from "@/lib/api";

function Spec({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-card border border-line bg-sunken/60 p-3.5">
      <div className="flex items-center gap-1.5 text-caption font-semibold text-muted [&_svg]:size-4 [&_svg]:text-brand">
        {icon}
        <span>{label}</span>
      </div>
      <p className="truncate font-semibold text-ink" title={value}>
        {value}
      </p>
    </div>
  );
}

export function ServiceSpecsGrid({ service, modeLabel }: { service: Service; modeLabel: string }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {service.estimatedDuration && <Spec icon={<Clock aria-hidden />} label="Time to fix" value={service.estimatedDuration} />}
      <Spec icon={<Wrench aria-hidden />} label="Service mode" value={modeLabel} />
      {service.serviceArea && <Spec icon={<MapPin aria-hidden />} label="Areas" value={service.serviceArea} />}
      <Spec icon={<Wallet aria-hidden />} label="Payment" value="After the job" />
    </div>
  );
}
