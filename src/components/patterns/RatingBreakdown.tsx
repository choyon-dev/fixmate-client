import React from "react";
import { Rating } from "@/components/ui/Rating";

export function RatingBreakdown({
  averageRating,
  reviewCount,
  breakdown,
}: {
  averageRating: number;
  reviewCount: number;
  breakdown: Array<{ stars: number; count: number }>;
}) {
  return (
    <div className="flex flex-col gap-5 rounded-card border border-line bg-surface p-5 sm:flex-row sm:items-center sm:gap-8">
      <div className="flex shrink-0 flex-col gap-1">
        <span className="font-head text-display font-extrabold leading-none tabular-nums text-ink">
          {reviewCount > 0 ? averageRating.toFixed(1) : "–"}
        </span>
        <Rating value={averageRating} count={reviewCount} size="md" />
      </div>
      <ul aria-label="Ratings by stars" className="flex flex-1 flex-col gap-1.5">
        {breakdown.map(({ stars, count }) => {
          const share = reviewCount > 0 ? Math.round((count / reviewCount) * 100) : 0;
          return (
            <li key={stars} className="grid grid-cols-[3.5rem_1fr_2rem] items-center gap-3 text-caption text-muted">
              <span>{stars} {stars === 1 ? "star" : "stars"}</span>
              <span className="h-2 overflow-hidden rounded-full bg-sunken" aria-hidden>
                <span className="block h-full rounded-full bg-yellow" style={{ width: `${share}%` }} />
              </span>
              <span className="text-right tabular-nums">{count}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
