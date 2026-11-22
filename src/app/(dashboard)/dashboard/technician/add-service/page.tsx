"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowLeft,
  Camera,
  DollarSign,
  MapPin,
  PlusCircle,
  Upload,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { api, uploadToImgBB, type Service, type ApiResponse } from "@/lib/api";
import { useFilterOptions } from "@/lib/useFilterOptions";

export default function AddServicePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const { options } = useFilterOptions();
  const categoryOptions = options?.categories.map(({ value, label }) => ({ value, label })) ?? [];
  const serviceModeOptions = options?.serviceModes.map(({ value, label }) => ({ value, label })) ?? [];
  const [chosenCategory, setCategory] = useState("");
  const [chosenServiceMode, setServiceMode] = useState("");
  const category = chosenCategory || categoryOptions[0]?.value || "";
  const serviceMode = chosenServiceMode || serviceModeOptions[0]?.value || "";
  const [serviceArea, setServiceArea] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [estimatedDuration, setEstimatedDuration] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categoryDefaultImage = options?.categories.find((option) => option.value === category)?.defaultImage ?? "";
  const previewImage = image.trim() || categoryDefaultImage;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload a valid image file");
      return;
    }

    setIsUploadingImage(true);
    try {
      const url = await uploadToImgBB(file);
      setImage(url);
      toast.success("Image uploaded to ImgBB successfully");
    } catch {
      toast.error("The photo could not be uploaded. Paste an image link instead.");
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Please provide a service title");
      return;
    }
    if (!description.trim() || description.trim().length < 20) {
      toast.error("Please provide a detailed service description (at least 20 characters)");
      return;
    }
    if (!basePrice || Number(basePrice) <= 0) {
      toast.error("Please provide a valid positive base price");
      return;
    }
    if (!estimatedDuration.trim()) {
      toast.error("Please specify estimated duration");
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post<ApiResponse<{ service: Service }>>("/services", {
        title: title.trim(),
        category,
        serviceMode,
        serviceArea: serviceArea.trim() || undefined,
        basePrice: Number(basePrice),
        estimatedDuration: estimatedDuration.trim(),
        description: description.trim(),
        image: image.trim() || undefined,
      });

      toast.success("New service listing submitted for approval!");
      router.push("/dashboard/technician/services");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to create service listing";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto w-full pb-10">
      <div className="flex items-center gap-3">
        <Link href="/dashboard/technician/services">
          <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="size-4" />}>
            Back to My Services
          </Button>
        </Link>
      </div>

      <div>
        <h1 className="font-head text-h2 sm:text-h1 font-bold text-ink tracking-tight">
          List a New Repair Service
        </h1>
        <p className="text-body text-muted mt-1">
          Publish your specialized repair service to the FixMate catalog. Services are submitted for administrator verification.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="rounded-card border-2 border-line bg-surface p-6 flex flex-col gap-5">
          <div>
            <Input
              label="Service Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Split Inverter AC Jet Wash & Gas Charging"
              required
              leadingIcon={<Wrench className="size-4" />}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Select
                label="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                options={categoryOptions}
              />
            </div>

            <div>
              <Select
                label="Service Mode"
                value={serviceMode}
                onChange={(e) => setServiceMode(e.target.value)}
                options={serviceModeOptions}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Input
                label="Base Quote Price (USD)"
                type="number"
                min="1"
                step="1"
                value={basePrice}
                onChange={(e) => setBasePrice(e.target.value)}
                placeholder="e.g. 50"
                required
                leadingIcon={<DollarSign className="size-4" />}
                helperText="Starting labor & diagnostic charge."
              />
            </div>

            <div>
              <Input
                label="Estimated Duration"
                value={estimatedDuration}
                onChange={(e) => setEstimatedDuration(e.target.value)}
                placeholder="e.g. 1 - 2 hours"
                required
                helperText="Expected turnaround time."
              />
            </div>
          </div>

          <div>
            <Input
              label="Service Area / Coverage"
              value={serviceArea}
              onChange={(e) => setServiceArea(e.target.value)}
              placeholder="e.g. Mirpur, Dhanmondi & Mohammadpur"
              leadingIcon={<MapPin className="size-4" />}
              helperText="Leave empty to use the area from your profile."
            />
          </div>

          <div>
            <label className="block text-small font-medium text-ink mb-1.5">
              Service Description
            </label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain the scope of diagnosis, replacement procedures, parts quality, and warranty coverage..."
              rows={4}
              required
            />
          </div>

          <div className="flex flex-col gap-3 pt-2 border-t border-line">
            <Input
              label="Service Photo URL (Optional Direct Link)"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              leadingIcon={<Camera className="size-4" />}
              helperText="Leave empty to use the standard photo for this category."
            />

            <div className="flex items-center gap-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <Button
                type="button"
                variant="secondary"
                size="sm"
                leftIcon={<Upload className="size-3.5" />}
                onClick={() => fileInputRef.current?.click()}
                isLoading={isUploadingImage}
              >
                Upload Photo via ImgBB
              </Button>
              {previewImage && (
                <div className="relative size-14 rounded-control overflow-hidden border border-line bg-sunken shrink-0">
                  <Image
                    src={previewImage}
                    alt="Service preview"
                    unoptimized
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-line">
            <Button
              type="submit"
              variant="primary"
              size="md"
              leftIcon={<PlusCircle className="size-4" />}
              isLoading={isSubmitting}
              disabled={!category || !serviceMode}
            >
              Submit Service for Approval
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
