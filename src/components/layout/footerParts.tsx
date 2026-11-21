import React from "react";

export const footerLinkStyles =
  "inline-flex min-h-9 items-center rounded-control text-base text-on-deep-muted transition-colors hover:text-yellow";

export function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <h2 className="font-head text-[1.125rem] font-bold text-on-deep">{title}</h2>
      {children}
    </div>
  );
}
