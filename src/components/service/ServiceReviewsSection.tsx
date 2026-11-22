import React from "react";
import { MessageSquare, Star } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { EmptyState } from "@/components/ui/EmptyState";
import { Rating } from "@/components/ui/Rating";
import { formatDate } from "@/lib/utils";

interface ReviewItem {
  customerName: string;
  rating: number;
  comment?: string;
  createdAt: string;
}

interface ServiceReviewsSectionProps {
  totalReviews: number;
  averageRating: number;
  reviews: ReviewItem[];
}

export function ServiceReviewsSection({
  totalReviews,
  averageRating,
  reviews,
}: ServiceReviewsSectionProps) {
  return (
    <section aria-labelledby="reviews-heading" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <h2 id="reviews-heading" className="font-head text-h3 font-bold text-ink">
            Customer Reviews
          </h2>
          <p className="text-small text-muted">
            Verified feedback from customers after repair completion
          </p>
        </div>

        {totalReviews > 0 && (
          <div className="flex items-center gap-3 rounded-card border border-line bg-surface px-4 py-2">
            <span className="font-head text-h2 font-extrabold text-ink tabular-nums">
              {averageRating.toFixed(1)}
            </span>
            <div className="flex flex-col">
              <Rating value={averageRating} count={totalReviews} size="md" />
              <span className="text-caption text-muted tabular-nums">
                Based on {totalReviews} {totalReviews === 1 ? "review" : "reviews"}
              </span>
            </div>
          </div>
        )}
      </div>

      {reviews.length === 0 ? (
        <EmptyState
          icon={<MessageSquare aria-hidden />}
          title="No customer reviews yet"
          description="Reviews are submitted by verified customers once a technician completes the service and payment is settled."
        />
      ) : (
        <div className="flex flex-col divide-y divide-line">
          {reviews.map((rev, index) => (
            <article key={`${rev.customerName}-${rev.createdAt}-${index}`} className="py-4.5 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar name={rev.customerName} size="sm" />
                  <div className="flex flex-col">
                    <span className="font-semibold text-ink text-small">{rev.customerName}</span>
                    <span className="text-caption text-muted tabular-nums">{formatDate(rev.createdAt)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-yellow-ink font-semibold text-small tabular-nums">
                  <Star className="size-4 fill-yellow text-yellow" aria-hidden />
                  <span>{rev.rating.toFixed(1)}</span>
                </div>
              </div>

              {rev.comment && (
                <p className="mt-2.5 text-body text-ink/90 leading-relaxed pl-11">
                  {rev.comment}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
