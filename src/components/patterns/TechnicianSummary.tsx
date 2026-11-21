import React from "react";
import { MapPin } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";

export function shortArea(area?: string) {
  return area ? area.replace(/,\s*Dhaka$/i, "") : undefined;
}

export function TechnicianSummary({
  name,
  area,
  image,
  size = "sm",
  className,
}: {
  name: string;
  area?: string;
  image?: string | null;
  size?: "sm" | "md";
  className?: string;
}) {
  const place = shortArea(area);
  return (
    <div className={cn("flex min-w-0 items-center gap-2.5", className)}>
      <Avatar name={name} src={image} size={size === "md" ? "lg" : "md"} />
      <div className="flex min-w-0 flex-col">
        <span className={cn("truncate font-semibold leading-tight text-ink", size === "md" ? "text-body" : "text-base")}>{name}</span>
        {place && (
          <span className="flex items-center gap-1 truncate text-small text-muted">
            <MapPin aria-hidden className="size-3.5 shrink-0" />
            {place}
          </span>
        )}
      </div>
    </div>
  );
}
