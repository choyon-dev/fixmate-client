import React from "react";
import { Star, CheckCircle, Wrench } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";

export function CaseStudiesSection() {
  const reviews = [
    {
      id: "1",
      customerName: "Sarah M.",
      device: "MacBook Pro M1 (16-inch)",
      category: "Laptop & PC",
      issue: "Liquid spill damage, keyboard and battery failure",
      quote:
        "Karim diagnosed the shorted capacitor on the logic board within 3 hours. Apple said it needed a complete $900 board replacement, but FixMate resolved it with micro-soldering for a fraction of the cost.",
      rating: 5,
      techName: "Karim Ullah (Master Tech)",
      turnaround: "4 hours turnaround",
    },
    {
      id: "2",
      customerName: "Tanvir Hasan",
      device: "Samsung Inverter Refrigerator",
      category: "Refrigerator",
      issue: "Compressor clicking and cooling failure",
      quote:
        "Rahim arrived at our apartment right on schedule with the correct relay and capacitor. Refrigerator was cold again before noon. Very courteous and clean work.",
      rating: 5,
      techName: "Rahim Ahmed (HVAC Specialist)",
      turnaround: "Same-day home visit",
    },
    {
      id: "3",
      customerName: "Nusrat Jahan",
      device: "iPhone 14 Pro",
      category: "Smartphone",
      issue: "Cracked OLED display & degraded battery",
      quote:
        "Dropped off my phone at 10 AM, picked it up fully tested with TrueTone intact at 11:30 AM. Invoice was emailed immediately and paid via Stripe. Outstanding service.",
      rating: 5,
      techName: "Karim Ullah (Master Tech)",
      turnaround: "90 minutes turnaround",
    },
  ];

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--border)]">
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold text-[var(--primary)] uppercase tracking-wider mb-2">
          Verified Experiences
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
          Real Repairs. Real Turnaround Times.
        </h2>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          See how our certified technicians solve critical device and appliance breakdowns for real
          customers every day.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="p-6 rounded-[12px] bg-[var(--surface)] border border-[var(--border)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[var(--primary-subtle)] text-[var(--primary)]">
                  {rev.category}
                </span>
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-[#E7B75E] fill-[#E7B75E]" />
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {rev.device}
                </h3>
                <span className="text-[11px] text-[var(--text-secondary)]">
                  Fault: {rev.issue}
                </span>
              </div>

              <p className="text-xs text-[var(--text-secondary)] leading-relaxed italic mb-6">
                &ldquo;{rev.quote}&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar name={rev.customerName} size="sm" />
                <div className="flex flex-col text-left">
                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                    {rev.customerName}
                  </span>
                  <span className="text-[10px] text-[var(--primary)] flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Verified Customer
                  </span>
                </div>
              </div>

              <span className="text-[10px] text-[var(--text-secondary)] font-medium">
                {rev.turnaround}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
