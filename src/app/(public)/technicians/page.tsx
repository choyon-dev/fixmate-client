import type { Metadata } from "next";
import { Users } from "lucide-react";
import { Container, PageHeader } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { TechnicianTile } from "@/components/patterns/TechnicianTile";
import { fetchTechnicians } from "@/lib/serverApi";

export const metadata: Metadata = {
  title: "Repair technicians in Dhaka | FixMate",
  description: "See who fixes what on FixMate, with completed jobs, ratings, areas and verification for every technician.",
  alternates: { canonical: "/technicians" },
};

export default async function TechniciansPage() {
  const technicians = await fetchTechnicians().catch(() => []);

  return (
    <section aria-labelledby="technicians-title" className="pb-section pt-10 sm:pt-12 lg:pt-14">
      <Container className="flex flex-col gap-10">
        <PageHeader title="Technicians" description="Everyone who repairs on FixMate, with their ratings, areas and verification." />
        {technicians.length > 0 ? (
          <ul aria-label="Technicians" className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {technicians.map((technician) => (
              <li key={technician.slug}>
                <TechnicianTile technician={technician} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState icon={<Users aria-hidden />} title="No technicians listed yet" description="Technicians appear here once an admin approves their first service." />
        )}
      </Container>
    </section>
  );
}
