"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Pause, Play, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JobTicket } from "@/components/repair/JobTicket";
import { api } from "@/lib/api";
import { repairCategories } from "@/lib/catalog";
import { usePrefersReducedMotion } from "@/lib/useMediaQuery";
import { cn } from "@/lib/utils";

interface PublicStats {
  services: number;
  technicians: number;
  completedJobs: number;
}

const sampleTicket = {
  ticketNumber: "FM-2481",
  device: "Samsung inverter fridge",
  fault: "Stopped cooling, compressor clicks",
  area: "Mirpur, Dhaka",
  technicianName: "Karim Hossain",
  amount: 60,
};

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const isPaused = userPaused ?? prefersReducedMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPaused) {
      video.pause();
    } else {
      void video.play().catch(() => undefined);
    }
  }, [isPaused]);

  return (
    <div className="relative aspect-video overflow-hidden rounded-sheet bg-sunken lg:aspect-[5/4]">
      <video
        ref={videoRef}
        className="size-full object-cover"
        src="/videos/Technician_repairing_appliances.mp4"
        poster="/videos/hero-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        tabIndex={-1}
      />
      <button
        type="button"
        onClick={() => setUserPaused(!isPaused)}
        aria-label={isPaused ? "Play background video" : "Pause background video"}
        className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-sheet/90 text-ink transition-colors hover:bg-sheet"
      >
        {isPaused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
      </button>
    </div>
  );
}

export function HeroSection() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [stats, setStats] = useState<PublicStats | null>(null);

  useEffect(() => {
    let isActive = true;
    api
      .get<{ stats?: PublicStats }>("/stats/public")
      .then((res) => {
        if (isActive && res.stats) setStats(res.stats);
      })
      .catch(() => undefined);
    return () => {
      isActive = false;
    };
  }, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.set("search", searchTerm.trim());
    if (category) params.set("category", category);
    const query = params.toString();
    router.push(query ? `/services?${query}` : "/services");
  };

  return (
    <section aria-labelledby="hero-title" className="pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-20">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <h1 id="hero-title" className="max-w-[16ch] font-display text-display font-semibold text-ink">
            Broken device? Get it fixed by a verified technician.
          </h1>
          <p className="max-w-[52ch] text-body text-ink-muted sm:text-[1.125rem]">
            Book a technician for your phone, laptop, AC, fridge, TV or washing machine. See the price before anyone
            visits, and pay only after the repair is done.
          </p>

          <form
            role="search"
            onSubmit={handleSubmit}
            className="flex flex-col gap-2 rounded-card border border-line-strong bg-sheet p-2 sm:flex-row sm:items-center sm:gap-0"
          >
            <label htmlFor="hero-search" className="sr-only">
              What needs fixing?
            </label>
            <div className="relative flex flex-1 items-center">
              <Search aria-hidden className="pointer-events-none absolute left-3 size-[18px] text-ink-muted" />
              <input
                id="hero-search"
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="What needs fixing?"
                className="h-12 w-full rounded-control bg-transparent pl-10 pr-3 text-body text-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-action"
              />
            </div>
            <span aria-hidden className="hidden h-7 w-px bg-line sm:block" />
            <label htmlFor="hero-category" className="sr-only">
              Category
            </label>
            <select
              id="hero-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className={cn(
                "h-12 cursor-pointer rounded-control bg-transparent px-3 text-body focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-action sm:w-44",
                category ? "text-ink" : "text-ink-muted"
              )}
            >
              <option value="">All categories</option>
              {repairCategories.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <Button type="submit" size="lg" className="sm:ml-1">
              Search
            </Button>
          </form>

          <p className={cn("min-h-6 text-small text-ink-muted transition-opacity duration-300", stats ? "opacity-100" : "opacity-0")}>
            {stats && (
              <>
                <span className="font-semibold text-ink tabular-nums">{plural(stats.services, "service")}</span> from{" "}
                <span className="font-semibold text-ink tabular-nums">{plural(stats.technicians, "verified technician")}</span>{" "}
                in Dhaka
              </>
            )}
          </p>
        </div>

        <div className="relative lg:col-span-6">
          <HeroVideo />
          <JobTicket
            ticket={sampleTicket}
            startIndex={1}
            advanceTo={2}
            caption="Sample ticket"
            className="relative z-10 mx-4 -mt-16 sm:absolute sm:-bottom-10 sm:right-6 sm:mx-0 sm:mt-0 sm:w-[320px] lg:-bottom-10 lg:-left-6 lg:right-auto"
          />
        </div>
      </Container>
    </section>
  );
}
