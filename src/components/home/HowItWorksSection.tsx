import React from "react";
import { Section, SectionHeader } from "@/components/ui/Container";
import { StepList } from "@/components/repair/StatusTrack";

const steps = [
  {
    label: "Find a service",
    description: "Search by device or problem, compare starting prices and pick a technician near you.",
  },
  {
    label: "Send a request",
    description: "Choose a date, add your address and describe what is wrong in a few words.",
  },
  {
    label: "Technician fixes it",
    description: "They accept the job, visit you or take the device in, and update the status as they work.",
  },
  {
    label: "Pay after completion",
    description: "Pay by card once the job is marked complete. Your receipt stays in your account.",
  },
];

export function HowItWorksSection() {
  return (
    <Section id="how-it-works" aria-labelledby="how-it-works-title" className="scroll-mt-20 border-y border-line">
      <SectionHeader
        id="how-it-works-title"
        title="How FixMate works"
        description="Every repair follows the same four steps, and you can see which one your job is on at any time."
      />
      <StepList steps={steps} />
    </Section>
  );
}
