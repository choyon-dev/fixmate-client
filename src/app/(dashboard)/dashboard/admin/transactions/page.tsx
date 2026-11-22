"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  CreditCard,
  DollarSign,
  Receipt,
  Search,
  TrendingUp,
} from "lucide-react";
import { StatMetricCard } from "@/components/dashboard/StatMetricCard";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { DownloadInvoiceButton } from "@/components/dashboard/DownloadInvoiceButton";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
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
import { useDebouncedValue } from "@/lib/useDebouncedValue";
import { useRemoteLoad } from "@/lib/useRemoteLoad";
import { api, type Payment, type ApiResponse } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/utils";

export default function AdminTransactionsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const debouncedSearch = useDebouncedValue(searchQuery, 300);
  const { isLoading } = useRemoteLoad([page, debouncedSearch], async (isCurrent) => {
    try {
      const params = new URLSearchParams();
      params.set("page", String(page));
      if (debouncedSearch.trim()) {
        params.set("search", debouncedSearch.trim());
      }

      const res = await api.get<
        ApiResponse<{
          payments: Payment[];
          total: number;
          totalRevenue: number;
          totalPages: number;
          currentPage: number;
        }>
      >(`/admin/payments?${params.toString()}`);

      if (!isCurrent()) return;

      setPayments(res.payments || []);
      setTotalCount(res.total || 0);
      setTotalRevenue(typeof res.totalRevenue === "number" ? res.totalRevenue : 0);
      setTotalPages(res.totalPages || 1);
    } catch (err: unknown) {
      if (!isCurrent()) return;
      const message =
        err instanceof Error ? err.message : "Failed to load payment transactions";
      toast.error(message);
    }
  });

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Transaction ID copied to clipboard");
  };

  const averageTransaction =
    totalCount > 0 ? totalRevenue / totalCount : 0;

  return (
    <div className="flex flex-col gap-6 w-full pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-head text-h2 sm:text-h1 font-bold text-ink tracking-tight">
            Financial Ledger & Payments
          </h1>
          <p className="text-body text-muted mt-1">
            Global payment transactions, Stripe checkout references, and platform gross volume.
          </p>
        </div>

        <Link href="/dashboard/admin/bookings">
          <Button variant="secondary" size="md">
            View Bookings Audit
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatMetricCard
          label="Total Gross Volume"
          value={formatPrice(totalRevenue)}
          subtext="Processed across all platform jobs"
          icon={DollarSign}
          tone="done"
        />
        <StatMetricCard
          label="Total Transactions"
          value={totalCount}
          subtext="Completed Stripe checkouts"
          icon={CreditCard}
          tone="brand"
        />
        <StatMetricCard
          label="Average Ticket Value"
          value={formatPrice(averageTransaction)}
          subtext="Mean repair transaction size"
          icon={TrendingUp}
          tone="neutral"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Badge tone="neutral" size="md">
            {totalCount} Completed Transactions
          </Badge>
        </div>

        <div className="w-full sm:w-80">
          <Input
            leadingIcon={<Search className="size-4" />}
            placeholder="Search service, customer, tx ID..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton rows={8} columns={8} />
      ) : payments.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-8">
          <EmptyState
            icon={<Receipt className="size-6" />}
            title="No Transactions Found"
            description={
              searchQuery
                ? `No payment records match "${searchQuery}". Try adjusting your search query.`
                : "No payment transactions have been recorded yet."
            }
          />
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction Reference</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Technician</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Tax Invoice</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((p) => (
                  <TableRow key={p._id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-small font-medium text-ink truncate max-w-[140px]">
                          {p.transactionId}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(p.transactionId)}
                          className="text-muted hover:text-ink transition-colors p-1"
                          title="Copy Transaction ID"
                        >
                          <Copy className="size-3.5" />
                        </button>
                      </div>
                    </TableCell>

                    <TableCell>
                      <span className="font-medium text-ink text-small truncate max-w-[200px] block">
                        {p.serviceTitle}
                      </span>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-ink text-small">
                          {p.customerName}
                        </span>
                        <span className="text-caption text-muted truncate max-w-[140px]">
                          {p.customerEmail}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-ink text-small">
                          {p.technicianName}
                        </span>
                        <span className="text-caption text-muted truncate max-w-[140px]">
                          {p.technicianEmail}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <span className="font-medium text-ink text-small whitespace-nowrap">
                        {formatDate(p.paidAt || p.createdAt)}
                      </span>
                    </TableCell>

                    <TableCell>
                      <span className="font-bold text-ink text-small">
                        {formatPrice(p.amount)}
                      </span>
                    </TableCell>

                    <TableCell>
                      <Badge tone="done" size="sm">
                        Paid
                      </Badge>
                    </TableCell>

                    <TableCell className="text-right">
                      {p.bookingId ? (
                        <DownloadInvoiceButton
                          bookingId={p.bookingId}
                          variant="ghost"
                          size="sm"
                        />
                      ) : (
                        <span className="text-caption text-muted">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2 py-1">
            <span className="text-caption text-muted">
              Showing {payments.length > 0 ? (page - 1) * 10 + 1 : 0} to{" "}
              {Math.min(page * 10, totalCount)} of {totalCount} total transactions
            </span>

            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                leftIcon={<ChevronLeft className="size-4" />}
              >
                Previous
              </Button>
              <span className="text-small font-medium text-ink px-2">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="secondary"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                rightIcon={<ChevronRight className="size-4" />}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
