import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { buttonStyles } from "@/components/ui/Button";

export function TechnicianBand() {
  return (
    <section aria-labelledby="technician-band-title" className="pb-section">
      <Container>
        <div className="flex flex-col gap-6 rounded-sheet bg-action-soft px-6 py-8 sm:px-10 sm:py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex max-w-[52ch] flex-col gap-2">
            <h2 id="technician-band-title" className="font-display text-h2 font-semibold text-ink">
              Fix things for a living?
            </h2>
            <p className="text-body text-ink-muted">
              List your services and get repair requests from customers near you. You set the starting price.
            </p>
          </div>
          <Link href="/sign-up?role=technician" className={buttonStyles({ size: "lg", className: "shrink-0" })}>
            Join as a technician
          </Link>
        </div>
      </Container>
    </section>
  );
}
