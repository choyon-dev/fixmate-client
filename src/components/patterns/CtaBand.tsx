import React from "react";
import { cn } from "@/lib/utils";

export function CtaBand({
  title,
  description,
  action,
  id,
  className,
}: {
  title: string;
  description: string;
  action: React.ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-6 rounded-sheet bg-yellow p-7 text-on-yellow sm:p-12 md:grid-cols-[1fr_auto] md:items-center",
        className
      )}
    >
      <div className="flex max-w-[52ch] flex-col gap-2.5">
        <h2 id={id} className="font-head text-h2 font-extrabold">
          {title}
        </h2>
        <p className="text-body text-on-yellow/80">{description}</p>
      </div>
      <div className="shrink-0">{action}</div>
    </div>
  );
}
