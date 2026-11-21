import type { Service } from "@/lib/api";
import type { ServiceFilterOptions, ServiceQuery } from "@/lib/serviceQuery";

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

export async function fetchServiceList(query: ServiceQuery, pageSize: number): Promise<ServiceListResult> {
  const params = new URLSearchParams({ sort: query.sort, page: String(query.page), limit: String(pageSize) });
  if (query.search) params.set("search", query.search);
  if (query.category) params.set("category", query.category);
  if (query.serviceMode) params.set("serviceMode", query.serviceMode);
  const data = await getJson<ServiceListResult & { success: boolean }>(`/services?${params}`, { cache: "no-store" });
  return { services: data.services, total: data.total, totalPages: data.totalPages, currentPage: data.currentPage };
}
