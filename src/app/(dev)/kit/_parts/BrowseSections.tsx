import React from "react";
import { ResultsHeader } from "@/components/patterns/ResultsHeader";
import { ServiceBrowser } from "@/components/patterns/ServiceBrowser";
import { ServiceResultsSkeleton } from "@/components/patterns/ServiceResults";
import { fetchServiceFilters } from "@/lib/serverApi";
import { parseServiceQuery } from "@/lib/serviceQuery";
import { KitRow, KitSection } from "./KitSection";

export async function BrowseSections() {
  const options = await fetchServiceFilters().catch(() => null);

  return (
    <KitSection id="browse" title="Browse services patterns">
      {options ? (
        <ServiceBrowser query={parseServiceQuery({}, options)} options={options} total={14} basePath="/kit">
          <ServiceResultsSkeleton count={3} />
        </ServiceBrowser>
      ) : (
        <p className="text-small text-muted">Start the API to preview the filter bar with live options.</p>
      )}
      <KitRow label="Results header while updating">
        <ResultsHeader title="Air conditioner repairs at home" total={2} isUpdating />
      </KitRow>
    </KitSection>
  );
}
