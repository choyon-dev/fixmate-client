import React from "react";

export const footerLinkStyles =
  "inline-flex min-h-8 items-center rounded-control text-small text-on-deep-muted transition-colors hover:text-on-deep";

export function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-small font-semibold text-on-deep">{title}</h2>
      {children}
    </div>
  );
}
