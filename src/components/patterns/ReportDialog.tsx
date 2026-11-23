"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Flag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { RadioList } from "@/components/ui/OptionList";
import { Skeleton } from "@/components/ui/Skeleton";
import { Textarea } from "@/components/ui/Textarea";
import { useAuth } from "@/context/AuthContext";
import { api, type ReportOptions } from "@/lib/api";

let optionsRequest: Promise<ReportOptions> | null = null;
const loadOptions = () => {
  optionsRequest ??= api.get<ReportOptions>("/reports/options").catch((err) => {
    optionsRequest = null;
    throw err;
  });
  return optionsRequest;
};

export function ReportDialog({
  targetType,
  targetId,
  targetName,
  returnTo,
}: {
  targetType: "service" | "technician";
  targetId: string;
  targetName: string;
  returnTo: string;
}) {
  const router = useRouter();
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<ReportOptions | null>(null);
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [isSending, setIsSending] = useState(false);

  const open = () => {
    if (!user) {
      router.push(`/sign-in?redirect=${encodeURIComponent(returnTo)}`);
      return;
    }
    setIsOpen(true);
    loadOptions()
      .then(setOptions)
      .catch(() => toast.error("Report options could not be loaded. Try again."));
  };

  const send = async () => {
    if (!reason) {
      toast.error("Choose a reason");
      return;
    }
    setIsSending(true);
    try {
      const res = await api.post<{ message: string }>("/reports", { targetType, targetId, reason, details: details.trim() });
      toast.success(res.message);
      setIsOpen(false);
      setReason("");
      setDetails("");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "The report could not be sent");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <Button type="button" variant="ghost" size="sm" leftIcon={<Flag className="size-3.5" />} onClick={open}>
        Report {targetType === "service" ? "this listing" : "this technician"}
      </Button>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={`Report ${targetName}`}
        description="An admin reads every report. The technician does not see who sent it."
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={send} isLoading={isSending} disabled={!reason}>
              Send report
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-5">
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-small font-semibold text-ink">What went wrong?</legend>
            {options ? (
              <RadioList name="report-reason" items={options.reasons} value={reason} onChange={setReason} />
            ) : (
              <div className="flex flex-col gap-2">
                {Array.from({ length: 5 }, (_, index) => (
                  <Skeleton key={index} shape="line" className="h-6 w-3/4" />
                ))}
              </div>
            )}
          </fieldset>
          <Textarea
            label="Details"
            value={details}
            maxLength={options?.maxDetails}
            rows={4}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="What happened, and when?"
            helperText={reason === "other" ? "Tell us at least a sentence so an admin can follow up." : "Optional, but it helps an admin act faster."}
          />
        </div>
      </Modal>
    </>
  );
}
