import React from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Container";
import { CtaBand } from "@/components/patterns/CtaBand";

export function TechnicianBand() {
  return (
    <Section aria-labelledby="technician-band-title" className="pt-0">
      <CtaBand
        id="technician-band-title"
        title="Fix things for a living?"
        description="List your services, set your own price and get repair requests from people in your area."
        action={
          <ButtonLink href="/sign-up?role=technician" variant="dark" size="lg">
            Join as a technician
          </ButtonLink>
        }
      />
    </Section>
  );
}
