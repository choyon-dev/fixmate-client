"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface DownloadInvoiceButtonProps {
  bookingId: string;
  variant?: "primary" | "secondary" | "ghost" | "dark" | "inverse" | "danger";
  size?: "sm" | "md" | "lg";
  className?: string;
  showIconOnly?: boolean;
}

export function DownloadInvoiceButton({
  bookingId,
  variant = "secondary",
  size = "sm",
  className,
  showIconOnly = false,
}: DownloadInvoiceButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const apiBase =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const token =
        typeof window !== "undefined"
          ? localStorage.getItem("fixmate_token")
          : null;

      const headers: Record<string, string> = {};
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const res = await fetch(`${apiBase}/bookings/${bookingId}/invoice`, {
        method: "GET",
        headers,
        credentials: "include",
      });

      if (!res.ok) {
        let errorMsg = "Failed to download invoice";
        try {
          const errData = await res.json();
          if (errData.error) errorMsg = errData.error;
        } catch {
          errorMsg = res.statusText || errorMsg;
        }
        throw new Error(errorMsg);
      }

      const blob = await res.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `FixMate-Invoice-${bookingId}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);

      toast.success("PDF invoice downloaded successfully.");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to download invoice";
      toast.error(message);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleDownload}
      isLoading={isDownloading}
      leftIcon={<Download className="size-3.5" />}
      className={className}
      aria-label="Download PDF invoice"
    >
      {!showIconOnly && "Download Invoice"}
    </Button>
  );
}
