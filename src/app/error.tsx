"use client";

import React, { useEffect } from "react";
import { Home, RefreshCw, Wrench } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container, PageHeader } from "@/components/ui/Container";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled runtime error caught by boundary:", error);
  }, [error]);

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main" className="flex flex-1 items-center py-section">
        <Container className="flex flex-col items-center text-center max-w-xl mx-auto gap-6">
          <div className="grid size-16 place-items-center rounded-2xl bg-status-rejected-fill text-status-rejected">
            <Wrench className="size-8" />
          </div>
          <PageHeader
            title="Something went wrong during operation."
            description="An unexpected error occurred while processing this view. You can reload the view or return to the catalog."
          />
          <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
            <Button
              onClick={() => reset()}
              size="lg"
              leftIcon={<RefreshCw className="size-4" />}
            >
              Try again
            </Button>
            <ButtonLink
              href="/"
              variant="secondary"
              size="lg"
              leftIcon={<Home className="size-4" />}
            >
              Back to home
            </ButtonLink>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
