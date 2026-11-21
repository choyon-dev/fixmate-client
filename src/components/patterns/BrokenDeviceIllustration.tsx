import React from "react";
import { cn } from "@/lib/utils";

export function BrokenDeviceIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 200" aria-hidden focusable="false" className={cn("h-auto w-full", className)}>
      <ellipse cx="120" cy="184" rx="78" ry="8" className="fill-sunken" />
      <rect x="78" y="18" width="84" height="156" rx="16" className="fill-surface stroke-ink" strokeWidth="4" />
      <rect x="88" y="34" width="64" height="118" rx="6" className="fill-sunken" />
      <path d="M104 40 L118 74 L106 92 L126 120 L116 146" className="fill-none stroke-red" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M118 74 L136 68" className="fill-none stroke-red" strokeWidth="3" strokeLinecap="round" />
      <path d="M106 92 L92 98" className="fill-none stroke-red" strokeWidth="3" strokeLinecap="round" />
      <rect x="110" y="160" width="20" height="5" rx="2.5" className="fill-line-strong" />
      <g transform="translate(150 92) rotate(38)">
        <rect x="-7" y="0" width="14" height="78" rx="7" className="fill-brand" />
        <path d="M-20 -6 a20 20 0 1 0 40 0 l-10 0 l0 10 l-20 0 l0 -10 z" className="fill-brand" />
      </g>
      <circle cx="52" cy="54" r="6" className="fill-yellow" />
      <path d="M190 40 l6 8 l-6 8 l-6 -8 z" className="fill-yellow" />
      <circle cx="198" cy="140" r="4" className="fill-red" />
    </svg>
  );
}
