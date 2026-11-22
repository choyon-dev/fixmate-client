import React from "react";
import { MessageSquare } from "lucide-react";
import { ReviewItem } from "@/components/patterns/ReviewItem";
import { EmptyState } from "@/components/ui/EmptyState";
import { Rating } from "@/components/ui/Rating";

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
            Customer reviews
          </h2>
          <p className="text-small text-muted">
            From customers who completed and paid for this repair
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
          description="Customers can review once the repair is done and paid for."
        />
      ) : (
        <div className="flex flex-col divide-y divide-line">
          {reviews.map((review, index) => (
            <ReviewItem key={`${review.customerName}-${review.createdAt}-${index}`} review={review} />
          ))}
        </div>
      )}
    </section>
  );
}
