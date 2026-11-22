import React from "react";
import { ServiceBrowser } from "@/components/patterns/ServiceBrowser";
import { ServiceResults } from "@/components/patterns/ServiceResults";
import { fetchLatestServices, fetchServiceFilters } from "@/lib/serverApi";
import { parseServiceQuery } from "@/lib/serviceQuery";
import { KitSection } from "./KitSection";
import { FilterControlSections } from "./FilterControlSections";

export async function BrowseSections() {
  const [options, latest] = await Promise.all([fetchServiceFilters().catch(() => null), fetchLatestServices().catch(() => [])]);
  const slides = latest.map((service) => ({ src: service.image, alt: service.title }));

  return (
    <>
      {options && <FilterControlSections slides={slides} options={options} />}
      <KitSection id="browse" title="Browse services patterns">
        <p className="text-small text-muted">
          The full browsing layout: services hero, filter panel and sheet, results toolbar with active filters, and compact results.
        </p>
        {options ? (
          <ServiceBrowser heroTitle="Hero with carousel" slides={slides} query={parseServiceQuery({}, options)} options={options} total={latest.length} basePath="/kit">
            <ServiceResults services={latest.slice(0, 4)} page={1} totalPages={1} pageHrefs={["/kit"]} resetHref="/kit" />
          </ServiceBrowser>
        ) : (
          <p className="text-small text-muted">Start the API to preview the browse patterns with live options.</p>
        )}
      </KitSection>
    </>
  );
}
