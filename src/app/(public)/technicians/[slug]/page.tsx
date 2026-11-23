import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { CardGrid } from "@/components/ui/CardGrid";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { JsonLd } from "@/components/patterns/JsonLd";
import { RatingBreakdown } from "@/components/patterns/RatingBreakdown";
import { ServiceCard } from "@/components/patterns/ServiceCard";
import { TechnicianHeader } from "@/components/patterns/TechnicianHeader";
import { fetchServiceFilters, fetchTechnicianBySlug } from "@/lib/serverApi";
import { ReportDialog } from "@/components/patterns/ReportDialog";
import { ReviewsBrowser } from "@/components/patterns/ReviewsBrowser";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const profile = await fetchTechnicianBySlug(slug);
  if (!profile) return { title: "Technician not found | FixMate" };
  const { technician } = profile;
  const areas = technician.areas.map((area) => area.label).join(", ");
  const description = `${technician.name} repairs ${technician.categories.map((category) => category.label.toLowerCase()).join(", ") || "devices"}${areas ? ` in ${areas}` : ""}. ${technician.stats.completedJobs} completed jobs on FixMate.`;
  return {
    title: `${technician.name}, repair technician | FixMate`,
    description,
    alternates: { canonical: `/technicians/${technician.slug}` },
    openGraph: { title: `${technician.name} | FixMate`, description, images: technician.image ? [{ url: technician.image }] : [] },
  };
}

export default async function TechnicianPage({ params }: { params: Params }) {
  const { slug } = await params;
  const [profile, options] = await Promise.all([fetchTechnicianBySlug(slug), fetchServiceFilters().catch(() => null)]);
  if (!profile) notFound();
  const { technician, services, reviews, reviewTotal } = profile;

  return (
    <article className="pb-section pt-6 sm:pt-8 lg:pt-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: technician.name,
          image: technician.image || undefined,
          jobTitle: "Repair technician",
          areaServed: technician.areas.map((area) => area.label),
          ...(technician.stats.reviewCount > 0
            ? { aggregateRating: { "@type": "AggregateRating", ratingValue: technician.stats.averageRating, reviewCount: technician.stats.reviewCount } }
            : {}),
        }}
      />
      <Container className="flex flex-col gap-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-small text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <ChevronRight className="size-3.5 text-line-strong" aria-hidden />
          <Link href="/technicians" className="hover:text-ink">
            Technicians
          </Link>
          <ChevronRight className="size-3.5 text-line-strong" aria-hidden />
          <span aria-current="page" className="font-medium text-ink">
            {technician.name}
          </span>
        </nav>

        <TechnicianHeader
          technician={technician}
          weekdays={options?.weekdays ?? technician.availability.days}
          actions={<ReportDialog targetType="technician" targetId={technician.slug} targetName={technician.name} returnTo={`/technicians/${technician.slug}`} />}
        />

        <section aria-labelledby="technician-services" className="flex flex-col gap-6">
          <h2 id="technician-services" className="font-head text-h2 font-bold text-ink">
            Services by {technician.name.split(" ")[0]}
          </h2>
          {services.length > 0 ? (
            <CardGrid
              items={services}
              columns={4}
              mobile="rail"
              label={`Services by ${technician.name}`}
              getKey={(service) => service._id}
              renderItem={(service) => <ServiceCard service={service} size="compact" showTechnician={false} />}
            />
          ) : (
            <EmptyState title="No services listed right now" description="Check back soon, or browse other technicians." />
          )}
        </section>

        <section aria-labelledby="technician-reviews" className="flex flex-col gap-6">
          <h2 id="technician-reviews" className="font-head text-h2 font-bold text-ink">
            Reviews
          </h2>
          <RatingBreakdown
            averageRating={technician.stats.averageRating}
            reviewCount={technician.stats.reviewCount}
            breakdown={technician.stats.ratingBreakdown}
          />
          <ReviewsBrowser slug={technician.slug} initialReviews={reviews} initialTotal={reviewTotal} breakdown={technician.stats.ratingBreakdown} />
        </section>
      </Container>
    </article>
  );
}
