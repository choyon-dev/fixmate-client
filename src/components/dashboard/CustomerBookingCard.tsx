"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { Calendar, CreditCard, Star, User } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge, StatusBadge, type JobStatus } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatusTrack, type TrackStep } from "@/components/repair/StatusTrack";
import { DownloadInvoiceButton } from "@/components/dashboard/DownloadInvoiceButton";
import { api, type Booking, type ApiResponse } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/utils";

const pipelineSteps: TrackStep[] = [
  { label: "Requested" },
  { label: "Accepted" },
  { label: "In progress" },
  { label: "Completed" },
  { label: "Paid" },
];

function getStatusIndex(status: string, paymentStatus: string): number {
  if (paymentStatus === "paid") return 5;
  switch (status) {
    case "requested":
      return 0;
    case "accepted":
      return 1;
    case "in-progress":
      return 2;
    case "completed":
      return 3;
    default:
      return 0;
  }
}

interface CustomerBookingCardProps {
  booking: Booking;
  onOpenCancel: (booking: Booking) => void;
  onOpenReview: (booking: Booking) => void;
}

export function CustomerBookingCard({
  booking,
  onOpenCancel,
  onOpenReview,
}: CustomerBookingCardProps) {
  const [isRedirectingPay, setIsRedirectingPay] = useState(false);

  const isTerminalCancelled = booking.status === "cancelled" || booking.status === "rejected";
  const currentIndex = getStatusIndex(booking.status, booking.paymentStatus);

  const handlePayNow = async () => {
    setIsRedirectingPay(true);
    try {
      const res = await api.post<ApiResponse<{ url: string }>>(
        "/payments/create-checkout-session",
        { bookingId: booking._id }
      );
      if (res.url) {
        window.location.href = res.url;
      } else {
        throw new Error("Checkout URL was not received");
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to initiate payment";
      toast.error(message);
      setIsRedirectingPay(false);
    }
  };

  const amountToDisplay = booking.finalAmount ?? booking.basePrice;

  return (
    <article className="flex flex-col rounded-card border-2 border-line bg-surface overflow-hidden transition-all duration-200 hover:border-line-strong">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-line bg-sunken/40 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="brand" size="sm">
            {booking.category}
          </Badge>
          <span className="text-caption font-mono text-muted">
            ID: {booking._id.slice(-8).toUpperCase()}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <StatusBadge status={booking.status as JobStatus} size="sm" />
          {booking.status === "completed" && (
            <Badge
              tone={booking.paymentStatus === "paid" ? "done" : "neutral"}
              size="sm"
            >
              {booking.paymentStatus === "paid" ? "Paid" : "Unpaid"}
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-5 p-5">
        <div className="relative size-20 sm:size-24 rounded-control overflow-hidden border border-line bg-sunken shrink-0">
          <Image
            src={booking.serviceImage || "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"}
            alt={booking.serviceTitle}
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <h3 className="font-head text-h3 font-semibold text-ink line-clamp-2">
              {booking.serviceTitle}
            </h3>
            <p className="text-small text-muted line-clamp-2">
              {booking.problemDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-small text-muted pt-2 border-t border-line">
            <div className="flex items-center gap-2">
              <Avatar name={booking.technicianName} size="sm" />
              <span className="truncate">{booking.technicianName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="size-4 shrink-0 text-brand" />
              <span>{formatDate(booking.preferredDate)}</span>
            </div>
            <div className="flex items-center gap-1.5 font-semibold text-ink">
              <span>Amount:</span>
              <span className="tabular-nums text-brand">{formatPrice(amountToDisplay)}</span>
            </div>
          </div>
        </div>
      </div>

      {!isTerminalCancelled && (
        <div className="px-5 py-3 border-t border-line bg-sunken/20">
          <StatusTrack steps={pipelineSteps} currentIndex={currentIndex} />
        </div>
      )}

      {booking.review && (
        <div className="flex items-start gap-2.5 mx-5 my-3 p-3 rounded-control bg-sunken/60 border border-line text-small">
          <div className="flex items-center gap-1 text-yellow shrink-0">
            {[...Array(booking.review.rating)].map((_, i) => (
              <Star key={i} className="size-3.5 fill-current" />
            ))}
          </div>
          <p className="text-ink italic">"{booking.review.comment}"</p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-line bg-surface px-5 py-3">
        {booking.status === "requested" && (
          <Button
            type="button"
            variant="danger"
            size="sm"
            onClick={() => onOpenCancel(booking)}
          >
            Cancel Request
          </Button>
        )}

        {booking.status === "completed" && booking.paymentStatus === "unpaid" && (
          <Button
            type="button"
            variant="primary"
            size="sm"
            leftIcon={<CreditCard className="size-3.5" />}
            onClick={handlePayNow}
            isLoading={isRedirectingPay}
          >
            Pay Now ({formatPrice(amountToDisplay)})
          </Button>
        )}

        {booking.paymentStatus === "paid" && (
          <>
            <DownloadInvoiceButton bookingId={booking._id} size="sm" />
            {!booking.review && (
              <Button
                type="button"
                variant="primary"
                size="sm"
                leftIcon={<Star className="size-3.5" />}
                onClick={() => onOpenReview(booking)}
              >
                Leave Review
              </Button>
            )}
          </>
        )}
      </div>
    </article>
  );
}
