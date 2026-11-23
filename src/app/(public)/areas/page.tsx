import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { Container, PageHeader } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { AreaTile } from "@/components/patterns/AreaTile";
import { fetchAreas } from "@/lib/serverApi";

export const metadata: Metadata = {
  title: "Repair areas in Dhaka | FixMate",
  description: "Find repair technicians by neighbourhood, with the number of services and technicians in each area.",
  alternates: { canonical: "/areas" },
};

export default async function AreasPage() {
  const areas = await fetchAreas().catch(() => []);
  const covered = areas.filter((area) => area.serviceCount > 0);
  const notYet = areas.filter((area) => area.serviceCount === 0);

  return (
    <section aria-labelledby="areas-title" className="pb-section pt-10 sm:pt-12 lg:pt-14">
      <Container className="flex flex-col gap-10">
        <PageHeader title="Areas" description="Pick your neighbourhood to see who can come to you." />
        {covered.length > 0 ? (
          <ul aria-label="Areas with repairs" className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {covered.map((area) => (
              <li key={area.value}>
                <AreaTile area={area} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState icon={<MapPin aria-hidden />} title="No areas covered yet" description="Areas appear here once a technician lists a service there." />
        )}
        {notYet.length > 0 && (
          <div className="flex flex-col gap-3">
            <h2 className="font-head text-h3 font-bold text-ink">Not covered yet</h2>
            <p className="max-w-[60ch] text-small text-muted">{notYet.map((area) => area.label).join(", ")}. Technicians can add these areas in their profile.</p>
          </div>
        )}
      </Container>
    </section>
  );
}
