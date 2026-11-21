import React from "react";

export function HeroIntro({ title, titleId, lede }: { title: string; titleId?: string; lede?: string }) {
  return (
    <div className="flex flex-col">
      <h1 id={titleId} className="font-head text-display font-extrabold text-ink">
        {title}
      </h1>
      {lede && <p className="mt-4.5 max-w-[46ch] text-[1.125rem] text-muted">{lede}</p>}
    </div>
  );
}
