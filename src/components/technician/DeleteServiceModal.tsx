"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { AlertCircle, Trash2, Wrench } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { api, type Service, type ApiResponse } from "@/lib/api";

interface DeleteServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service | null;
  onSuccess: (deletedId: string) => void;
}

export function DeleteServiceModal({
  isOpen,
  onClose,
  service,
  onSuccess,
}: DeleteServiceModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  if (!service) return null;

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await api.delete<ApiResponse>(`/services/${service._id}`);
      toast.success("Service listing deleted successfully");
      onSuccess(service._id);
      onClose();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to delete service";
      toast.error(message);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Service Listing"
      description="Are you sure you want to delete this repair service listing? This action cannot be undone."
      maxWidth="md"
      footer={
        <div className="flex w-full flex-col-reverse gap-2 sm:w-auto sm:flex-row">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isDeleting}
          >
            Keep Service
          </Button>
          <Button
            type="button"
            variant="danger"
            onClick={handleDelete}
            isLoading={isDeleting}
            leftIcon={<Trash2 className="size-4" />}
          >
            Delete Listing
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-4 py-2">
        <div className="flex items-start gap-3 rounded-control border border-status-rejected/30 bg-status-rejected-fill/40 p-3.5 text-status-rejected">
          <AlertCircle className="size-5 shrink-0" />
          <p className="text-small">
            Deleting this listing will remove it from the catalog. Existing historical bookings for this service will remain preserved in your records.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-card border-2 border-line bg-sunken/40 p-3 text-small text-ink font-medium">
          <Wrench className="size-4 text-brand shrink-0" />
          <span className="truncate">{service.title}</span>
        </div>
      </div>
    </Modal>
  );
}
