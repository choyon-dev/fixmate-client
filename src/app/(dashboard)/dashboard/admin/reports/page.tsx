"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { CheckCircle2, Flag, XCircle } from "lucide-react";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { Textarea } from "@/components/ui/Textarea";
import { api, type AdminReport } from "@/lib/api";
import { technicianHref } from "@/lib/catalog";
import { useRemoteLoad } from "@/lib/useRemoteLoad";
import { formatDate } from "@/lib/utils";

type Status = "open" | "resolved" | "dismissed";

const statusTone = { open: "requested", resolved: "done", dismissed: "neutral" } as const;

export default function AdminReportsPage() {
  const [status, setStatus] = useState<Status>("open");
  const [reports, setReports] = useState<AdminReport[]>([]);
  const [counts, setCounts] = useState<Record<Status, number>>({ open: 0, resolved: 0, dismissed: 0 });
  const [statusLabels, setStatusLabels] = useState<Record<string, string>>({});
  const [closing, setClosing] = useState<{ report: AdminReport; next: "resolved" | "dismissed" } | null>(null);
  const [note, setNote] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const { isLoading, reload } = useRemoteLoad([status], async (isCurrent) => {
    try {
      const [data, options] = await Promise.all([
        api.get<{ reports: AdminReport[]; counts: Record<Status, number> }>(`/admin/reports?status=${status}`),
        api.get<{ statuses: Array<{ value: string; label: string }> }>("/reports/options"),
      ]);
      if (!isCurrent()) return;
      setReports(data.reports);
      setCounts(data.counts);
      setStatusLabels(Object.fromEntries(options.statuses.map((option) => [option.value, option.label])));
    } catch (err: unknown) {
      if (!isCurrent()) return;
      toast.error(err instanceof Error ? err.message : "Reports could not be loaded");
    }
  });

  const tabs: TabItem[] = (["open", "resolved", "dismissed"] as Status[]).map((value) => ({ value, label: statusLabels[value] ?? value, count: counts[value] }));

  const submit = async () => {
    if (!closing) return;
    setIsSaving(true);
    try {
      await api.patch(`/admin/reports/${closing.report._id}`, { status: closing.next, resolutionNote: note.trim() });
      toast.success(closing.next === "resolved" ? "Report resolved. The reporter was told." : "Report dismissed. The reporter was told.");
      setClosing(null);
      setNote("");
      reload();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Could not update the report");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex w-full flex-col gap-6 pb-10">
      <PageHeader size="compact" title="Reports" description="Listings and technicians customers flagged. The reporter hears the outcome." />
      <Tabs items={tabs} value={status} onValueChange={(value) => setStatus(value as Status)} label="Report status" idPrefix="admin-reports" />

      {isLoading && reports.length === 0 ? (
        <TableSkeleton rows={4} columns={4} />
      ) : reports.length === 0 ? (
        <EmptyState icon={<Flag aria-hidden />} title={status === "open" ? "No open reports" : "Nothing here yet"} description="New reports from customers show up in the open tab." />
      ) : (
        <ul className="grid gap-2.5 lg:grid-cols-2">
          {reports.map((report) => (
            <li key={report._id}>
              <Card className="h-full gap-3 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone={statusTone[report.status]}>{report.reasonLabel}</Badge>
                  <span className="text-caption text-muted">{formatDate(report.createdAt)}</span>
                </div>
                <p className="text-small text-muted">
                  About{" "}
                  {report.targetType === "service" && report.serviceId ? (
                    <Link href={`/services/${report.serviceId}`} className="font-semibold text-ink hover:text-brand">
                      {report.serviceTitle}
                    </Link>
                  ) : null}
                  {report.targetType === "service" ? " by " : ""}
                  {report.technicianSlug ? (
                    <Link href={technicianHref(report.technicianSlug)} className="font-semibold text-ink hover:text-brand">
                      {report.technicianName}
                    </Link>
                  ) : (
                    <span className="font-semibold text-ink">{report.technicianName}</span>
                  )}
                </p>
                {report.details && <p className="text-body text-ink/90">{report.details}</p>}
                <p className="text-caption text-muted">
                  From {report.reporterName} ({report.reporterEmail})
                </p>
                {report.status !== "open" && report.resolutionNote && <p className="rounded-control bg-sunken px-3 py-2 text-small text-muted">Note: {report.resolutionNote}</p>}
                {report.status === "open" && (
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    <Button size="sm" leftIcon={<CheckCircle2 className="size-3.5" />} onClick={() => setClosing({ report, next: "resolved" })}>
                      Resolve
                    </Button>
                    <Button size="sm" variant="ghost" leftIcon={<XCircle className="size-3.5" />} onClick={() => setClosing({ report, next: "dismissed" })}>
                      Dismiss
                    </Button>
                  </div>
                )}
              </Card>
            </li>
          ))}
        </ul>
      )}

      <Modal
        isOpen={Boolean(closing)}
        onClose={() => setClosing(null)}
        title={closing?.next === "resolved" ? "Resolve report" : "Dismiss report"}
        description="Your note is sent to the person who reported it."
        footer={
          <>
            <Button variant="ghost" onClick={() => setClosing(null)}>
              Cancel
            </Button>
            <Button onClick={submit} isLoading={isSaving}>
              {closing?.next === "resolved" ? "Resolve" : "Dismiss"}
            </Button>
          </>
        }
      >
        <Textarea label="Note to the reporter" rows={3} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What you checked and what happens next" />
      </Modal>
    </div>
  );
}
