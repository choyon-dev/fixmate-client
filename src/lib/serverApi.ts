import type { Service } from "@/lib/api";
import { serviceQueryToParams, type ServiceFilterOptions, type ServiceQuery } from "@/lib/serviceQuery";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export interface ServiceListResult {
  services: Service[];
  total: number;
  totalPages: number;
  currentPage: number;
}

async function getJson<T>(path: string, init: RequestInit & { next?: { revalidate?: number } }): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, init);
  if (!response.ok) {
    throw new Error(`Request to ${path} failed with status ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export function fetchServiceFilters() {
  return getJson<ServiceFilterOptions & { success: boolean }>("/services/filters", { next: { revalidate: 300 } });
}

export async function fetchServiceList(query: ServiceQuery, options: ServiceFilterOptions): Promise<ServiceListResult> {
  const params = serviceQueryToParams(query, options, false);
  params.set("sort", query.sort);
  params.set("page", String(query.page));
  params.set("limit", String(options.pageSize));
  const data = await getJson<ServiceListResult & { success: boolean }>(`/services?${params}`, { cache: "no-store" });
  return { services: data.services, total: data.total, totalPages: data.totalPages, currentPage: data.currentPage };
}

export async function fetchLatestServices() {
  const data = await getJson<{ services: Service[] }>("/services/featured", { next: { revalidate: 120 } });
  return data.services;
}
