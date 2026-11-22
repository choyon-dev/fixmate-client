import React from "react";
import { CardGrid } from "@/components/ui/CardGrid";
import { SectionHeader } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { ServiceCard } from "@/components/patterns/ServiceCard";
import type { Service } from "@/lib/api";

export interface RelatedServicesSectionProps {
  title?: string;
  description?: string;
  category: string;
  services: Service[];
  className?: string;
}

export function RelatedServicesSection({
  title,
  description = "Explore related repair solutions handled by our certified technicians.",
  category,
  services,
  className,
}: RelatedServicesSectionProps) {
  if (services.length === 0) return null;

  const sectionTitle = title || `Similar repairs in ${category}`;
  const browseHref = `/services?category=${encodeURIComponent(category)}`;

  return (
    <section aria-labelledby="related-services-heading" className={className}>
      <SectionHeader
        id="related-services-heading"
        title={sectionTitle}
        description={description}
        action={<TextLink href={browseHref}>Browse all {category} repairs</TextLink>}
      />
      <CardGrid
        columns={4}
        mobile="rail"
        label={sectionTitle}
        items={services}
        getKey={(service) => service._id}
        renderItem={(service) => <ServiceCard service={service} size="compact" />}
      />
    </section>
  );
}
