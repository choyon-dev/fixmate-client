import React from "react";
import { cn } from "@/lib/utils";

export function FeatureItem({
  icon,
  title,
  children,
  className,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <span aria-hidden className="mb-1.5 text-red [&_svg]:size-7">
        {icon}
      </span>
      <h3 className="font-head text-[1.25rem] font-bold leading-tight text-ink">{title}</h3>
      <p className="text-base text-muted">{children}</p>
    </div>
  );
}
