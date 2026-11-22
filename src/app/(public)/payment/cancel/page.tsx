"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Ban, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

function PaymentCancelContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("booking_id");

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center max-w-lg mx-auto">
      <div className="flex size-16 items-center justify-center rounded-full bg-status-neutral-fill text-muted mb-6">
        <Ban className="size-8" />
      </div>

      <h1 className="font-head text-h1 font-bold text-ink tracking-tight mb-2">
        Payment Cancelled
      </h1>
      <p className="text-body text-muted mb-8 max-w-md">
        Your payment session was cancelled. No charges were made to your account or payment card.
      </p>

      <div className="w-full rounded-card border-2 border-line bg-surface p-6 mb-8 text-left">
        <h2 className="font-head text-h3 font-semibold text-ink mb-2">
          Need to complete payment later?
        </h2>
        <p className="text-small text-muted">
          FixMate uses a pay-after-service model. You can complete payment anytime once your technician completes their work by visiting your Bookings page.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
        <Link href="/dashboard/customer/bookings" className="w-full sm:w-auto">
          <Button
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="size-4" />}
            className="w-full"
          >
            Return to My Bookings
          </Button>
        </Link>
        <Link href="/dashboard/customer" className="w-full sm:w-auto">
          <Button
            variant="secondary"
            size="md"
            leftIcon={<ArrowLeft className="size-4" />}
            className="w-full"
          >
            Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function PaymentCancelPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto">
          <div className="size-16 rounded-full bg-sunken mb-6 animate-pulse" />
        </div>
      }
    >
      <PaymentCancelContent />
    </Suspense>
  );
}
