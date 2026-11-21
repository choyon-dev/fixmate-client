import React from "react";
import { cn } from "@/lib/utils";

export function KitSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6 border-t-2 border-line pt-8">
      <h2 id={`${id}-title`} className="mb-6 font-head text-h3 font-bold text-ink">
        {title}
      </h2>
      <div className="flex flex-col gap-6">{children}</div>
    </section>
  );
}

export function KitRow({ label, children, className }: { label?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className="flex flex-col gap-3">
      {label && <p className="text-small font-semibold text-muted">{label}</p>}
      <div className={cn("flex flex-wrap items-center gap-3", className)}>{children}</div>
    </div>
  );
}
