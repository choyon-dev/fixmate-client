"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Container";
import { api, type Service } from "@/lib/api";
import { categoryHref, repairCategories } from "@/lib/catalog";
import { formatPrice } from "@/lib/utils";

const reasons = [
  {
    title: "Technicians are reviewed first",
    description: "Our team checks every service before it goes live, so you only see approved listings.",
  },
  {
    title: "The price comes before the visit",
    description: "Each service shows a starting price. The technician confirms the final amount when the job is done.",
  },
  {
    title: "You pay after the repair",
    description: "Payment opens only once the job is marked complete, and you pay by card through Stripe.",
  },
];

function lowestPrices(services: Service[]) {
  const prices: Record<string, number> = {};
  for (const service of services) {
    const current = prices[service.category];
    if (current === undefined || service.basePrice < current) {
      prices[service.category] = service.basePrice;
    }
  }
  return prices;
}

export function CategoryGrid() {
  const [prices, setPrices] = useState<Record<string, number>>({});

  useEffect(() => {
    let isActive = true;
    api
      .get<{ services?: Service[] }>("/services?limit=60")
      .then((res) => {
        if (isActive) setPrices(lowestPrices(res.services ?? []));
      })
      .catch(() => undefined);
    return () => {
      isActive = false;
    };
  }, []);

  return (
    <Section aria-labelledby="categories-title" containerClassName="grid gap-14 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <SectionHeader
          id="categories-title"
          title="Repair categories"
          description="Pick what is broken to see the technicians who fix it."
        />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {repairCategories.map(({ value, label, icon: Icon }) => (
            <li key={value}>
              <Link
                href={categoryHref(value)}
                className="group flex h-full min-h-28 flex-col justify-between gap-4 rounded-card border border-line bg-sheet p-4 transition-colors duration-150 hover:border-action"
              >
                <Icon aria-hidden className="size-6 text-action" strokeWidth={1.75} />
                <span className="flex flex-col gap-0.5">
                  <span className="text-body font-semibold text-ink">{label}</span>
                  <span className="min-h-5 text-small text-ink-muted tabular-nums">
                    {prices[value] !== undefined ? `From ${formatPrice(prices[value])}` : ""}
                  </span>
                </span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/services"
              className="group flex h-full min-h-28 flex-col justify-between gap-4 rounded-card border border-dashed border-line-strong p-4 transition-colors duration-150 hover:border-action hover:bg-sheet"
            >
              <ArrowRight aria-hidden className="size-6 text-action transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={1.75} />
              <span className="flex flex-col gap-0.5">
                <span className="text-body font-semibold text-ink">All services</span>
                <span className="text-small text-ink-muted">Browse everything</span>
              </span>
            </Link>
          </li>
        </ul>
      </div>

      <div className="lg:col-span-5 lg:pt-1">
        <h2 className="font-display text-h2 font-semibold text-ink">Why people book on FixMate</h2>
        <ul className="mt-8 flex flex-col gap-7">
          {reasons.map((reason) => (
            <li key={reason.title} className="flex gap-4">
              <Check aria-hidden className="mt-1 size-5 shrink-0 text-action" strokeWidth={2.5} />
              <div className="flex flex-col gap-1">
                <h3 className="text-body font-semibold text-ink">{reason.title}</h3>
                <p className="max-w-[44ch] text-body text-ink-muted">{reason.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
