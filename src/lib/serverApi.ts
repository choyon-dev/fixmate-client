import type { Service, TechnicianPublicProfile, TechnicianReview, TechnicianSummary } from "@/lib/api";
import { serviceQueryToParams, type ServiceFilterOptions, type ServiceQuery } from "@/lib/serviceQuery";

const API_BASE = process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000/api";

export interface ServiceListResult {
  services: Service[];
  total: number;
  totalPages: number;
  currentPage: number;
}

export interface ServiceReviewsResult {
  totalReviews: number;
  averageRating: number;
  reviews: Array<{
    customerName: string;
    rating: number;
    comment?: string;
    createdAt: string;
  }>;
}

export class ApiStatusError extends Error {
  constructor(
    readonly status: number,
    path: string
  ) {
    super(`Request to ${path} failed with status ${status}`);
  }
}

async function getJson<T>(path: string, init: RequestInit & { next?: { revalidate?: number } }): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, init);
  if (!response.ok) {
    throw new ApiStatusError(response.status, path);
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
  const data = await getJson<ServiceListResult & { success: boolean }>(`/services?${params}`, { next: { revalidate: 30 } });
  return { services: data.services, total: data.total, totalPages: data.totalPages, currentPage: data.currentPage };
}

export async function fetchLatestServices() {
  const data = await getJson<{ services: Service[] }>("/services/featured", { next: { revalidate: 120 } });
  return data.services;
}

export async function fetchServiceById(id: string): Promise<Service | null> {
  try {
    const data = await getJson<{ success: boolean; service: Service }>(`/services/${encodeURIComponent(id)}`, { next: { revalidate: 60 } });
    return data.service || null;
  } catch (err) {
    if (err instanceof ApiStatusError && (err.status === 404 || err.status === 400)) return null;
    throw err;
  }
}

export interface CategoryDetail {
  value: string;
  slug: string;
  label: string;
  description: string;
  icon: string;
  defaultImage: string;
  featureImage?: string;
  serviceCount: number;
  startingPrice: number | null;
}

export async function fetchCategoryBySlug(slug: string): Promise<CategoryDetail | null> {
  try {
    const data = await getJson<{ category: CategoryDetail }>(`/categories/${encodeURIComponent(slug)}`, { next: { revalidate: 300 } });
    return data.category;
  } catch (err) {
    if (err instanceof ApiStatusError && err.status === 404) return null;
    throw err;
  }
}

export async function fetchCategories(): Promise<CategoryDetail[]> {
  const data = await getJson<{ categories: CategoryDetail[] }>("/categories", { next: { revalidate: 300 } });
  return data.categories;
}

export interface TechnicianProfileResult {
  technician: TechnicianPublicProfile;
  services: Service[];
  reviews: TechnicianReview[];
  reviewTotal: number;
}

export interface AreaDetail {
  value: string;
  slug: string;
  label: string;
  serviceCount: number;
  technicianCount: number;
  startingPrice: number | null;
}

export async function fetchAreas(): Promise<AreaDetail[]> {
  const data = await getJson<{ areas: AreaDetail[] }>("/areas", { next: { revalidate: 300 } });
  return data.areas;
}

export async function fetchAreaBySlug(slug: string): Promise<AreaDetail | null> {
  try {
    const data = await getJson<{ area: AreaDetail }>(`/areas/${encodeURIComponent(slug)}`, { next: { revalidate: 300 } });
    return data.area;
  } catch (err) {
    if (err instanceof ApiStatusError && err.status === 404) return null;
    throw err;
  }
}

export async function fetchTechnicianBySlug(slug: string): Promise<TechnicianProfileResult | null> {
  try {
    return await getJson<TechnicianProfileResult>(`/technicians/${encodeURIComponent(slug)}`, { cache: "no-store" });
  } catch (err) {
    if (err instanceof ApiStatusError && err.status === 404) return null;
    throw err;
  }
}

export async function fetchTechnicians(): Promise<TechnicianSummary[]> {
  const data = await getJson<{ technicians: TechnicianSummary[] }>("/technicians", { next: { revalidate: 300 } });
  return data.technicians;
}

export async function fetchSitemapServices(): Promise<Array<{ slug?: string; _id: string; updatedAt?: string }>> {
  const first = await getJson<{ services: Service[]; totalPages: number }>("/services?limit=24&page=1", { next: { revalidate: 3600 } });
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, first.totalPages - 1) }, (_, index) =>
      getJson<{ services: Service[] }>(`/services?limit=24&page=${index + 2}`, { next: { revalidate: 3600 } })
    )
  );
  return [first, ...rest].flatMap((page) => page.services.map(({ _id, slug, updatedAt }) => ({ _id, slug, updatedAt })));
}

export async function fetchServiceReviews(id: string): Promise<ServiceReviewsResult> {
  try {
    const data = await getJson<{
      success: boolean;
      totalReviews: number;
      averageRating: number;
      reviews: Array<{ customerName: string; rating: number; comment?: string; createdAt: string }>;
    }>(`/services/${id}/reviews`, { next: { revalidate: 60 } });
    return {
      totalReviews: data.totalReviews ?? 0,
      averageRating: data.averageRating ?? 0,
      reviews: data.reviews ?? [],
    };
  } catch {
    return { totalReviews: 0, averageRating: 0, reviews: [] };
  }
}

export async function fetchRelatedServices(category: string, excludeId: string, limit = 4): Promise<Service[]> {
  try {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    params.set("limit", String(limit + 1));
    const data = await getJson<{ success: boolean; services: Service[] }>(`/services?${params}`, { next: { revalidate: 120 } });
    return (data.services || []).filter((s) => s._id !== excludeId).slice(0, limit);
  } catch {
    return [];
  }
}
