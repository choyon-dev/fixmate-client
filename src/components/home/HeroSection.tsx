"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ShieldCheck, Clock, Award, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface HeroSectionProps {
  videoUrl?: string;
  posterUrl?: string;
}

export function HeroSection({
  videoUrl = "/videos/Technician_repairing_appliances.mp4",
  posterUrl = "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1920&q=80",
}: HeroSectionProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [serviceMode, setServiceMode] = useState("");

  const categories = [
    { value: "", label: "All Categories" },
    { value: "Smartphone", label: "Smartphone & Tablet" },
    { value: "Laptop & PC", label: "Laptop & Computer" },
    { value: "AC", label: "Air Conditioning" },
    { value: "Refrigerator", label: "Refrigerator & Freezer" },
    { value: "TV", label: "Television & Audio" },
    { value: "Washing Machine", label: "Washing Machine" },
    { value: "Electrical", label: "Electrical & Power" },
  ];

  const serviceModes = [
    { value: "", label: "Any Service Mode" },
    { value: "Home Visit", label: "Home Visit (Onsite)" },
    { value: "Shop Drop-off", label: "Shop Drop-off" },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.set("search", searchTerm.trim());
    if (category) params.set("category", category);
    if (serviceMode) params.set("serviceMode", serviceMode);
    router.push(`/services?${params.toString()}`);
  };

  const handleQuickTagClick = (tag: string, cat?: string) => {
    const params = new URLSearchParams();
    params.set("search", tag);
    if (cat) params.set("category", cat);
    router.push(`/services?${params.toString()}`);
  };

  return (
    <section className="relative w-full min-h-[500px] lg:h-[60vh] max-h-[660px] flex items-center overflow-hidden py-10 lg:py-0 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink leading-[1.15]">
            Precision Repairs for Devices & Home Appliances. Handled by Certified Experts.
          </h1>

          <form
            onSubmit={handleSearchSubmit}
            className="w-full p-2 sm:p-2.5 rounded-card bg-sheet border border-line shadow-xl flex flex-col md:flex-row items-center gap-2"
          >
            <div className="relative flex-1 w-full flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-ink-muted pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="What needs repair? (e.g., iPhone, AC, MacBook)..."
                className="w-full h-11 pl-10 pr-3 rounded-control bg-transparent text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none"
              />
            </div>

            <div className="w-full md:w-44">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-11 px-3 rounded-control border border-line bg-sunken text-xs text-ink focus:outline-none focus:ring-1 focus:ring-action cursor-pointer"
              >
                {categories.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-full md:w-40">
              <select
                value={serviceMode}
                onChange={(e) => setServiceMode(e.target.value)}
                className="w-full h-11 px-3 rounded-control border border-line bg-sunken text-xs text-ink focus:outline-none focus:ring-1 focus:ring-action cursor-pointer"
              >
                {serviceModes.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <Button type="submit" variant="primary" size="md" className="w-full md:w-auto h-11 px-5 gap-2 shrink-0">
              <span>Find Techs</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <span className="font-medium text-ink">Popular:</span>
            <button
              type="button"
              onClick={() => handleQuickTagClick("Screen Replacement", "Smartphone")}
              className="px-2.5 py-1 rounded-control border border-line bg-sheet hover:border-action hover:text-action transition-colors"
            >
              iPhone Screen
            </button>
            <button
              type="button"
              onClick={() => handleQuickTagClick("Battery", "Smartphone")}
              className="px-2.5 py-1 rounded-control border border-line bg-sheet hover:border-action hover:text-action transition-colors"
            >
              Battery Replacement
            </button>
            <button
              type="button"
              onClick={() => handleQuickTagClick("Thermal", "Laptop & PC")}
              className="px-2.5 py-1 rounded-control border border-line bg-sheet hover:border-action hover:text-action transition-colors"
            >
              Laptop Thermal
            </button>
            <button
              type="button"
              onClick={() => handleQuickTagClick("Deep Chemical", "AC")}
              className="px-2.5 py-1 rounded-control border border-line bg-sheet hover:border-action hover:text-action transition-colors"
            >
              AC Deep Clean
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-line">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-control bg-action-soft flex items-center justify-center text-action shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-ink tabular-nums">1,200+ Repairs</span>
                <span className="text-caption text-ink-muted">Completed</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-control bg-action-soft flex items-center justify-center text-action shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-ink tabular-nums">4.9/5 Rating</span>
                <span className="text-caption text-ink-muted">Verified reviews</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-control bg-action-soft flex items-center justify-center text-action shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-ink">90-Day Warranty</span>
                <span className="text-caption text-ink-muted">Parts & labor</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-control bg-action-soft flex items-center justify-center text-action shrink-0">
                <Lock className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-ink">Stripe Escrow</span>
                <span className="text-caption text-ink-muted">100% Secure</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 w-full flex items-center justify-center">
          <div className="w-full aspect-video lg:aspect-[4/3] max-h-[420px] rounded-sheet overflow-hidden border border-line shadow-2xl bg-black relative">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={posterUrl}
              className="w-full h-full object-cover"
            >
              {videoUrl && <source src={videoUrl} type="video/mp4" />}
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
