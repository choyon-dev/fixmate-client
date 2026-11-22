import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";
import { ServiceResultsSkeleton } from "@/components/patterns/ServiceResults";

export default function ServicesLoading() {
  return (
    <section aria-label="Loading services" aria-busy className="pb-section pt-10 sm:pt-12">
      <Container className="flex flex-col gap-6">
        <div className="flex flex-col gap-2.5">
          <Skeleton shape="line" className="h-11 w-72" />
          <Skeleton shape="line" className="w-28" />
        </div>
        <div className="flex flex-col gap-3 lg:flex-row">
          <Skeleton className="h-12.5 w-full rounded-control lg:max-w-sm" />
          <Skeleton className="hidden h-10 w-80 rounded-full lg:block" />
        </div>
        <ServiceResultsSkeleton count={9} />
      </Container>
    </section>
  );
}
