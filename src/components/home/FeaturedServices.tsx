"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Wrench } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section, SectionHeader } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { CardGrid } from "@/components/ui/CardGrid";
import { ServiceCard, ServiceCardSkeleton } from "@/components/patterns/ServiceCard";
import { BrowseAllTile } from "@/components/patterns/BrowseAllTile";
import { api, type Service } from "@/lib/api";

type LoadState = { status: "loading" } | { status: "error" } | { status: "ready"; services: Service[] };

async function fetchLatestServices(): Promise<LoadState> {
  try {
    const res = await api.get<{ services?: Service[] }>("/services/featured");
    return { status: "ready", services: res.services ?? [] };
  } catch {
    return { status: "error" };
  }
}

export function FeaturedServices() {
  const [state, setState] = useState<LoadState>({ status: "loading" });

  useEffect(() => {
    let isActive = true;
    fetchLatestServices().then((next) => {
      if (isActive) setState(next);
    });
    return () => {
      isActive = false;
    };
  }, []);

  const retry = useCallback(() => {
    setState({ status: "loading" });
    fetchLatestServices().then(setState);
  }, []);

  return (
    <Section aria-labelledby="latest-services-title">
      <SectionHeader
        id="latest-services-title"
        title="Latest services"
        description="Freshly approved repairs from technicians around Dhaka."
        action={<TextLink href="/services">View all services</TextLink>}
      />

      {state.status === "error" ? (
        <EmptyState
          title="Services could not be loaded"
          description="The service list did not respond. Check your connection and try again."
          action={
            <Button variant="secondary" onClick={retry}>
              Try again
            </Button>
          }
        />
      ) : state.status === "ready" && state.services.length === 0 ? (
        <EmptyState
          icon={<Wrench />}
          title="No services yet"
          description="Technicians are adding their services now. Check back soon, or list your own."
          action={<ButtonLink href="/sign-up?role=technician">Join as a technician</ButtonLink>}
        />
      ) : (
        <CardGrid
          columns={4}
          mobile="rail"
          label="Latest services"
          busy={state.status === "loading"}
          items={state.status === "ready" ? state.services : Array.from({ length: 6 }, () => null)}
          getKey={(service, index) => service?._id ?? index}
          renderItem={(service) => (service ? <ServiceCard service={service} size="compact" /> : <ServiceCardSkeleton />)}
          trailing={state.status === "ready" ? <BrowseAllTile /> : undefined}
          trailingClassName="hidden @[60rem]:col-span-2 @[60rem]:block"
        />
      )}
    </Section>
  );
}
