"use client";

import React, { useEffect, useState } from "react";
import { BadgeCheck, Wallet, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HeroIntro, HeroPanel } from "@/components/patterns/HeroPanel";
import { MediaMosaic } from "@/components/patterns/MediaMosaic";
import { SearchPill } from "@/components/patterns/SearchPill";
import { StatChip } from "@/components/patterns/StatChip";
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
    <section aria-labelledby="hero-title" className="pt-5">
      <Container>
        <HeroPanel>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12">
            <div className="flex flex-col">
              <HeroIntro
                titleId="hero-title"
                kicker="ঢাকার যাচাই করা টেকনিশিয়ান"
                kickerLang="bn"
                title="Broken phone, warm fridge, noisy AC? We send someone who fixes it."
                lede="Book a verified technician at home or at their shop. You see the price first, and you pay only after the repair is done."
              />
              <SearchPill tone="onDeep" className="mt-7" />
              <div className="mt-5 flex min-h-9 flex-wrap gap-2.5">
                {stats && (
                  <>
                    <StatChip tone="onDeep" icon={<BadgeCheck aria-hidden />}>
                      <strong>{stats.technicians}</strong> verified {plural(stats.technicians, "technician")}
                    </StatChip>
                    <StatChip tone="onDeep" icon={<Wrench aria-hidden />}>
                      <strong>{stats.services}</strong> {plural(stats.services, "service")}
                    </StatChip>
                  </>
                )}
                <StatChip tone="onDeep" icon={<Wallet aria-hidden />}>
                  Pay after repair
                </StatChip>
              </div>
            </div>
            <MediaMosaic
              videoSrc="/videos/Technician_repairing_appliances.mp4"
              posterSrc="/videos/hero-poster.jpg"
              images={[
                {
                  src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80",
                  alt: "An electrician testing a wall socket",
                },
                {
                  src: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80",
                  alt: "A smartphone on a workbench",
                },
              ]}
            />
          </div>
        </HeroPanel>
      </Container>
    </section>
  );
}
