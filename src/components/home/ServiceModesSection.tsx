import React from "react";
import { Home, Store, Laptop2, CheckCircle2 } from "lucide-react";

export function ServiceModesSection() {
  const modes = [
    {
      id: "home-visit",
      title: "Home Visit (Onsite)",
      badge: "Most Popular",
      icon: Home,
      description:
        "A certified technician travels directly to your home or office equipped with diagnostic tools, multimeters, and original replacement parts.",
      benefits: [
        "Zero travel or hauling heavy appliances required",
        "Watch the diagnostic and repair happen in real time",
        "Ideal for Refrigerators, Washing Machines, ACs, and TVs",
        "Flexible 2-hour arrival arrival windows",
      ],
      turnaround: "Typically completed within 1 to 3 hours",
    },
    {
      id: "shop-drop-off",
      title: "Shop Drop-off",
      badge: "Advanced Bench Work",
      icon: Store,
      description:
        "Bring or courier your device directly to our certified sterile workbench for deep micro-soldering, board rework, or clean-room diagnostics.",
      benefits: [
        "Micro-soldering, hot-air rework, and oscilloscope testing",
        "Clean-room environment for dust-free screen lamination",
        "Ideal for Laptops, Smartphones, and Gaming Consoles",
        "Secure storage locker with tracking code",
      ],
      turnaround: "Same-day or next-business-day turnaround",
    },
    {
      id: "remote-diagnostics",
      title: "Remote Diagnostics",
      badge: "Instant Assistance",
      icon: Laptop2,
      description:
        "Connect with a senior diagnostics specialist via secure video stream or screen-share to triage software crashes, malware, or IoT setup.",
      benefits: [
        "Instant zero-wait technical consultation",
        "Eliminates unnecessary technician travel fees",
        "Ideal for OS corruptions, thermal throttles, and routers",
        "Seamlessly escalates to onsite visit if hardware failure is detected",
      ],
      turnaround: "Immediate 30-minute session slots",
    },
  ];

  return (
    <section id="service-modes" className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--border)]">
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold text-[var(--primary)] uppercase tracking-wider mb-2">
          Flexible Delivery Models
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
          Choose How Your Repair Gets Done
        </h2>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          FixMate offers 3 transparent fulfillment modes. Whether you need a specialist at your
          front door or deep bench diagnostics in a controlled lab, you are always in control.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {modes.map((mode) => {
          const Icon = mode.icon;
          return (
            <div
              key={mode.id}
              className="p-6 rounded-[12px] bg-[var(--surface)] border border-[var(--border)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-[8px] bg-[var(--primary-subtle)] text-[var(--primary)] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[var(--secondary-surface)] text-[var(--text-primary)] border border-[var(--border)]">
                    {mode.badge}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                  {mode.title}
                </h3>

                <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-6">
                  {mode.description}
                </p>

                <div className="flex flex-col gap-2.5 mb-6">
                  {mode.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-start gap-2 text-xs text-[var(--text-primary)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border)] text-xs text-[var(--text-secondary)] font-medium">
                <span>Turnaround: </span>
                <span className="text-[var(--text-primary)] font-semibold">{mode.turnaround}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
