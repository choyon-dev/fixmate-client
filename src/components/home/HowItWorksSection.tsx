import React from "react";
import { Section, SectionHeader } from "@/components/ui/Container";
import { StepCard, type StepAccent } from "@/components/patterns/StepCard";
import type { JobStatus } from "@/components/ui/Badge";

const steps: { title: string; description: string; status: JobStatus; accent: StepAccent }[] = [
  {
    title: "Find a service",
    description: "Search for your device or problem and pick a technician near you.",
    status: "requested",
    accent: "yellow",
  },
  {
    title: "Send a request",
    description: "Choose a date, add your address and tell them what is wrong.",
    status: "accepted",
    accent: "red",
  },
  {
    title: "Technician fixes it",
    description: "At your home or their shop, with updates as the work goes on.",
    status: "in-progress",
    accent: "green",
  },
  {
    title: "Pay after completion",
    description: "Pay by card once it is fixed. Your invoice stays in your account.",
    status: "paid",
    accent: "solid",
  },
];

export function HowItWorksSection() {
  return (
    <Section id="how-it-works" tone="sunken" aria-labelledby="how-it-works-title" className="scroll-mt-16">
      <SectionHeader
        id="how-it-works-title"
        title="How FixMate works"
        description="Four simple steps. Your booking always shows which one it is on."
      />
      <ol className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-4">
        {steps.map((step, index) => (
          <StepCard key={step.title} number={index + 1} {...step} />
        ))}
      </ol>
    </Section>
  );
}
