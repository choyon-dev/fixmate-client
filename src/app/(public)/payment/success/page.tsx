"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, ArrowRight, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { DownloadInvoiceButton } from "@/components/dashboard/DownloadInvoiceButton";
import { api, type Payment, type ApiResponse } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [result, setResult] = useState<{ sessionId: string; payment?: Payment; error?: string } | null>(null);

  useEffect(() => {
    if (!sessionId) return;
    let active = true;
    api
      .get<ApiResponse<{ payment: Payment; alreadyProcessed?: boolean }>>(
        `/payments/verify?session_id=${encodeURIComponent(sessionId)}`
      )
      .then((res) => {
        if (!active) return;
        if (res.payment) {
          setResult({ sessionId, payment: res.payment });
        } else {
          setResult({ sessionId, error: "Payment record could not be confirmed" });
        }
      })
      .catch((err: unknown) => {
        if (!active) return;
        setResult({ sessionId, error: err instanceof Error ? err.message : "Failed to verify transaction" });
      });
    return () => {
      active = false;
    };
  }, [sessionId]);

  const current = result && result.sessionId === sessionId ? result : null;
  const payment = current?.payment ?? null;
  const error = sessionId ? current?.error ?? null : "No session identifier provided";
  const isLoading = Boolean(sessionId) && !current;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Transaction ID copied to clipboard");
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto">
        <Skeleton className="size-16 rounded-full mb-6" />
        <Skeleton className="h-8 w-64 rounded-control mb-3" />
        <Skeleton className="h-4 w-80 rounded-control mb-8" />
        <Skeleton className="h-44 w-full rounded-card" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto">
        <div className="flex size-16 items-center justify-center rounded-full bg-status-rejected-fill text-status-rejected mb-6">
          <AlertCircle className="size-8" />
        </div>
        <h1 className="font-head text-h2 font-bold text-ink mb-2">
          Verification Issue
        </h1>
        <p className="text-body text-muted mb-8 max-w-md">
          {error}
        </p>
        <Link href="/dashboard/customer/bookings">
          <Button variant="primary">
            Return to My Bookings
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center max-w-lg mx-auto">
      <div className="flex size-16 items-center justify-center rounded-full bg-status-done-fill text-status-done mb-6">
        <CheckCircle2 className="size-8" />
      </div>

      <h1 className="font-head text-h1 font-bold text-ink tracking-tight mb-2">
        Payment Successful
      </h1>
      <p className="text-body text-muted mb-8">
        Your repair payment has been verified and processed securely through Stripe.
      </p>

      {payment && (
        <div className="w-full flex flex-col gap-3 rounded-card border-2 border-line bg-surface p-6 mb-8 text-left">
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <span className="text-small text-muted">Amount Paid</span>
            <span className="font-head text-h2 font-bold text-ink tabular-nums text-brand">
              {formatPrice(payment.amount)}
            </span>
          </div>

          <div className="flex items-center justify-between text-small">
            <span className="text-muted">Service</span>
            <span className="font-medium text-ink truncate max-w-[240px]">
              {payment.serviceTitle}
            </span>
          </div>

          <div className="flex items-center justify-between text-small">
            <span className="text-muted">Technician</span>
            <span className="font-medium text-ink truncate">
              {payment.technicianName}
            </span>
          </div>

          <div className="flex items-center justify-between text-small">
            <span className="text-muted">Transaction ID</span>
            <button
              type="button"
              onClick={() => copyToClipboard(payment.transactionId)}
              className="inline-flex items-center gap-1 font-mono text-caption text-ink hover:text-brand"
            >
              <span>{payment.transactionId}</span>
              <Copy className="size-3" />
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
        <Link href="/dashboard/customer/bookings" className="w-full sm:w-auto">
          <Button
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="size-4" />}
            className="w-full"
          >
            Go to My Bookings
          </Button>
        </Link>
        {payment?.bookingId && (
          <DownloadInvoiceButton
            bookingId={payment.bookingId}
            size="md"
            className="w-full sm:w-auto"
          />
        )}
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto">
          <Skeleton className="size-16 rounded-full mb-6" />
          <Skeleton className="h-8 w-64 rounded-control mb-3" />
          <Skeleton className="h-4 w-80 rounded-control" />
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
