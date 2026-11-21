import React from "react";
import { PatternStrip } from "@/components/ui/PatternStrip";
import { cn } from "@/lib/utils";

export function HeroPanel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div data-tone="deep" className={cn("relative overflow-hidden rounded-sheet bg-deep text-on-deep", className)}>
      <div className="px-6 pb-12 pt-8 sm:px-12 sm:pb-16 sm:pt-12 lg:px-16 lg:pt-16">{children}</div>
      <PatternStrip className="absolute inset-x-0 bottom-0" />
    </div>
  );
}
