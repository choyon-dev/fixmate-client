"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Eye, EyeOff, Pencil, PlusCircle, Tags, Trash2 } from "lucide-react";
import { CategoryFormModal } from "@/components/admin/CategoryFormModal";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { api, type AdminCategory } from "@/lib/api";
import { categoryHref } from "@/lib/catalog";
import { CategoryIcon } from "@/lib/icons";
import { useRemoteLoad } from "@/lib/useRemoteLoad";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [icons, setIcons] = useState<string[]>([]);
  const [editing, setEditing] = useState<AdminCategory | "new" | null>(null);
  const [busySlug, setBusySlug] = useState<string | null>(null);

  const { isLoading, reload } = useRemoteLoad([], async (isCurrent) => {
    try {
      const [list, iconList] = await Promise.all([
        api.get<{ categories: AdminCategory[] }>("/admin/categories"),
        api.get<{ icons: string[] }>("/admin/categories/icons"),
      ]);
      if (!isCurrent()) return;
      setCategories([...list.categories].sort((a, b) => a.order - b.order));
      setIcons(iconList.icons);
    } catch (err: unknown) {
      if (!isCurrent()) return;
      toast.error(err instanceof Error ? err.message : "Categories could not be loaded");
    }
  });

  const toggleActive = async (category: AdminCategory) => {
    setBusySlug(category.slug);
    try {
      await api.patch(`/admin/categories/${category.slug}`, { active: !category.active });
      toast.success(category.active ? `${category.label} is hidden` : `${category.label} is visible again`);
      reload();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Could not update the category");
    } finally {
      setBusySlug(null);
    }
  };

  const remove = async (category: AdminCategory) => {
    if (!window.confirm(`Delete ${category.label}? This can't be undone.`)) return;
    setBusySlug(category.slug);
    try {
      await api.delete(`/admin/categories/${category.slug}`);
      toast.success(`${category.label} deleted`);
      reload();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Could not delete the category");
    } finally {
      setBusySlug(null);
    }
  };

  const nextOrder = categories.length ? Math.max(...categories.map((category) => category.order)) + 1 : 0;

  return (
    <div className="flex w-full flex-col gap-6 pb-10">
      <PageHeader
        size="compact"
        title="Categories"
        description="Add, rename, reorder or hide the repair categories customers browse."
        actions={
          <Button leftIcon={<PlusCircle className="size-4" />} onClick={() => setEditing("new")} disabled={icons.length === 0}>
            Add category
          </Button>
        }
      />

      {isLoading && categories.length === 0 ? (
        <TableSkeleton rows={6} columns={6} />
      ) : categories.length === 0 ? (
        <EmptyState icon={<Tags aria-hidden />} title="No categories yet" description="Add the first category to let technicians list services." />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Category</TableHead>
              <TableHead>Services</TableHead>
              <TableHead>Bookings</TableHead>
              <TableHead>Order</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.slug}>
                <TableCell>
                  <div className="flex items-center gap-3.5">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-line bg-sunken">
                      {category.featureImage || category.defaultImage ? (
                        <img
                          src={category.featureImage || category.defaultImage}
                          alt={category.label}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-brand-soft text-brand">
                          <CategoryIcon name={category.icon} aria-hidden />
                        </div>
                      )}
                      <span className="absolute bottom-0 right-0 flex size-5 items-center justify-center rounded-tl-md bg-surface/90 text-brand shadow-xs backdrop-blur-xs [&_svg]:size-3">
                        <CategoryIcon name={category.icon} aria-hidden />
                      </span>
                    </div>
                    <div className="flex min-w-0 flex-col">
                      <Link href={categoryHref(category.slug)} className="font-semibold text-ink hover:text-brand">
                        {category.label}
                      </Link>
                      <span className="max-w-xs truncate text-caption text-muted" title={category.description}>
                        {category.description}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="tabular-nums">
                  {category.services.approved} live
                  {category.services.pending > 0 && <span className="text-muted"> · {category.services.pending} pending</span>}
                </TableCell>
                <TableCell className="tabular-nums">{category.bookings}</TableCell>
                <TableCell className="tabular-nums">{category.order}</TableCell>
                <TableCell>
                  <Badge tone={category.active ? "brand" : "neutral"}>{category.active ? "Visible" : "Hidden"}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap justify-end gap-2">
                    <Button variant="ghost" size="sm" leftIcon={<Pencil className="size-3.5" />} onClick={() => setEditing(category)}>
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      isLoading={busySlug === category.slug}
                      leftIcon={category.active ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                      onClick={() => toggleActive(category)}
                    >
                      {category.active ? "Hide" : "Show"}
                    </Button>
                    {category.services.total === 0 && (
                      <Button variant="ghost" size="sm" leftIcon={<Trash2 className="size-3.5" />} onClick={() => remove(category)}>
                        Delete
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {editing && (
        <CategoryFormModal
          key={editing === "new" ? "new" : editing.slug}
          category={editing === "new" ? null : editing}
          icons={icons}
          nextOrder={nextOrder}
          isOpen
          onClose={() => setEditing(null)}
          onSaved={reload}
        />
      )}
    </div>
  );
}
