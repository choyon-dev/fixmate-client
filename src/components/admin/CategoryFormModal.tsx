"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Image as ImageIcon, Loader2, Sparkles, Upload } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Choice";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Textarea } from "@/components/ui/Textarea";
import { api, uploadToImgBB, type AdminCategory } from "@/lib/api";
import { CategoryIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

interface CategoryDraft {
  label: string;
  description: string;
  icon: string;
  defaultImage: string;
  featureImage: string;
  order: string;
  active: boolean;
}

const emptyDraft = (icons: string[], order: number): CategoryDraft => ({
  label: "",
  description: "",
  icon: icons[0] ?? "",
  defaultImage: "",
  featureImage: "",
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
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState<CategoryDraft>(() =>
    category
      ? {
          label: category.label,
          description: category.description,
          icon: category.icon,
          defaultImage: category.featureImage || category.defaultImage,
          featureImage: category.featureImage || category.defaultImage,
          order: String(category.order),
          active: category.active,
        }
      : emptyDraft(icons, nextOrder)
  );
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const set = <K extends keyof CategoryDraft>(key: K, value: CategoryDraft[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));

  const handleImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image file size must be less than 10MB");
      return;
    }

    setIsUploading(true);
    try {
      const url = await uploadToImgBB(file);
      setDraft((current) => ({
        ...current,
        defaultImage: url,
        featureImage: url,
      }));
      toast.success("Feature image uploaded to ImgBB");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to upload image");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const save = async () => {
    const imgUrl = (draft.featureImage || draft.defaultImage).trim();
    if (!draft.label.trim()) {
      toast.error("Category name is required");
      return;
    }
    if (!draft.description.trim()) {
      toast.error("Short description is required");
      return;
    }
    if (!imgUrl) {
      toast.error("Feature image is required");
      return;
    }

    setIsSaving(true);
    try {
      const body = {
        label: draft.label.trim(),
        description: draft.description.trim(),
        icon: draft.icon,
        defaultImage: imgUrl,
        featureImage: imgUrl,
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

  const activeImage = draft.featureImage || draft.defaultImage;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={category ? `Edit ${category.label}` : "Add Category"}
      description={
        category
          ? `Customizing hero feature image and short description for /categories/${category.slug}.`
          : "The URL slug is generated automatically from the name."
      }
      maxWidth="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={isSaving || isUploading}>
            Cancel
          </Button>
          <Button
            onClick={save}
            isLoading={isSaving}
            disabled={!draft.label.trim() || !draft.description.trim() || !activeImage.trim() || isUploading}
          >
            {category ? "Save changes" : "Add category"}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5 py-1">
        <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
          <Input
            label="Category Name"
            required
            maxLength={40}
            value={draft.label}
            onChange={(e) => set("label", e.target.value)}
            placeholder="e.g. Microwave Oven"
          />
          <Input
            label="Display Order"
            type="number"
            min={0}
            step={1}
            value={draft.order}
            onChange={(e) => set("order", e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-small font-semibold text-ink">
              Short Description (For Archive Hero)
            </label>
            <span className="text-caption text-muted tabular-nums">
              {draft.description.length}/300
            </span>
          </div>
          <Textarea
            required
            maxLength={300}
            rows={3}
            value={draft.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="Short overview of repairs covered in this category. Displayed on the archive hero section."
          />
        </div>

        <div className="flex flex-col gap-2 rounded-2xl border border-border bg-canvas/60 p-4">
          <label className="text-small font-semibold text-ink">
            Archive Hero Feature Image
          </label>
          <p className="text-caption text-muted">
            Displayed prominently in the category archive hero section and cards.
          </p>

          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            className="hidden"
            onChange={handleImageFile}
          />

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-1">
            <div className="flex-1">
              <Input
                value={activeImage}
                onChange={(e) => {
                  set("defaultImage", e.target.value);
                  set("featureImage", e.target.value);
                }}
                placeholder="https://images.unsplash.com/... or upload"
              />
            </div>
            <Button
              type="button"
              variant="secondary"
              size="md"
              leftIcon={
                isUploading ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Upload className="size-4" />
                )
              }
              isLoading={isUploading}
              onClick={() => fileInputRef.current?.click()}
            >
              Upload Photo
            </Button>
          </div>

          {activeImage.trim() ? (
            <div className="mt-3 flex flex-col gap-2 rounded-xl border border-border bg-surface p-3">
              <span className="text-caption font-semibold text-muted flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-brand" /> Live Hero Preview
              </span>
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-sunken">
                <Image
                  src={activeImage}
                  alt={draft.label || "Category preview"}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-flex size-6 items-center justify-center rounded-full bg-brand text-white [&_svg]:size-3.5">
                      <CategoryIcon name={draft.icon} aria-hidden />
                    </span>
                    <span className="font-head text-small font-bold">
                      {draft.label || "Category Name"}
                    </span>
                  </div>
                  <p className="text-caption text-white/90 line-clamp-2">
                    {draft.description || "Category short description will render here."}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-2 flex items-center justify-center rounded-xl border-2 border-dashed border-line p-6 text-center text-caption text-muted">
              <ImageIcon className="size-5 mr-2 text-muted" />
              Upload an image or paste a public HTTPS link to see live hero preview
            </div>
          )}
        </div>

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
                  draft.icon === icon
                    ? "border-brand bg-brand-soft text-brand"
                    : "border-line text-muted hover:border-line-strong hover:text-ink"
                )}
              >
                <CategoryIcon name={icon} aria-hidden />
              </button>
            ))}
          </div>
        </fieldset>

        <Checkbox
          label="Show this category on the site"
          checked={draft.active}
          onChange={(e) => set("active", e.target.checked)}
        />
      </div>
    </Modal>
  );
}
