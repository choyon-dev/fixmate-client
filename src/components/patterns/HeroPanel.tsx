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

export function HeroIntro({
  kicker,
  kickerLang,
  title,
  titleId,
  lede,
}: {
  kicker?: string;
  kickerLang?: string;
  title: string;
  titleId?: string;
  lede?: string;
}) {
  return (
    <div className="flex flex-col">
      {kicker && (
        <p lang={kickerLang} className="text-[1.125rem] font-medium text-yellow">
          {kicker}
        </p>
      )}
      <h1 id={titleId} className="mt-2.5 font-head text-display font-extrabold text-on-deep">
        {title}
      </h1>
      {lede && <p className="mt-4.5 max-w-[46ch] text-[1.125rem] text-on-deep-muted">{lede}</p>}
    </div>
  );
}
