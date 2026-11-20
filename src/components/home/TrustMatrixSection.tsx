import React from "react";
import { ShieldCheck, Award, DollarSign, FileText } from "lucide-react";

export function TrustMatrixSection() {
  const pillars = [
    {
      title: "100% Background-Checked Technicians",
      description:
        "Every technician is individually vetted by FixMate administrators with verified government identity, proof of address, and technical certifications.",
      icon: ShieldCheck,
    },
    {
      title: "90-Day Parts & Labor Warranty",
      description:
        "If the repaired fault or replaced component recurs within 90 days, your assigned technician will re-diagnose and correct it without labor charges.",
      icon: Award,
    },
    {
      title: "Upfront Fixed Base Pricing",
      description:
        "Know exactly what you are paying before work starts. Technicians cannot bill beyond the agreed quote without customer confirmation.",
      icon: DollarSign,
    },
    {
      title: "Stripe Escrow & Instant PDF Invoices",
      description:
        "Payments are encrypted and processed through Stripe. Official itemized PDF invoices with breakdown of parts and labor are generated automatically.",
      icon: FileText,
    },
  ];

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--border)]">
      <div className="p-8 sm:p-12 rounded-[16px] bg-[var(--surface)] border border-[var(--border)]">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-semibold text-[var(--primary)] uppercase tracking-wider mb-2 block">
            FixMate Guarantee
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            Built on Rigorous Trust and Accountability
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Inviting someone to repair your high-value smartphone or home appliance requires
            confidence. We enforce high verification and financial standards across the marketplace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-[8px] bg-[var(--primary-subtle)] text-[var(--primary)] flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
