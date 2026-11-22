"use client";

import React, { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Check, Ban, DollarSign, Clock, MapPin, User, Wrench } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { api, type Service, type ApiResponse } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

interface ServiceDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service | null;
  onStatusUpdated: (serviceId: string, newStatus: "approved" | "rejected") => void;
}

export function ServiceDetailsModal({
  isOpen,
  onClose,
  service,
  onStatusUpdated,
}: ServiceDetailsModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!service) return null;

  const handleModerate = async (status: "approved" | "rejected") => {
    setIsSubmitting(true);
    try {
      await api.patch<ApiResponse<{ service: Service }>>(
        `/admin/services/${service._id}/approval`,
        { approvalStatus: status }
      );

      toast.success(
        `Service "${service.title}" has been ${status === "approved" ? "approved for catalog listing" : "rejected"}.`
      );
      onStatusUpdated(service._id, status);
      onClose();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to moderate service";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const approval = service.approvalStatus || service.status || "pending";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Service Verification"
      description="Review technical details and decide catalog approval status."
      maxWidth="lg"
      footer={
        <div className="flex w-full flex-col-reverse justify-between gap-3 sm:flex-row">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Close
          </Button>

          <div className="flex items-center gap-2">
            {approval !== "rejected" && (
              <Button
                type="button"
                variant="danger"
                onClick={() => handleModerate("rejected")}
                isLoading={isSubmitting}
                leftIcon={<Ban className="size-4" />}
              >
                Reject Service
              </Button>
            )}

            {approval !== "approved" && (
              <Button
                type="button"
                variant="primary"
                onClick={() => handleModerate("approved")}
                isLoading={isSubmitting}
                leftIcon={<Check className="size-4" />}
              >
                Approve Service
              </Button>
            )}
          </div>
        </div>
      }
    >
      <div className="flex flex-col gap-5 py-2">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between border-b border-line pb-4">
          <div className="flex items-center gap-3">
            <div className="relative size-16 rounded-control overflow-hidden border border-line bg-sunken shrink-0">
              <Image
                src={service.image || "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"}
                alt={service.title}
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
            <div>
              <h3 className="font-head text-h3 font-semibold text-ink line-clamp-1">
                {service.title}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge tone="brand" size="sm">
                  {service.category}
                </Badge>
                <span className="text-caption text-muted font-mono">
                  ID: {service._id.slice(-6).toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          <Badge
            tone={
              approval === "approved"
                ? "done"
                : approval === "rejected"
                ? "rejected"
                : "progress"
            }
            size="md"
          >
            {approval === "approved"
              ? "Approved"
              : approval === "rejected"
              ? "Rejected"
              : "Pending Review"}
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-small">
          <div className="flex items-center gap-2 rounded-control border border-line p-2.5 bg-sunken/40">
            <User className="size-4 text-brand shrink-0" />
            <span className="text-muted">Technician:</span>
            <span className="font-medium text-ink truncate">
              {service.technicianName} ({service.technicianEmail})
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-control border border-line p-2.5 bg-sunken/40">
            <DollarSign className="size-4 text-brand shrink-0" />
            <span className="text-muted">Base Price:</span>
            <span className="font-semibold text-ink tabular-nums">
              {formatPrice(service.basePrice)}
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-control border border-line p-2.5 bg-sunken/40">
            <Clock className="size-4 text-brand shrink-0" />
            <span className="text-muted">Duration:</span>
            <span className="font-medium text-ink">
              {service.estimatedDuration || "1 - 2 hours"}
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-control border border-line p-2.5 bg-sunken/40">
            <MapPin className="size-4 text-brand shrink-0" />
            <span className="text-muted">Mode & Area:</span>
            <span className="font-medium text-ink truncate">
              {service.serviceMode} - {service.serviceArea || "All Areas"}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 pt-2">
          <span className="text-small font-semibold text-ink">Scope & Technical Description</span>
          <p className="text-small text-muted bg-sunken/40 rounded-card border border-line p-3.5 whitespace-pre-line">
            {service.description}
          </p>
        </div>
      </div>
    </Modal>
  );
}
