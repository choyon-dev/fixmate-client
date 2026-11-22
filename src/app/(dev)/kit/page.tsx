import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ThemeToggle } from "@/context/ThemeContext";
import { Container } from "@/components/ui/Container";
import { FoundationSections } from "./_parts/FoundationSections";
import { ActionSections } from "./_parts/ActionSections";
import { FormSections } from "./_parts/FormSections";
import { FeedbackSections } from "./_parts/FeedbackSections";
import { CardSections } from "./_parts/CardSections";
import { PatternSections } from "./_parts/PatternSections";
import { BrowseSections } from "./_parts/BrowseSections";
import { DashboardSections } from "./_parts/DashboardSections";
import { TrustSections } from "./_parts/TrustSections";

export const metadata: Metadata = {
  title: "Component kit | FixMate",
  robots: { index: false, follow: false },
};

export default function KitPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <Container className="flex flex-col gap-12 py-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex max-w-[60ch] flex-col gap-2">
          <h1 className="font-head text-h1 font-extrabold text-ink">Component kit</h1>
          <p className="text-body text-muted">
            Every reusable piece of the FixMate interface with its variants and states. Switch the theme to check dark
            mode. This page exists only in development.
          </p>
        </div>
        <ThemeToggle />
      </header>
      <FoundationSections />
      <ActionSections />
      <FormSections />
      <FeedbackSections />
      <CardSections />
      <PatternSections />
      <BrowseSections />
      <DashboardSections />
      <TrustSections />
    </Container>
  );
}
