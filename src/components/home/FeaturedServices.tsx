"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Clock, MapPin, ArrowRight } from "lucide-react";
import { api, Service, ApiResponse } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";

export function FeaturedServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadServices() {
      try {
        const res = await api.get<ApiResponse<Service[]>>("/services?limit=6");
        if (isMounted && res.services && res.services.length > 0) {
          setServices(res.services);
        }
      } catch {
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    loadServices();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-line">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Featured Repairs Ready for Dispatch
          </h2>
          <p className="text-sm text-ink-muted max-w-xl">
            Top-rated repair services certified by our technical review team. Fixed upfront diagnostic
            and repair rates with zero hidden charges.
          </p>
        </div>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-action hover:underline"
        >
          <span>Explore all 14 services</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-card border border-line overflow-hidden bg-sheet p-4 flex flex-col gap-3">
              <Skeleton className="w-full h-48 rounded-control" />
              <Skeleton className="w-24 h-5 rounded-full" />
              <Skeleton className="w-3/4 h-6" />
              <Skeleton className="w-full h-12" />
              <div className="pt-3 border-t border-line flex justify-between">
                <Skeleton className="w-20 h-6" />
                <Skeleton className="w-24 h-8 rounded-control" />
              </div>
            </div>
          ))}
        </div>
      ) : services.length === 0 ? (
        <div className="text-center p-12 rounded-card border border-dashed border-line bg-sheet">
          <p className="text-sm text-ink-muted">
            No approved featured services found at this time.
          </p>
          <Link href="/services" className="inline-block mt-4">
            <Button variant="outline" size="sm">
              View Catalog
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service._id}
              className="rounded-card border border-line overflow-hidden bg-sheet hover:border-action/50 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full h-48 bg-sunken overflow-hidden">
                  <Image
                    src={service.image || "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full text-caption font-semibold bg-[#17251F]/80 text-white backdrop-blur-xs">
                      {service.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-caption font-semibold bg-action text-on-action">
                      {service.serviceMode}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex flex-col gap-2.5">
                  <h3 className="text-base font-semibold text-ink leading-snug line-clamp-1">
                    {service.title}
                  </h3>

                  <p className="text-xs text-ink-muted line-clamp-2 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-ink-muted pt-1">
                    <div className="flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 text-[#E7B75E] fill-[#E7B75E]" />
                      <span className="font-semibold text-ink">
                        {service.rating || "4.9"}
                      </span>
                      <span>({service.reviewCount || "28"})</span>
                    </div>

                    <div className="flex items-center gap-1 text-ink-muted">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{service.estimatedDuration || "1-2 hours"}</span>
                    </div>
                  </div>

                  {service.serviceArea && (
                    <div className="flex items-center gap-1 text-caption text-ink-muted">
                      <MapPin className="w-3.5 h-3.5 text-action shrink-0" />
                      <span className="truncate">{service.serviceArea}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-5 pt-3 border-t border-line bg-sunken/30 flex items-center justify-between">
                <div>
                  <span className="text-caption text-ink-muted uppercase tracking-wide block">
                    Base Rate
                  </span>
                  <span className="text-lg font-bold text-ink tabular-nums">
                    ${service.basePrice}
                  </span>
                </div>

                <Link href={`/services/${service._id}`}>
                  <Button variant="primary" size="sm" className="gap-1.5">
                    <span>Book Repair</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
