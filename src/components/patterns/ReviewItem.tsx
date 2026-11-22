import React from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { formatDate } from "@/lib/utils";

export interface ReviewItemData {
  customerName: string;
  rating: number;
  comment?: string;
  createdAt: string;
  serviceTitle?: string;
  serviceSlug?: string | null;
}

export function ReviewItem({ review }: { review: ReviewItemData }) {
  return (
    <article className="flex flex-col gap-2.5 py-4.5 first:pt-0 last:pb-0">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar name={review.customerName} size="sm" />
          <div className="flex flex-col">
            <span className="text-small font-semibold text-ink">{review.customerName}</span>
            <span className="text-caption tabular-nums text-muted">{formatDate(review.createdAt)}</span>
          </div>
        </div>
        <span className="flex items-center gap-1 text-small font-semibold tabular-nums text-yellow-ink">
          <Star className="size-4 fill-yellow text-yellow" aria-hidden />
          <span className="sr-only">Rated </span>
          {review.rating.toFixed(1)}
          <span className="sr-only"> out of 5</span>
        </span>
      </div>
      {review.serviceTitle && (
        <p className="pl-11 text-caption text-muted">
          For{" "}
          {review.serviceSlug ? (
            <Link href={`/services/${review.serviceSlug}`} className="font-semibold text-ink hover:text-brand">
              {review.serviceTitle}
            </Link>
          ) : (
            <span className="font-semibold text-ink">{review.serviceTitle}</span>
          )}
        </p>
      )}
      {review.comment && <p className="pl-11 text-body leading-relaxed text-ink/90">{review.comment}</p>}
    </article>
  );
}
