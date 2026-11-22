"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  CheckCircle2,
  Copy,
  CreditCard,
  DollarSign,
  Receipt,
  Search,
} from "lucide-react";
import { StatMetricCard } from "@/components/dashboard/StatMetricCard";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { DownloadInvoiceButton } from "@/components/dashboard/DownloadInvoiceButton";
import { Input } from "@/components/ui/Input";
import { PageHeader } from "@/components/ui/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import { EmptyState } from "@/components/ui/EmptyState";

import { api, type Payment, type ApiResponse } from "@/lib/api";
import { useRemoteLoad } from "@/lib/useRemoteLoad";
import { formatDate, formatPrice } from "@/lib/utils";

export default function CustomerPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const { isLoading } = useRemoteLoad([], async (isCurrent) => {
    try {
      const res = await api.get<ApiResponse<{ payments: Payment[] }>>(
        "/payments/my"
      );
      if (!isCurrent()) return;
      setPayments(res.payments || []);
    } catch (err: unknown) {
      if (!isCurrent()) return;
      const message =
        err instanceof Error ? err.message : "Failed to load payment receipts";
      toast.error(message);
    }
  });

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Transaction ID copied to clipboard");
  };

  const totalSpent = useMemo(
    () => payments.reduce((sum, p) => sum + (p.amount || 0), 0),
    [payments]
  );

  const filteredPayments = useMemo(() => {
    if (!searchQuery.trim()) return payments;
    const query = searchQuery.toLowerCase();
    return payments.filter(
      (p) =>
        p.serviceTitle?.toLowerCase().includes(query) ||
        p.technicianName?.toLowerCase().includes(query) ||
        p.transactionId?.toLowerCase().includes(query) ||
        p.bookingId?.toLowerCase().includes(query)
    );
  }, [payments, searchQuery]);

  return (
    <div className="flex flex-col gap-6 w-full">
      <PageHeader
        size="compact"
        title="Payments"
        description="Receipts for the repairs you paid for."
        actions={
          <>
            <ButtonLink href="/dashboard/customer/bookings" variant="secondary" size="md">
              My bookings
            </ButtonLink>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatMetricCard
          label="Total settled"
          value={formatPrice(totalSpent)}
          subtext="Processed via Stripe"
          icon={DollarSign}
          tone="brand"
          isLoading={isLoading}
        />
        <StatMetricCard
          label="Completed invoices"
          value={payments.length}
          subtext="Successful payments"
          icon={CheckCircle2}
          tone="done"
          isLoading={isLoading}
        />
        <StatMetricCard
          label="Payment gateway"
          value="Stripe Direct"
          subtext="Secured 256-bit encryption"
          icon={CreditCard}
          tone="neutral"
          isLoading={isLoading}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-2">
          <h2 className="font-head text-h3 font-bold text-ink">
            Transactions ledger
          </h2>
          <span className="text-caption text-muted tabular-nums">
            ({filteredPayments.length})
          </span>
        </div>

        <div className="w-full sm:w-72">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by device, tech, or tx ID..."
            leadingIcon={<Search className="size-4" />}
          />
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton rows={4} />
      ) : filteredPayments.length === 0 ? (
        <EmptyState
          icon={<Receipt className="size-6 text-brand" />}
          title={
            searchQuery
              ? "No matching payment records found"
              : "No payment history recorded yet"
          }
          description={
            searchQuery
              ? `No transactions match "${searchQuery}". Check the ID or search term.`
              : "Payments are processed securely after your technician completes their repair service."
          }
          action={
            <Link href="/dashboard/customer/bookings">
              <Button variant="primary">
                Check booking status
              </Button>
            </Link>
          }
        />
      ) : (
        <>
          <div className="hidden lg:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Technician</TableHead>
                  <TableHead>Transaction reference</TableHead>
                  <TableHead>Payment date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Tax invoice</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.map((payment) => (
                  <TableRow key={payment._id}>
                    <TableCell>
                      <div className="flex flex-col gap-0.5 max-w-[260px]">
                        <span className="font-semibold text-ink truncate">
                          {payment.serviceTitle}
                        </span>
                        <span className="text-caption font-mono text-muted">
                          Booking ID: {payment.bookingId.slice(-8).toUpperCase()}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-small font-medium text-ink">
                          {payment.technicianName}
                        </span>
                        <span className="text-caption text-muted">
                          {payment.technicianEmail}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(payment.transactionId)}
                        className="inline-flex items-center gap-1.5 font-mono text-small text-muted hover:text-brand transition-colors rounded px-1.5 py-0.5 hover:bg-sunken"
                        title="Click to copy transaction ID"
                      >
                        <span>{payment.transactionId}</span>
                        <Copy className="size-3.5 shrink-0" />
                      </button>
                    </TableCell>
                    <TableCell className="text-small text-muted whitespace-nowrap">
                      {formatDate(payment.paidAt || payment.createdAt)}
                    </TableCell>
                    <TableCell className="font-semibold text-ink tabular-nums whitespace-nowrap">
                      {formatPrice(payment.amount)}
                    </TableCell>
                    <TableCell>
                      <Badge tone="done" size="sm">
                        Paid
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DownloadInvoiceButton
                        bookingId={payment.bookingId}
                        size="sm"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
            {filteredPayments.map((payment) => (
              <div
                key={payment._id}
                className="flex flex-col gap-3 rounded-card border border-line bg-surface p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-1">
                    <span className="font-semibold text-ink line-clamp-1">
                      {payment.serviceTitle}
                    </span>
                    <span className="text-caption text-muted">
                      Technician: {payment.technicianName}
                    </span>
                  </div>
                  <Badge tone="done" size="sm">
                    Paid
                  </Badge>
                </div>

                <div className="flex items-center justify-between border-t border-b border-line py-2.5 text-small">
                  <span className="text-muted">Amount paid:</span>
                  <span className="font-semibold text-ink tabular-nums text-brand">
                    {formatPrice(payment.amount)}
                  </span>
                </div>

                <div className="flex flex-col gap-1 text-caption text-muted">
                  <div className="flex items-center justify-between">
                    <span>Date:</span>
                    <span>{formatDate(payment.paidAt || payment.createdAt)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Reference:</span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(payment.transactionId)}
                      className="inline-flex items-center gap-1 font-mono text-ink hover:text-brand"
                    >
                      <span>{payment.transactionId.slice(0, 16)}...</span>
                      <Copy className="size-3" />
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <DownloadInvoiceButton
                    bookingId={payment.bookingId}
                    size="sm"
                    className="w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
