"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, DollarSign, Wrench } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { api, type Booking, type ApiResponse } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

interface CompleteJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  onSuccess: (updatedBooking: Booking) => void;
}

export function CompleteJobModal({
  isOpen,
  onClose,
  booking,
  onSuccess,
}: CompleteJobModalProps) {
  const [finalAmount, setFinalAmount] = useState<string>(booking ? String(booking.finalAmount ?? booking.basePrice ?? "") : "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [syncedBooking, setSyncedBooking] = useState(booking);
  if (booking && booking !== syncedBooking) {
    setSyncedBooking(booking);
    setFinalAmount(String(booking.finalAmount ?? booking.basePrice ?? ""));
  }

  if (!booking) return null;

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = Number(finalAmount);

    if (isNaN(amountNum) || amountNum <= 0) {
      toast.error("Please enter a valid positive final amount");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await api.patch<ApiResponse<{ booking: Booking }>>(
        `/bookings/${booking._id}/status`,
        {
          status: "completed",
          finalAmount: amountNum,
        }
      );

      toast.success(`Job marked as completed. Final invoice amount set to ${formatPrice(amountNum)}.`);
      if (res.booking) {
        onSuccess(res.booking);
      } else {
        onSuccess({
          ...booking,
          status: "completed",
          finalAmount: amountNum,
          statusHistory: [
            ...booking.statusHistory,
            {
              status: "completed",
              changedAt: new Date().toISOString(),
              changedBy: booking.technicianEmail,
            },
          ],
        });
      }
      onClose();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to complete job";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Complete Repair Service"
      description="Confirm completion of repairs and set the final amount to bill the customer."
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
            onClick={handleComplete}
            isLoading={isSubmitting}
            leftIcon={<CheckCircle2 className="size-4" />}
          >
            Finalize & Bill
          </Button>
        </div>
      }
    >
      <form onSubmit={handleComplete} className="flex flex-col gap-4 py-2">
        <div className="flex items-center gap-2 rounded-card border-2 border-line bg-sunken/40 p-3 text-small text-ink">
          <Wrench className="size-4 text-brand shrink-0" />
          <span className="font-medium truncate">{booking.serviceTitle}</span>
        </div>

        <div className="flex flex-col gap-1 text-small text-muted rounded-control border border-line p-3">
          <div className="flex justify-between">
            <span>Customer:</span>
            <span className="font-medium text-ink">{booking.customerName}</span>
          </div>
          <div className="flex justify-between">
            <span>Quoted Base Price:</span>
            <span className="font-medium text-ink">{formatPrice(booking.basePrice)}</span>
          </div>
        </div>

        <div>
          <Input
            label="Final amount to charge (USD)"
            type="number"
            min="1"
            max={booking.maxFinalAmount}
            step="1"
            value={finalAmount}
            onChange={(e) => setFinalAmount(e.target.value)}
            placeholder="e.g. 75"
            required
            leadingIcon={<DollarSign className="size-4" />}
            helperText={
              booking.maxFinalAmount
                ? `The customer pays this amount. Up to ${formatPrice(booking.maxFinalAmount)} for this service.`
                : "The customer pays this amount."
            }
          />
        </div>
      </form>
    </Modal>
  );
}
