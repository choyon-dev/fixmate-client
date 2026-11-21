"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Wrench } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section, SectionHeader } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { ServiceCard, ServiceCardSkeleton } from "@/components/patterns/ServiceCard";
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
        <ul className="grid gap-5.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6.5" aria-busy={state.status === "loading"}>
          {state.status === "loading"
            ? Array.from({ length: 6 }, (_, index) => (
                <li key={index}>
                  <ServiceCardSkeleton />
                </li>
              ))
            : state.services.map((service) => (
                <li key={service._id}>
                  <ServiceCard service={service} />
                </li>
              ))}
        </ul>
      )}
    </Section>
  );
}
