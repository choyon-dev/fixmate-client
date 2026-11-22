"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Camera, DollarSign, MapPin, Save, Upload, Wrench } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { api, uploadToImgBB, type Service, type ApiResponse } from "@/lib/api";

const CATEGORY_OPTIONS = [
  { value: "Smartphone", label: "Smartphone" },
  { value: "Laptop & PC", label: "Laptop & PC" },
  { value: "AC", label: "Air Conditioner (AC)" },
  { value: "Refrigerator", label: "Refrigerator" },
  { value: "TV", label: "Television (TV)" },
  { value: "Washing Machine", label: "Washing Machine" },
  { value: "Electrical", label: "Electrical" },
];

const SERVICE_MODE_OPTIONS = [
  { value: "Home Visit", label: "Home Visit (Technician visits client)" },
  { value: "Shop Drop-off", label: "Shop Drop-off (Client drops off device)" },
];

interface EditServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service | null;
  onSuccess: (updatedService: Service) => void;
}

export function EditServiceModal({
  isOpen,
  onClose,
  service,
  onSuccess,
}: EditServiceModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("AC");
  const [serviceMode, setServiceMode] = useState("Home Visit");
  const [serviceArea, setServiceArea] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [estimatedDuration, setEstimatedDuration] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [syncedService, setSyncedService] = useState<typeof service>(null);
  if (service && service !== syncedService) {
    setSyncedService(service);
    setTitle(service.title || "");
    setCategory(service.category || "AC");
    setServiceMode(service.serviceMode || "Home Visit");
    setServiceArea(service.serviceArea || "");
    setBasePrice(String(service.basePrice || ""));
    setEstimatedDuration(service.estimatedDuration || "");
    setDescription(service.description || "");
    setImage(service.image || "");
  }

  if (!service) return null;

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
      const preview = URL.createObjectURL(file);
      setImage(preview);
      toast.success("Image loaded for preview");
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !basePrice || !estimatedDuration.trim()) {
      toast.error("Please fill in all required service details");
      return;
    }

    const priceNum = Number(basePrice);
    if (isNaN(priceNum) || priceNum <= 0) {
      toast.error("Base price must be a positive number");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await api.patch<ApiResponse<{ service: Service }>>(
        `/services/${service._id}`,
        {
          title: title.trim(),
          category,
          serviceMode,
          serviceArea: serviceArea.trim(),
          basePrice: priceNum,
          estimatedDuration: estimatedDuration.trim(),
          description: description.trim(),
          image: image.trim(),
        }
      );

      toast.success("Service updated successfully");
      if (res.service) {
        onSuccess(res.service);
      } else {
        onSuccess({
          ...service,
          title: title.trim(),
          category,
          serviceMode,
          serviceArea: serviceArea.trim(),
          basePrice: priceNum,
          estimatedDuration: estimatedDuration.trim(),
          description: description.trim(),
          image: image.trim(),
        });
      }
      onClose();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to update service";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Repair Service"
      description="Update pricing, duration, service area, or description."
      maxWidth="lg"
      footer={
        <div className="flex w-full flex-col-reverse gap-2 sm:w-auto sm:flex-row">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={handleSave}
            isLoading={isSubmitting}
            leftIcon={<Save className="size-4" />}
          >
            Save Changes
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSave} className="flex flex-col gap-4 py-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Input
              label="Service Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Split AC Jet Wash & Gas Charging"
              required
              leadingIcon={<Wrench className="size-4" />}
            />
          </div>

          <div>
            <Select
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={CATEGORY_OPTIONS}
            />
          </div>

          <div>
            <Select
              label="Service Mode"
              value={serviceMode}
              onChange={(e) => setServiceMode(e.target.value)}
              options={SERVICE_MODE_OPTIONS}
            />
          </div>

          <div>
            <Input
              label="Base Price (USD)"
              type="number"
              min="1"
              value={basePrice}
              onChange={(e) => setBasePrice(e.target.value)}
              placeholder="e.g. 50"
              required
              leadingIcon={<DollarSign className="size-4" />}
            />
          </div>

          <div>
            <Input
              label="Estimated Duration"
              value={estimatedDuration}
              onChange={(e) => setEstimatedDuration(e.target.value)}
              placeholder="e.g. 1 - 2 hours"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <Input
              label="Service Area"
              value={serviceArea}
              onChange={(e) => setServiceArea(e.target.value)}
              placeholder="e.g. Mirpur & Dhanmondi, Dhaka"
              leadingIcon={<MapPin className="size-4" />}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-small font-medium text-ink mb-1.5">
              Service Description
            </label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe scope of work, warranty coverage, diagnostic procedure..."
              rows={3}
              required
            />
          </div>

          <div className="sm:col-span-2 flex flex-col gap-2">
            <Input
              label="Service Image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              leadingIcon={<Camera className="size-4" />}
            />
            <div className="flex items-center gap-3">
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
                Upload New Image
              </Button>
              {image && (
                <div className="relative size-10 rounded-control overflow-hidden border border-line">
                  <Image
                    src={image}
                    alt="Preview"
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </form>
    </Modal>
  );
}
