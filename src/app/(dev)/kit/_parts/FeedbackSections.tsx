"use client";

import React, { useState } from "react";
import { CalendarDays, Info } from "lucide-react";
import { toast } from "sonner";
import { Button, ButtonLink, IconButton } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import { Alert } from "@/components/ui/Alert";
import { Tooltip } from "@/components/ui/Tooltip";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { Pagination } from "@/components/ui/Pagination";
import { SegmentedControl, TabPanel, Tabs } from "@/components/ui/Tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { SearchField } from "@/components/ui/SearchField";
import { RemovableChip } from "@/components/ui/Chip";
import { Sheet } from "@/components/ui/Sheet";
import { KitRow, KitSection } from "./KitSection";

export function FeedbackSections() {
  const [tab, setTab] = useState("active");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(2);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [chips, setChips] = useState(["Air conditioner", "Home visit"]);

  return (
    <>
      <KitSection id="navigation" title="Tabs, sorting and pages">
        <KitRow label="Tabs with counts (arrow keys move between tabs)">
          <div className="flex w-full flex-col gap-3">
            <Tabs
              label="Booking filters"
              idPrefix="kit-bookings"
              value={tab}
              onValueChange={setTab}
              items={[
                { value: "active", label: "Active jobs", count: 3 },
                { value: "completed", label: "Completed", count: 8 },
                { value: "cancelled", label: "Cancelled", count: 1 },
              ]}
            />
            <TabPanel idPrefix="kit-bookings" value={tab} className="text-small text-muted">
              Showing the {tab} tab.
            </TabPanel>
          </div>
        </KitRow>
        <KitRow label="Segmented control">
          <SegmentedControl
            label="Sort services"
            value={sort}
            onValueChange={setSort}
            options={[
              { value: "newest", label: "Newest" },
              { value: "price_asc", label: "Price: low to high" },
              { value: "price_desc", label: "Price: high to low" },
            ]}
          />
        </KitRow>
        <KitRow label="Pagination">
          <Pagination page={page} totalPages={8} onPageChange={setPage} />
        </KitRow>
      </KitSection>

      <KitSection id="search" title="Search and filter controls">
        <KitRow label="Search field (searches 400ms after typing stops; Enter searches now)">
          <SearchField label="Search repairs" placeholder="Search repairs" value={query} onSearch={setQuery} className="w-full max-w-md" />
          <span className="text-small text-muted">Last search: {query || "none"}</span>
        </KitRow>
        <KitRow label="Removable chips">
          {chips.map((chip) => (
            <RemovableChip key={chip} label={chip} removeLabel={`Remove ${chip} filter`} onRemove={() => setChips(chips.filter((item) => item !== chip))} />
          ))}
          {chips.length === 0 && (
            <Button variant="ghost" size="sm" onClick={() => setChips(["Air conditioner", "Home visit"])}>
              Restore chips
            </Button>
          )}
        </KitRow>
        <KitRow label="Bottom sheet">
          <Button variant="secondary" onClick={() => setIsSheetOpen(true)}>
            Open sheet
          </Button>
        </KitRow>
      </KitSection>

      <KitSection id="feedback" title="Feedback">
        <div className="grid gap-4 md:grid-cols-2">
          <Alert tone="info" title="Your request was sent">
            Karim usually replies within 2 hours.
          </Alert>
          <Alert tone="success" title="Payment received">
            Your invoice is ready to download.
          </Alert>
          <Alert tone="warning" title="Awaiting payment" action={<Button size="sm">Pay now</Button>}>
            The job is complete. Pay to close the booking.
          </Alert>
          <Alert tone="danger" title="Card declined">
            Try another card, or contact your bank.
          </Alert>
        </div>
        <KitRow label="Toast and tooltip">
          <Button variant="secondary" onClick={() => toast.success("Booking request sent to Karim Ullah")}>
            Show a toast
          </Button>
          <Tooltip content="The final price is set after inspection">
            <IconButton label="About the price" variant="outline" icon={<Info aria-hidden />} />
          </Tooltip>
          <Button variant="danger" onClick={() => setIsModalOpen(true)}>
            Open dialog
          </Button>
        </KitRow>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-tile border-2 border-line p-3">
            <Skeleton className="aspect-[4/3] rounded-2xl" />
            <Skeleton shape="line" className="w-2/5" />
            <Skeleton shape="line" className="h-6 w-4/5" />
            <div className="flex items-center gap-3">
              <Skeleton shape="circle" className="size-9.5" />
              <Skeleton shape="line" className="w-1/3" />
            </div>
          </div>
          <EmptyState
            icon={<CalendarDays />}
            title="No bookings yet"
            description="When you book a repair it shows up here with its status and price."
            action={<ButtonLink href="#feedback">Find a service</ButtonLink>}
          />
        </div>
      </KitSection>

      <KitSection id="table" title="Table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Service</TableHead>
              <TableHead>Technician</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-semibold">Split AC jet wash</TableCell>
              <TableCell>Rahim Ahmed</TableCell>
              <TableCell>24 Nov</TableCell>
              <TableCell className="text-right tabular-nums">$40</TableCell>
              <TableCell>
                <StatusBadge status="in-progress" size="sm" />
              </TableCell>
              <TableCell>
                <StatusBadge status="unpaid" size="sm" />
              </TableCell>
              <TableCell>
                <Button variant="ghost" size="sm">
                  Details
                </Button>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-semibold">iPhone screen replacement</TableCell>
              <TableCell>Karim Ullah</TableCell>
              <TableCell>19 Nov</TableCell>
              <TableCell className="text-right tabular-nums">$82</TableCell>
              <TableCell>
                <StatusBadge status="completed" size="sm" />
              </TableCell>
              <TableCell>
                <StatusBadge status="unpaid" size="sm" />
              </TableCell>
              <TableCell>
                <Button size="sm">Pay now</Button>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-semibold">Laptop thermal overhaul</TableCell>
              <TableCell>Karim Ullah</TableCell>
              <TableCell>12 Nov</TableCell>
              <TableCell className="text-right tabular-nums">$35</TableCell>
              <TableCell>
                <StatusBadge status="completed" size="sm" />
              </TableCell>
              <TableCell>
                <StatusBadge status="paid" size="sm" />
              </TableCell>
              <TableCell>
                <Button variant="ghost" size="sm">
                  Invoice
                </Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </KitSection>

      <Sheet
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        title="Filters"
        footer={
          <Button fullWidth size="lg" onClick={() => setIsSheetOpen(false)}>
            Show results
          </Button>
        }
      >
        <p className="text-base text-muted">Filter controls go here.</p>
      </Sheet>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Cancel this booking?"
        maxWidth="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Keep booking
            </Button>
            <Button variant="danger" onClick={() => setIsModalOpen(false)}>
              Cancel booking
            </Button>
          </>
        }
      >
        Karim Ullah has not accepted it yet, so nothing is charged. You can book again any time.
      </Modal>
    </>
  );
}
