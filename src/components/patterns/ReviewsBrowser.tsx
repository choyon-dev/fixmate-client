"use client";

import React, { useState } from "react";
import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { EmptyState } from "@/components/ui/EmptyState";
import { ReviewItem } from "@/components/patterns/ReviewItem";
import { api, type ReviewPage, type TechnicianReview } from "@/lib/api";

export function ReviewsBrowser({
  slug,
  initialReviews,
  initialTotal,
  breakdown,
}: {
  slug: string;
  initialReviews: TechnicianReview[];
  initialTotal: number;
  breakdown: Array<{ stars: number; count: number }>;
}) {
  const [stars, setStars] = useState<number | null>(null);
  const [reviews, setReviews] = useState(initialReviews);
  const [total, setTotal] = useState(initialTotal);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const load = async (nextStars: number | null, nextPage: number, append: boolean) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({ page: String(nextPage) });
      if (nextStars) params.set("stars", String(nextStars));
      const data = await api.get<ReviewPage>(`/technicians/${slug}/reviews?${params}`);
      setReviews((current) => (append ? [...current, ...data.reviews] : data.reviews));
      setTotal(data.total);
      setPage(data.page);
      setTotalPages(data.totalPages);
    } finally {
      setIsLoading(false);
    }
  };

  const chooseStars = (value: number | null) => {
    setStars(value);
    load(value, 1, false);
  };

  const hasMore = page === 0 ? reviews.length < total : page < totalPages;

  return (
    <div className="flex flex-col gap-5">
      <div role="group" aria-label="Filter reviews by stars" className="flex flex-wrap gap-2">
        <Chip size="sm" outlined active={stars === null} onClick={() => chooseStars(null)}>
          All ({initialTotal})
        </Chip>
        {breakdown.map(({ stars: value, count }) => (
          <Chip key={value} size="sm" outlined active={stars === value} disabled={count === 0} onClick={() => chooseStars(value)}>
            {value} {value === 1 ? "star" : "stars"} ({count})
          </Chip>
        ))}
      </div>

      {reviews.length > 0 ? (
        <div aria-busy={isLoading || undefined} className="flex max-w-3xl flex-col divide-y divide-line">
          {reviews.map((review, index) => (
            <ReviewItem key={`${review.createdAt}-${review.customerName}-${index}`} review={review} />
          ))}
        </div>
      ) : (
        <EmptyState icon={<MessageSquare aria-hidden />} title="No reviews here yet" description="Customers can review once a repair is done and paid for." />
      )}

      {hasMore && (
        <Button variant="secondary" className="w-fit" isLoading={isLoading} onClick={() => (page === 0 ? load(stars, 1, false) : load(stars, page + 1, true))}>
          Show more reviews
        </Button>
      )}
    </div>
  );
}
