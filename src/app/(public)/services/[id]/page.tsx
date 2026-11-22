import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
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
import { CategoryIcon } from "@/lib/icons";
import { fetchRelatedServices, fetchServiceById, fetchServiceReviews } from "@/lib/serverApi";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const service = await fetchServiceById(id);
  if (!service) return { title: "Service Not Found | FixMate" };
  return {
    title: `${service.title} | FixMate Repairs`,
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

  const [reviewsData, relatedServices] = await Promise.all([
    fetchServiceReviews(service._id),
    fetchRelatedServices(service.category, service._id, 4),
  ]);

  return (
    <article className="pb-section pt-6 sm:pt-8 lg:pt-10">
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
            href={`/services?category=${encodeURIComponent(service.category)}`}
            className="hover:text-ink transition-colors"
          >
            {service.category}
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
                    {service.category}
                  </Badge>
                </CardMediaBadge>
              </CardMedia>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone="brand" size="sm" className="gap-1.5">
                  <Wrench className="size-3.5" aria-hidden />
                  {service.serviceMode}
                </Badge>
                {(service.reviewCount ?? 0) > 0 && (
                  <Rating value={service.averageRating ?? 0} count={service.reviewCount ?? 0} size="sm" />
                )}
              </div>

              <h1 className="font-head text-h2 sm:text-h1 font-extrabold text-ink leading-tight">
                {service.title}
              </h1>

              <div className="flex flex-col gap-2 pt-2">
                <h2 className="font-head text-h3 font-bold text-ink">Repair Overview</h2>
                <p className="text-body text-ink/90 leading-relaxed whitespace-pre-line">
                  {service.description}
                </p>
              </div>
            </div>

            <div className="border-t border-line pt-6">
              <ServiceSpecsGrid service={service} />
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
            <TechnicianProfileCard service={service} />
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
