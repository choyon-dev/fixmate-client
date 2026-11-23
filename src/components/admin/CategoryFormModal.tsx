"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Choice";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Textarea } from "@/components/ui/Textarea";
import { api, type AdminCategory } from "@/lib/api";
import { CategoryIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

interface CategoryDraft {
  label: string;
  description: string;
  icon: string;
  defaultImage: string;
  order: string;
  active: boolean;
}

const emptyDraft = (icons: string[], order: number): CategoryDraft => ({
  label: "",
  description: "",
  icon: icons[0] ?? "",
  defaultImage: "",
  order: String(order),
  active: true,
});

export function CategoryFormModal({
  category,
  icons,
  nextOrder,
  isOpen,
  onClose,
  onSaved,
}: {
  category: AdminCategory | null;
  icons: string[];
  nextOrder: number;
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [draft, setDraft] = useState<CategoryDraft>(() =>
    category
      ? { label: category.label, description: category.description, icon: category.icon, defaultImage: category.defaultImage, order: String(category.order), active: category.active }
      : emptyDraft(icons, nextOrder)
  );
  const [isSaving, setIsSaving] = useState(false);
  const set = <K extends keyof CategoryDraft>(key: K, value: CategoryDraft[K]) => setDraft((current) => ({ ...current, [key]: value }));

  const save = async () => {
    setIsSaving(true);
    try {
      const body = {
        label: draft.label.trim(),
        description: draft.description.trim(),
        icon: draft.icon,
        defaultImage: draft.defaultImage.trim(),
        order: Number(draft.order),
        active: draft.active,
      };
      if (category) await api.patch(`/admin/categories/${category.slug}`, body);
      else await api.post("/admin/categories", body);
      toast.success(category ? "Category updated" : "Category added");
      onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "The category could not be saved");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={category ? `Edit ${category.label}` : "Add a category"}
      description={category ? `Link stays /categories/${category.slug}.` : "The link is made from the name and can't change later."}
      maxWidth="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={save} isLoading={isSaving} disabled={!draft.label.trim() || !draft.description.trim() || !draft.defaultImage.trim()}>
            {category ? "Save changes" : "Add category"}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
          <Input label="Name" required maxLength={40} value={draft.label} onChange={(e) => set("label", e.target.value)} placeholder="e.g. Microwave oven" />
          <Input label="Order" type="number" min={0} step={1} value={draft.order} onChange={(e) => set("order", e.target.value)} />
        </div>
        <Textarea label="Short description" required maxLength={200} rows={2} value={draft.description} onChange={(e) => set("description", e.target.value)} placeholder="What repairs this category covers" />
        <Input label="Photo link" required value={draft.defaultImage} onChange={(e) => set("defaultImage", e.target.value)} placeholder="https://" helperText="Used for the category page and for services added without a photo." />
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-small font-semibold text-ink">Icon</legend>
          <div role="radiogroup" aria-label="Icon" className="flex flex-wrap gap-2">
            {icons.map((icon) => (
              <button
                key={icon}
                type="button"
                role="radio"
                aria-checked={draft.icon === icon}
                aria-label={icon.replace(/-\d*$/, "").replace(/-/g, " ")}
                onClick={() => set("icon", icon)}
                className={cn(
                  "inline-flex size-11 items-center justify-center rounded-full border transition-colors [&_svg]:size-5",
                  draft.icon === icon ? "border-brand bg-brand-soft text-brand" : "border-line text-muted hover:border-line-strong hover:text-ink"
                )}
              >
                <CategoryIcon name={icon} aria-hidden />
              </button>
            ))}
          </div>
        </fieldset>
        <Checkbox label="Show this category on the site" checked={draft.active} onChange={(e) => set("active", e.target.checked)} />
      </div>
    </Modal>
  );
}
