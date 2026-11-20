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
  videoUrl = "https://assets.mixkit.co/videos/preview/mixkit-circuit-board-microchip-processing-42699-large.mp4",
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
    <section className="relative w-full min-h-[580px] lg:min-h-[660px] flex items-center justify-center overflow-hidden py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-center">
      <div className="absolute inset-0 z-0 overflow-hidden select-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={posterUrl}
          className="w-full h-full object-cover scale-105 filter brightness-75"
        >
          {videoUrl && <source src={videoUrl} type="video/mp4" />}
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1310]/85 via-[#111B18]/90 to-[var(--background)]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#9BE5B5] text-xs font-semibold tracking-wide">
          <ShieldCheck className="w-4 h-4 text-[#9BE5B5]" />
          <span>Verified Technicians • Upfront Pricing • 90-Day Warranty</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight sm:leading-none max-w-3xl">
          Precision Repairs for Devices & Appliances. Handled by Certified Experts.
        </h1>

        <p className="text-sm sm:text-base lg:text-lg text-[#D1DCD5] max-w-2xl leading-relaxed">
          From cracked smartphone displays and micro-soldered laptop motherboards to malfunctioning
          refrigerators and washing machines. Connect with vetted technicians with transparent pricing
          and real-time repair tracking.
        </p>

        <form
          onSubmit={handleSearchSubmit}
          className="w-full max-w-3xl mt-2 p-2 sm:p-2.5 rounded-[12px] bg-[var(--surface)]/95 backdrop-blur-md border border-[var(--border)] shadow-2xl flex flex-col md:flex-row items-center gap-2"
        >
          <div className="relative flex-1 w-full flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-[var(--text-secondary)] pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="What needs repair? (e.g., iPhone Screen, Inverter AC, MacBook)..."
              className="w-full h-11 pl-10 pr-3 rounded-[8px] bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:outline-none"
            />
          </div>

          <div className="w-full md:w-48">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-11 px-3 rounded-[8px] border border-[var(--border)] bg-[var(--secondary-surface)] text-xs text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--primary)] cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="w-full md:w-44">
            <select
              value={serviceMode}
              onChange={(e) => setServiceMode(e.target.value)}
              className="w-full h-11 px-3 rounded-[8px] border border-[var(--border)] bg-[var(--secondary-surface)] text-xs text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--primary)] cursor-pointer"
            >
              {serviceModes.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <Button type="submit" variant="primary" size="md" className="w-full md:w-auto h-11 px-6 gap-2">
            <span>Find Techs</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </form>

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#A5B7AC] pt-1">
          <span className="font-medium text-white/90">Popular:</span>
          <button
            type="button"
            onClick={() => handleQuickTagClick("Screen Replacement", "Smartphone")}
            className="px-2.5 py-1 rounded-[6px] bg-white/5 hover:bg-white/10 hover:text-white transition-colors"
          >
            iPhone Screen
          </button>
          <button
            type="button"
            onClick={() => handleQuickTagClick("Battery", "Smartphone")}
            className="px-2.5 py-1 rounded-[6px] bg-white/5 hover:bg-white/10 hover:text-white transition-colors"
          >
            Battery Replacement
          </button>
          <button
            type="button"
            onClick={() => handleQuickTagClick("Thermal", "Laptop & PC")}
            className="px-2.5 py-1 rounded-[6px] bg-white/5 hover:bg-white/10 hover:text-white transition-colors"
          >
            Laptop Thermal Cleaning
          </button>
          <button
            type="button"
            onClick={() => handleQuickTagClick("Compressor", "Refrigerator")}
            className="px-2.5 py-1 rounded-[6px] bg-white/5 hover:bg-white/10 hover:text-white transition-colors"
          >
            Refrigerator Compressor
          </button>
          <button
            type="button"
            onClick={() => handleQuickTagClick("Deep Chemical", "AC")}
            className="px-2.5 py-1 rounded-[6px] bg-white/5 hover:bg-white/10 hover:text-white transition-colors"
          >
            AC Deep Clean
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 pt-6 w-full max-w-3xl border-t border-white/10 text-left">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[8px] bg-white/10 flex items-center justify-center text-[#9BE5B5] shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white tabular-nums">1,200+ Repairs</span>
              <span className="text-[11px] text-[#A5B7AC]">Completed to date</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[8px] bg-white/10 flex items-center justify-center text-[#9BE5B5] shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white tabular-nums">4.9/5 Rating</span>
              <span className="text-[11px] text-[#A5B7AC]">Verified feedback</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[8px] bg-white/10 flex items-center justify-center text-[#9BE5B5] shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white">90-Day Warranty</span>
              <span className="text-[11px] text-[#A5B7AC]">Parts and labor</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[8px] bg-white/10 flex items-center justify-center text-[#9BE5B5] shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white">Stripe Escrow</span>
              <span className="text-[11px] text-[#A5B7AC]">Encrypted & secure</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
