"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Calendar, Phone, MapPin } from "lucide-react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Textarea } from "@/components/ui/Textarea";
import { useAuth } from "@/context/AuthContext";
import { api, type Service } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

interface RepairRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service;
}

export function RepairRequestModal({ isOpen, onClose, service }: RepairRequestModalProps) {
  const router = useRouter();
  const { user } = useAuth();

  const todayStr = new Date().toISOString().split("T")[0];
  const availability = service.technician?.availability;
  const workingDays = availability ? availability.days.map((day) => day.value) : null;
  const weekdayOf = (dateStr: string) => new Date(`${dateStr}T00:00:00Z`).getUTCDay();
  const isWorkingDay = (dateStr: string) => !workingDays || workingDays.includes(weekdayOf(dateStr));
  const firstWorkingDate = () => {
    for (let offset = 1; offset <= 14; offset += 1) {
      const candidate = new Date();
      candidate.setDate(candidate.getDate() + offset);
      const candidateStr = candidate.toISOString().split("T")[0];
      if (isWorkingDay(candidateStr)) return candidateStr;
    }
    return todayStr;
  };
  const tomorrowStr = firstWorkingDate();

  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address || "");
  const [preferredDate, setPreferredDate] = useState(tomorrowStr);
  const [problemDescription, setProblemDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const charCount = problemDescription.trim().length;
  const isDescriptionValid = charCount >= 20;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!phone.trim()) {
      setErrorMessage("Please provide a valid contact phone number.");
      return;
    }

    if (!address.trim()) {
      setErrorMessage("Please enter your complete service address.");
      return;
    }

    if (!preferredDate) {
      setErrorMessage("Please select your preferred service date.");
      return;
    }

    if (!isWorkingDay(preferredDate)) {
      setErrorMessage(`${service.technician?.name ?? "The technician"} doesn't work that day. Pick one of: ${availability?.days.map((day) => day.label).join(", ")}.`);
      return;
    }

    if (!isDescriptionValid) {
      setErrorMessage("Problem description must be at least 20 characters.");
      return;
    }

    try {
      setIsSubmitting(true);
      await api.post("/bookings", {
        serviceId: service._id,
        customerPhone: phone.trim(),
        address: address.trim(),
        preferredDate,
        problemDescription: problemDescription.trim(),
      });

      onClose();
      router.push("/dashboard/customer/bookings?requested=true");
    } catch (err: unknown) {
      const errorObj = err as { message?: string; error?: string };
      const message = errorObj.error || errorObj.message || "Failed to submit repair request.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Request a repair"
      description={`Booking ${service.title} with upfront transparent pricing.`}
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6 pt-2">
        {errorMessage && (
          <Alert tone="danger" title="Unable to submit request">
            {errorMessage}
          </Alert>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Customer name"
            value={user?.name || ""}
            disabled
            readOnly
            className="bg-sunken text-muted"
          />
          <Input
            label="Account email"
            value={user?.email || ""}
            disabled
            readOnly
            className="bg-sunken text-muted"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Phone number"
            type="tel"
            required
            placeholder="e.g. +880 1712 345678"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            leadingIcon={<Phone className="size-4" />}
          />
          <Input
            label="Preferred date"
            type="date"
            required
            min={todayStr}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            leadingIcon={<Calendar className="size-4" />}
            helperText={availability ? `Works ${availability.days.map((day) => day.short).join(", ")}, ${availability.hours}` : undefined}
            error={preferredDate && !isWorkingDay(preferredDate) ? "Day off for this technician" : undefined}
          />
        </div>

        <Input
          label="Address"
          required
          placeholder="House / flat / road, area, city"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          leadingIcon={<MapPin className="size-4" />}
        />

        <div className="flex flex-col gap-1.5">
          <Textarea
            label="What is wrong?"
            required
            rows={3}
            placeholder="Describe the issue, symptoms, device brand/model, or error codes in detail..."
            value={problemDescription}
            onChange={(e) => setProblemDescription(e.target.value)}
            helperText={`${charCount} / 20 characters minimum`}
          />
        </div>

        <div className="flex items-center justify-between rounded-card border border-line bg-sunken/60 p-3.5">
          <div className="flex items-center gap-2 text-small text-muted">
            <ShieldCheck className="size-4 text-brand" aria-hidden />
            <span>Pay {formatPrice(service.basePrice)} only after repair is completed</span>
          </div>
          <span className="font-head text-h3 font-bold text-ink tabular-nums">
            {formatPrice(service.basePrice)}
          </span>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? "Submitting Request..." : "Confirm Repair Request"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
