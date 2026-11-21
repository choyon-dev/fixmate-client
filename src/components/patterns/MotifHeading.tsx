import React from "react";
import { cn } from "@/lib/utils";

export type MotifShape = "dot" | "arch" | "diamond";

const motifColors: Record<MotifShape, string> = {
  dot: "text-brand",
  arch: "text-red",
  diamond: "text-yellow",
};

export function Motif({ shape, className }: { shape: MotifShape; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className={cn("shrink-0 fill-current", motifColors[shape], className)}>
      {shape === "dot" && <circle cx="12" cy="12" r="10" />}
      {shape === "arch" && <path d="M2 20a10 10 0 0 1 20 0z" />}
      {shape === "diamond" && <path d="M12 1.5 21 12l-9 10.5L3 12z" />}
    </svg>
  );
}

export interface MotifLine {
  text: string;
  shape: MotifShape;
}

const headingSizes = {
  display: "text-display",
  hero: "text-[clamp(2.25rem,1.3rem+2.6vw,3.5rem)] leading-[1.05] [&>span>span]:lg:whitespace-nowrap",
};

export function MotifHeading({
  lines,
  id,
  size = "display",
  className,
}: {
  lines: MotifLine[];
  id?: string;
  size?: keyof typeof headingSizes;
  className?: string;
}) {
  return (
    <h1 id={id} className={cn("font-head font-extrabold text-ink", headingSizes[size], className)}>
      <span className="sr-only">{lines.map((line) => line.text).join(" ")}</span>
      <span aria-hidden className="flex flex-col gap-[0.06em]">
        {lines.map((line, index) => (
          <span
            key={line.text}
            className="flex animate-rise-in items-center gap-[0.32em] [animation-fill-mode:both]"
            style={{ animationDelay: `${120 + index * 110}ms` }}
          >
            <Motif shape={line.shape} className="size-[0.52em] translate-y-[0.04em]" />
            <span>{line.text}</span>
          </span>
        ))}
      </span>
    </h1>
  );
}
