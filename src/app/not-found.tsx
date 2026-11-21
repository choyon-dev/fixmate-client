import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Container, PageHeader } from "@/components/ui/Container";
import { BrokenDeviceIllustration } from "@/components/patterns/BrokenDeviceIllustration";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Page not found | FixMate",
};

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main" className="flex flex-1 items-center py-section">
        <Container className="grid items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16">
          <div className="mx-auto w-full max-w-xs md:order-2 md:max-w-sm">
            <BrokenDeviceIllustration />
          </div>
          <div className="flex flex-col items-start gap-6 md:order-1">
            <PageHeader title="This page needs a repair." description="The link may be broken, or the service is no longer listed." />
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/" size="lg">
                Back to home
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary" size="lg">
                Browse services
              </ButtonLink>
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
