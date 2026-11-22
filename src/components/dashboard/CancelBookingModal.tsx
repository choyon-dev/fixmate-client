"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { AlertCircle, Calendar, User, Wrench } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { api, type Booking, type ApiResponse } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/utils";

interface CancelBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  onSuccess: (updatedBooking: Booking) => void;
}

export function CancelBookingModal({
  isOpen,
  onClose,
  booking,
  onSuccess,
}: CancelBookingModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!booking) return null;

  const handleConfirmCancel = async () => {
    setIsSubmitting(true);
    try {
      const res = await api.patch<ApiResponse<{ booking: Booking }>>(
        `/bookings/${booking._id}/cancel`
      );

      toast.success("Repair request has been cancelled.");
      if (res.booking) {
        onSuccess(res.booking);
      } else {
        onSuccess({
          ...booking,
          status: "cancelled",
          statusHistory: [
            ...booking.statusHistory,
            {
              status: "cancelled",
              changedAt: new Date().toISOString(),
              changedBy: booking.customerEmail,
            },
          ],
        });
      }
      onClose();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to cancel booking request";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Cancel Repair Request"
      description="Are you sure you want to cancel this booking? This action cannot be undone."
      maxWidth="md"
      footer={
        <div className="flex w-full flex-col-reverse gap-2 sm:w-auto sm:flex-row">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Keep Request
          </Button>
          <Button
            type="button"
            variant="danger"
            onClick={handleConfirmCancel}
            isLoading={isSubmitting}
          >
            Confirm Cancellation
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-4 py-2">
        <div className="flex items-start gap-3 rounded-control border border-status-rejected/30 bg-status-rejected-fill/40 p-3.5 text-status-rejected">
          <AlertCircle className="size-5 shrink-0" />
          <p className="text-small">
            Your technician has not begun servicing this device yet. Once cancelled,
            you will need to submit a new request if you require service later.
          </p>
        </div>

        <div className="flex flex-col gap-2 rounded-card border-2 border-line bg-sunken/40 p-4">
          <div className="flex items-center gap-2 text-ink font-medium">
            <Wrench className="size-4 text-brand shrink-0" />
            <span className="truncate">{booking.serviceTitle}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-small text-muted pt-2 border-t border-line">
            <div className="flex items-center gap-2">
              <User className="size-4 shrink-0" />
              <span>Technician: {booking.technicianName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="size-4 shrink-0" />
              <span>Date: {formatDate(booking.preferredDate)}</span>
            </div>
          </div>

          <div className="pt-2 text-small font-semibold text-ink">
            Quoted Amount: {formatPrice(booking.finalAmount ?? booking.basePrice)}
          </div>
        </div>
      </div>
    </Modal>
  );
}
