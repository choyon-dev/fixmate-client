"use client";

import React, { useEffect, useState } from "react";
import { BadgeCheck, Wallet, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HeroIntro } from "@/components/patterns/HeroIntro";
import { SearchPill } from "@/components/patterns/SearchPill";
import { StatChip } from "@/components/patterns/StatChip";
import { VideoFrame } from "@/components/patterns/VideoFrame";
import { api } from "@/lib/api";

interface PublicStats {
  services: number;
  technicians: number;
  completedJobs: number;
}

function plural(count: number, word: string) {
  return `${word}${count === 1 ? "" : "s"}`;
}

export function HeroSection() {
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

  return (
    <section aria-labelledby="hero-title" className="pb-6 pt-10 sm:pt-14 lg:pb-10 lg:pt-16">
      <Container className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
        <div className="flex flex-col">
          <HeroIntro
            titleId="hero-title"
            title="Broken phone, warm fridge, noisy AC? We send someone who fixes it."
            lede="Book a verified technician at home or at their shop. You see the price first, and you pay only after the repair is done."
          />
          <SearchPill className="mt-7" />
          <div className="mt-5 flex min-h-9 flex-wrap gap-2.5">
            {stats && (
              <>
                <StatChip icon={<BadgeCheck aria-hidden />}>
                  <strong>{stats.technicians}</strong> verified {plural(stats.technicians, "technician")}
                </StatChip>
                <StatChip icon={<Wrench aria-hidden />}>
                  <strong>{stats.services}</strong> {plural(stats.services, "service")}
                </StatChip>
              </>
            )}
            <StatChip icon={<Wallet aria-hidden />}>Pay after repair</StatChip>
          </div>
        </div>
        <VideoFrame src="/videos/Technician_repairing_appliances.mp4" poster="/videos/hero-poster.jpg" />
      </Container>
    </section>
  );
}
