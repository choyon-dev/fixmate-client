import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { JsonLd } from "@/components/patterns/JsonLd";
import { ServiceBrowser } from "@/components/patterns/ServiceBrowser";
import { ServiceResults } from "@/components/patterns/ServiceResults";
import { fetchAreaBySlug, fetchServiceFilters, fetchServiceList, type ServiceListResult } from "@/lib/serverApi";
import { parseServiceQuery, serviceQueryHref, type ServiceQuery } from "@/lib/serviceQuery";
import type { ServiceFilterOptions } from "@/lib/serviceQuery";

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function areaDescription(label: string, serviceCount: number, technicianCount: number) {
  return `${serviceCount} ${serviceCount === 1 ? "repair" : "repairs"} from ${technicianCount} ${technicianCount === 1 ? "technician who covers" : "technicians who cover"} ${label}.`;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const area = await fetchAreaBySlug(slug);
  if (!area) return { title: "Area not found | FixMate" };
  return {
    title: `Repairs in ${area.label}, Dhaka | FixMate`,
    description: areaDescription(area.label, area.serviceCount, area.technicianCount),
    alternates: { canonical: `/areas/${area.slug}` },
  };
}

function areaHrefFor(query: ServiceQuery, options: ServiceFilterOptions, slug: string) {
  return serviceQueryHref({ ...query, areas: query.areas.filter((area) => area !== slug) }, options, `/areas/${slug}`);
}

export default async function AreaPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const { slug } = await params;
  const [area, options] = await Promise.all([fetchAreaBySlug(slug), fetchServiceFilters()]);
  if (!area) notFound();

  const parsed = parseServiceQuery(await searchParams, options);
  const query = { ...parsed, areas: [area.value, ...parsed.areas.filter((value) => value !== area.value)] };

  let list: ServiceListResult | null = null;
  try {
    list = await fetchServiceList(query, options);
  } catch {
    list = null;
  }

  if (list && list.total > 0 && query.page > list.totalPages) {
    redirect(areaHrefFor({ ...query, page: list.totalPages }, options, area.slug));
  }

  const pageHrefs = list ? Array.from({ length: list.totalPages }, (_, index) => areaHrefFor({ ...query, page: index + 1 }, options, area.slug)) : [];
  const slides = (list?.services ?? []).slice(0, 6).map((service) => ({ src: service.image, alt: service.title }));

  return (
    <section aria-label={`Repairs in ${area.label}`} className="pb-section pt-10 sm:pt-12 lg:pt-14">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: `Repairs in ${area.label}`, areaServed: `${area.label}, Dhaka` }} />
      <Container>
        <ServiceBrowser
          heroTitle={`Repairs in ${area.label}`}
          heroDescription={areaDescription(area.label, area.serviceCount, area.technicianCount)}
          slides={slides}
          slidesLabel={`Repairs in ${area.label}`}
          areaPage={area.value}
          query={query}
          options={options}
          total={list?.total ?? null}
        >
          {list ? (
            <ServiceResults services={list.services} page={list.currentPage} totalPages={list.totalPages} pageHrefs={pageHrefs} resetHref={`/areas/${area.slug}`} />
          ) : (
            <EmptyState
              icon={<RefreshCw />}
              title="Services could not be loaded"
              description="The service list did not respond. Check your connection and try again."
              action={<ButtonLink href={areaHrefFor(query, options, area.slug)}>Try again</ButtonLink>}
            />
          )}
        </ServiceBrowser>
      </Container>
    </section>
  );
}
