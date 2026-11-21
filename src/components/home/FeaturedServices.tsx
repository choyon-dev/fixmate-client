"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section, SectionHeader } from "@/components/ui/Container";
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
    <Section aria-labelledby="latest-services-title" className="pt-0">
      <SectionHeader
        id="latest-services-title"
        title="Latest services"
        description="Newly approved repairs from technicians across Dhaka, with the starting price shown upfront."
        action={
          <Link
            href="/services"
            className="inline-flex h-11 items-center gap-2 rounded-control text-small font-semibold text-action hover:text-action-hover"
          >
            View all services
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        }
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
          icon={<Wrench aria-hidden />}
          title="No services yet"
          description="Technicians are adding their services now. Check back soon, or join as a technician."
          action={
            <Link href="/sign-up?role=technician" className="text-small font-semibold text-action hover:text-action-hover">
              Join as a technician
            </Link>
          }
        />
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy={state.status === "loading"}>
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
