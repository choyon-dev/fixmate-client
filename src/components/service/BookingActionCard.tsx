"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ArrowRight, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Price } from "@/components/ui/Price";
import { RepairRequestModal } from "@/components/repair/RepairRequestModal";
import { useAuth } from "@/context/AuthContext";
import type { Service } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

export function BookingActionCard({ service }: { service: Service }) {
  const router = useRouter();
  const { user } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);

  const isAvailable = service.isAvailable;
  const isTechnicianOrAdmin = user && (user.role === "technician" || user.role === "admin");
  const isCustomer = user && user.role === "customer";

  const handleActionClick = () => {
    if (!user) {
      router.push(`/sign-in?redirect=/services/${service.slug || service._id}`);
      return;
    }
    if (isCustomer) {
      setModalOpen(true);
    }
  };

  return (
    <>
      <Card className="rounded-[24px] p-6 shadow-sm border border-line bg-surface">
        <div className="flex items-start justify-between gap-4">
          <Price amount={service.basePrice} label="Starting at" size="lg" />
          <Badge tone={isAvailable ? "brand" : "rejected"} size="sm" className="gap-1 mt-1">
            <span
              className={`size-1.5 rounded-full ${
                isAvailable ? "bg-brand animate-pulse" : "bg-red"
              }`}
            />
            {isAvailable ? "Available" : "Unavailable"}
          </Badge>
        </div>
        {service.maxFinalAmount ? (
          <p className="mt-3 text-caption text-muted">
            The final price is agreed after the technician checks the problem, and can be up to {formatPrice(service.maxFinalAmount)}. You pay only when the job is done.
          </p>
        ) : null}

        <div className="mt-5 border-t border-line pt-5">
          {isTechnicianOrAdmin ? (
            <div className="flex flex-col gap-2">
              <Button variant="secondary" size="lg" disabled className="w-full justify-center">
                Request repair
              </Button>
              <p className="flex items-center gap-1.5 text-caption text-muted">
                <AlertCircle className="size-3.5 shrink-0 text-muted" aria-hidden />
                <span>Logged in as {user?.role}. Only customer accounts can book repairs.</span>
              </p>
            </div>
          ) : (
            <Button
              variant="primary"
              size="lg"
              className="w-full justify-center gap-2"
              disabled={!isAvailable}
              onClick={handleActionClick}
            >
              <span>Request repair</span>
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          )}
        </div>

        <ul className="mt-6 flex flex-col gap-2.5 border-t border-line pt-5 text-small text-muted">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="size-4 text-brand shrink-0" aria-hidden />
            <span>Starting price shown before you book</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="size-4 text-brand shrink-0" aria-hidden />
            <span>Pay through Stripe only after the repair is done</span>
          </li>
        </ul>
      </Card>

      {modalOpen && (
        <RepairRequestModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          service={service}
        />
      )}
    </>
  );
}
