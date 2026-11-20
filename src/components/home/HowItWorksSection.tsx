import React from "react";
import { ClipboardEdit, UserCheck, Activity, CreditCard } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Select & Describe Issue",
      description:
        "Choose your device or appliance category, describe the symptoms, upload photos, and select your preferred timeslot.",
      icon: ClipboardEdit,
    },
    {
      number: "02",
      title: "Technician Accepts & Quotes",
      description:
        "A verified local specialist reviews your request, accepts the job, and locks in a transparent base diagnostic fee.",
      icon: UserCheck,
    },
    {
      number: "03",
      title: "Track Real-Time Milestones",
      description:
        "Monitor every repair phase live: Requested -> Accepted -> In Progress -> Completed with technician status notes.",
      icon: Activity,
    },
    {
      number: "04",
      title: "Inspect, Pay & Download PDF",
      description:
        "Inspect the repaired hardware, approve the final price, pay securely through Stripe, and receive an instant PDF invoice.",
      icon: CreditCard,
    },
  ];

  return (
    <section id="how-it-works" className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--border)]">
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold text-[var(--primary)] uppercase tracking-wider mb-2">
          Transparent Lifecycle
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
          How FixMate Works from Start to Finish
        </h2>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          No uncertainty, no opaque invoices, and no surprise charges. Every single repair follows
          a standardized 4-stage workflow guaranteed by the platform.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.number}
              className="relative p-6 rounded-[12px] bg-[var(--surface)] border border-[var(--border)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-[8px] bg-[var(--primary-subtle)] text-[var(--primary)] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-bold text-[var(--text-secondary)]/30 tabular-nums">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">
                  {step.title}
                </h3>

                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
