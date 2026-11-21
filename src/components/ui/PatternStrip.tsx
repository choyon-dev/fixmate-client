import React from "react";
import { cn } from "@/lib/utils";

export function PatternStrip({ className }: { className?: string }) {
  return <div aria-hidden className={cn("pattern-rickshaw h-4 w-full", className)} />;
}
