import type { MetadataRoute } from "next";
import { fetchAreas, fetchCategories, fetchSitemapServices, fetchTechnicians } from "@/lib/serverApi";
import { siteUrl } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, technicians, services, areas] = await Promise.all([
    fetchCategories().catch(() => []),
    fetchTechnicians().catch(() => []),
    fetchSitemapServices().catch(() => []),
    fetchAreas().catch(() => []),
  ]);

  return [
    { url: `${siteUrl}/`, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/services`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/technicians`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/areas`, changeFrequency: "weekly", priority: 0.6 },
    ...areas
      .filter((area) => area.serviceCount > 0)
      .map((area) => ({ url: `${siteUrl}/areas/${area.slug}`, changeFrequency: "daily" as const, priority: 0.7 })),
    ...categories.map((category) => ({ url: `${siteUrl}/categories/${category.slug}`, changeFrequency: "daily" as const, priority: 0.8 })),
    ...technicians.map((technician) => ({
      url: `${siteUrl}/technicians/${technician.slug}`,
      lastModified: technician.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...services.map((service) => ({
      url: `${siteUrl}/services/${service.slug || service._id}`,
      lastModified: service.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
