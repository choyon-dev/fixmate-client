"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Star, Wrench } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { api, type Booking, type BookingReview, type ApiResponse } from "@/lib/api";
import { cn } from "@/lib/utils";

interface SubmitReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  onSuccess: (review: BookingReview) => void;
}

export function SubmitReviewModal({
  isOpen,
  onClose,
  booking,
  onSuccess,
}: SubmitReviewModalProps) {
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!booking) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating < 1 || rating > 5) {
      toast.error("Please select a rating between 1 and 5 stars");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await api.post<ApiResponse<{ review: BookingReview }>>(
        `/bookings/${booking._id}/review`,
        {
          rating,
          comment: comment.trim(),
        }
      );

      toast.success("Thank you for your feedback! Review published.");
      const savedReview = res.review || {
        rating,
        comment: comment.trim(),
        createdAt: new Date().toISOString(),
      };
      onSuccess(savedReview);
      onClose();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to submit review";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeRating = hoverRating ?? rating;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Rate Your Repair Service"
      description={`How was your service with ${booking.technicianName}?`}
      maxWidth="md"
      footer={
        <div className="flex w-full flex-col-reverse gap-2 sm:w-auto sm:flex-row">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={handleSubmit}
            isLoading={isSubmitting}
          >
            Submit Review
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 py-2">
        <div className="flex items-center gap-2 rounded-card border-2 border-line bg-sunken/40 p-3 text-small text-ink">
          <Wrench className="size-4 text-brand shrink-0" />
          <span className="font-medium truncate">{booking.serviceTitle}</span>
        </div>

        <div className="flex flex-col items-center justify-center gap-2.5 py-2">
          <span className="text-small font-medium text-ink">Your Overall Rating</span>
          <div className="flex items-center gap-2" role="group" aria-label="Rating selection">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(null)}
                aria-label={`${star} star${star > 1 ? "s" : ""}`}
                className="p-1 rounded-control transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-focus"
              >
                <Star
                  className={cn(
                    "size-8 transition-colors",
                    star <= activeRating
                      ? "fill-yellow text-yellow"
                      : "text-line-strong hover:text-line-strong"
                  )}
                />
              </button>
            ))}
          </div>
          <span className="text-caption text-muted font-medium">
            {activeRating === 5 && "Excellent - Highly Recommended"}
            {activeRating === 4 && "Very Good - Satisfied"}
            {activeRating === 3 && "Average - Met Expectations"}
            {activeRating === 2 && "Poor - Room for Improvement"}
            {activeRating === 1 && "Very Poor - Unsatisfactory"}
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="review-comment" className="text-small font-medium text-ink">
            Detailed Feedback (Optional)
          </label>
          <Textarea
            id="review-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share details about the technician's punctuality, repair quality, or customer care..."
            rows={4}
          />
        </div>
      </form>
    </Modal>
  );
}
