import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { ServiceBrowser } from "@/components/patterns/ServiceBrowser";
import { ServiceResults } from "@/components/patterns/ServiceResults";
import { fetchServiceFilters, fetchServiceList, type ServiceListResult } from "@/lib/serverApi";
import { parseServiceQuery, serviceQueryHref, serviceQueryTitle, type ServiceFilterOptions } from "@/lib/serviceQuery";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

async function loadFilters(): Promise<ServiceFilterOptions | null> {
  try {
    return await fetchServiceFilters();
  } catch {
    return null;
  }
}

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const options = await loadFilters();
  if (!options) return { title: "Services | FixMate" };
  const query = parseServiceQuery(await searchParams, options);
  return { title: `${serviceQueryTitle(query, options)} | FixMate` };
}

function UnavailableState({ retryHref }: { retryHref: string }) {
  return (
    <EmptyState
      icon={<RefreshCw />}
      title="Services could not be loaded"
      description="The service list did not respond. Check your connection and try again."
      action={<ButtonLink href={retryHref}>Try again</ButtonLink>}
    />
  );
}

export default async function ServicesPage({ searchParams }: { searchParams: SearchParams }) {
  const rawParams = await searchParams;
  const options = await loadFilters();

  if (!options) {
    return (
      <section className="py-section">
        <Container>
          <UnavailableState retryHref="/services" />
        </Container>
      </section>
    );
  }

  const query = parseServiceQuery(rawParams, options);
  const currentHref = serviceQueryHref(query, options);

  let list: ServiceListResult | null = null;
  try {
    list = await fetchServiceList(query, options.pageSize);
  } catch {
    list = null;
  }

  if (list && list.total > 0 && query.page > list.totalPages) {
    redirect(serviceQueryHref({ ...query, page: list.totalPages }, options));
  }

  const pageHrefs = list
    ? Array.from({ length: list.totalPages }, (_, index) => serviceQueryHref({ ...query, page: index + 1 }, options))
    : [];

  return (
    <section aria-label="Browse services" className="pb-section pt-10 sm:pt-12">
      <Container>
        <ServiceBrowser query={query} options={options} total={list?.total ?? null}>
          {list ? (
            <ServiceResults
              services={list.services}
              page={list.currentPage}
              totalPages={list.totalPages}
              pageHrefs={pageHrefs}
              resetHref="/services"
            />
          ) : (
            <UnavailableState retryHref={currentHref} />
          )}
        </ServiceBrowser>
      </Container>
    </section>
  );
}
