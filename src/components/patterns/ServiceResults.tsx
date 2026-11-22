import React from "react";
import { SearchX } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CardGrid } from "@/components/ui/CardGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { ServiceCard, ServiceCardSkeleton } from "@/components/patterns/ServiceCard";
import type { Service } from "@/lib/api";

export function ServiceResults({
  services,
  page,
  totalPages,
  pageHrefs,
  resetHref,
}: {
  services: Service[];
  page: number;
  totalPages: number;
  pageHrefs: string[];
  resetHref: string;
}) {
  if (services.length === 0) {
    return (
      <EmptyState
        icon={<SearchX />}
        title="Nothing matches these filters"
        description="Try removing a filter or searching for a different device or problem."
        action={<ButtonLink href={resetHref}>Reset filters</ButtonLink>}
      />
    );
  }

  return (
    <div className="flex flex-col items-center gap-10">
      <CardGrid
        className="w-full"
        columns={4}
        label="Services"
        items={services}
        getKey={(service) => service._id}
        renderItem={(service) => <ServiceCard service={service} size="compact" />}
      />
      <Pagination page={page} totalPages={totalPages} hrefFor={(target) => pageHrefs[target - 1] ?? resetHref} />
    </div>
  );
}

export function ServiceResultsSkeleton({ count }: { count: number }) {
  return (
    <CardGrid
      columns={4}
      label="Loading services"
      busy
      items={Array.from({ length: count }, (_, index) => index)}
      getKey={(index) => index}
      renderItem={() => <ServiceCardSkeleton />}
    />
  );
}
