"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { AlertCircle, Ban, Wrench } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { api, type Booking, type ApiResponse } from "@/lib/api";

interface RejectJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  onSuccess: (updatedBooking: Booking) => void;
}

export function RejectJobModal({
  isOpen,
  onClose,
  booking,
  onSuccess,
}: RejectJobModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!booking) return null;

  const handleConfirmReject = async () => {
    setIsSubmitting(true);
    try {
      const res = await api.patch<ApiResponse<{ booking: Booking }>>(
        `/bookings/${booking._id}/status`,
        { status: "rejected" }
      );

      toast.success("Job request has been declined.");
      if (res.booking) {
        onSuccess(res.booking);
      } else {
        onSuccess({
          ...booking,
          status: "rejected",
          statusHistory: [
            ...booking.statusHistory,
            {
              status: "rejected",
              changedAt: new Date().toISOString(),
              changedBy: booking.technicianEmail,
            },
          ],
        });
      }
      onClose();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to reject job request";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Decline Repair Request"
      description="Are you sure you want to decline this job request? The customer will be informed that the technician is currently unavailable."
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
            variant="danger"
            onClick={handleConfirmReject}
            isLoading={isSubmitting}
            leftIcon={<Ban className="size-4" />}
          >
            Decline Request
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-4 py-2">
        <div className="flex items-start gap-3 rounded-control border border-status-rejected/30 bg-status-rejected-fill/40 p-3.5 text-status-rejected">
          <AlertCircle className="size-5 shrink-0" />
          <p className="text-small">
            Declining will release this request. Only decline if you are unable to fulfill the requested schedule or service location.
          </p>
        </div>

        <div className="flex flex-col gap-2 rounded-card border-2 border-line bg-sunken/40 p-3 text-small text-ink">
          <div className="flex items-center gap-2 font-medium">
            <Wrench className="size-4 text-brand shrink-0" />
            <span className="truncate">{booking.serviceTitle}</span>
          </div>
          <div className="text-muted text-caption">
            Customer: {booking.customerName} ({booking.customerPhone})
          </div>
        </div>
      </div>
    </Modal>
  );
}
