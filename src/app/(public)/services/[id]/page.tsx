import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ChevronRight, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { CardMedia, CardMediaBadge } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Rating } from "@/components/ui/Rating";
import { RelatedServicesSection } from "@/components/patterns/RelatedServicesSection";
import { BookingActionCard } from "@/components/service/BookingActionCard";
import { ServiceReviewsSection } from "@/components/service/ServiceReviewsSection";
import { ServiceSpecsGrid } from "@/components/service/ServiceSpecsGrid";
import { TechnicianProfileCard } from "@/components/service/TechnicianProfileCard";

import { fetchRelatedServices, fetchServiceById, fetchServiceFilters, fetchServiceReviews } from "@/lib/serverApi";
import { categoryHref } from "@/lib/catalog";
import { JsonLd } from "@/components/patterns/JsonLd";
import { ReportDialog } from "@/components/patterns/ReportDialog";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const service = await fetchServiceById(id);
  if (!service) return { title: "Service not found | FixMate" };
  return {
    title: `${service.title} | FixMate Repairs`,
    alternates: { canonical: `/services/${service.slug || service._id}` },
    description: service.description.slice(0, 160),
    openGraph: {
      title: `${service.title} | FixMate`,
      description: service.description.slice(0, 160),
      images: [{ url: service.image }],
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { id } = await params;
  const service = await fetchServiceById(id);

  if (!service) {
    notFound();
  }
  if (service.slug && decodeURIComponent(id) !== service.slug) {
    permanentRedirect(`/services/${service.slug}`);
  }

  const [reviewsData, relatedServices, options] = await Promise.all([
    fetchServiceReviews(service._id),
    fetchRelatedServices(service.category, service._id, 4),
    fetchServiceFilters().catch(() => null),
  ]);
  const category = options?.categories.find((option) => option.value === service.category);
  const mode = options?.serviceModes.find((option) => option.value === service.serviceMode);
  const categoryLabel = category?.label ?? service.category;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    image: service.image,
    serviceType: categoryLabel,
    areaServed: service.serviceArea,
    provider: { "@type": "Person", name: service.technician?.name ?? service.technicianName },
    offers: { "@type": "Offer", price: service.basePrice, priceCurrency: "USD" },
    ...((service.reviewCount ?? 0) > 0
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: service.averageRating, reviewCount: service.reviewCount } }
      : {}),
  };

  return (
    <article className="pb-section pt-6 sm:pt-8 lg:pt-10">
      <JsonLd data={structuredData} />
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-small text-muted">
          <Link href="/" className="hover:text-ink transition-colors">
            Home
          </Link>
          <ChevronRight className="size-3.5 text-line-strong" aria-hidden />
          <Link href="/services" className="hover:text-ink transition-colors">
            Services
          </Link>
          <ChevronRight className="size-3.5 text-line-strong" aria-hidden />
          <Link
            href={category?.slug ? categoryHref(category.slug) : "/services"}
            className="hover:text-ink transition-colors"
          >
            {categoryLabel}
          </Link>
          <ChevronRight className="size-3.5 text-line-strong" aria-hidden />
          <span className="text-ink font-medium truncate max-w-[240px] sm:max-w-md" aria-current="page">
            {service.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <div className="flex flex-col gap-8">
            <div className="relative overflow-hidden rounded-[24px] border border-line bg-surface p-2 shadow-sm">
              <CardMedia ratio="16/10" framed className="rounded-[20px]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 680px, 92vw"
                  className="object-cover"
                />
                <CardMediaBadge>
                  <Badge tone="overlay" size="md">
                    {categoryLabel}
                  </Badge>
                </CardMediaBadge>
              </CardMedia>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone="brand" size="sm" className="gap-1.5">
                  <Wrench className="size-3.5" aria-hidden />
                  {mode?.label ?? service.serviceMode}
                </Badge>
                {(service.reviewCount ?? 0) > 0 && (
                  <Rating value={service.averageRating ?? 0} count={service.reviewCount ?? 0} size="sm" />
                )}
              </div>

              <h1 className="font-head text-h2 sm:text-h1 font-extrabold text-ink leading-tight">
                {service.title}
              </h1>

              <div className="flex flex-col gap-2 pt-2">
                <h2 className="font-head text-h3 font-bold text-ink">About this repair</h2>
                <p className="text-body text-ink/90 leading-relaxed whitespace-pre-line">
                  {service.description}
                </p>
              </div>
            </div>

            <div className="border-t border-line pt-6">
              <ServiceSpecsGrid service={service} modeLabel={mode?.label ?? service.serviceMode} />
            </div>

            <div className="border-t border-line pt-8">
              <ServiceReviewsSection
                totalReviews={reviewsData.totalReviews}
                averageRating={reviewsData.averageRating}
                reviews={reviewsData.reviews}
              />
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 flex flex-col gap-6">
            <BookingActionCard service={service} />
            <TechnicianProfileCard service={service} weekdays={options?.weekdays} />
            <div className="flex justify-center">
              <ReportDialog targetType="service" targetId={service.slug || service._id} targetName={service.title} returnTo={`/services/${service.slug || service._id}`} />
            </div>
          </aside>
        </div>

        <RelatedServicesSection
          className="mt-16 border-t border-line pt-12"
          category={service.category}
          services={relatedServices}
        />
      </Container>
    </article>
  );
}
