import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronRight, RefreshCw, Sparkles, Tag } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { JsonLd } from "@/components/patterns/JsonLd";
import { ServiceBrowser } from "@/components/patterns/ServiceBrowser";
import { ServiceResults } from "@/components/patterns/ServiceResults";
import { fetchCategoryBySlug, fetchServiceFilters, fetchServiceList, type ServiceListResult } from "@/lib/serverApi";
import { categoryPageHref, parseServiceQuery } from "@/lib/serviceQuery";
import { CategoryIcon } from "@/lib/icons";

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const category = await fetchCategoryBySlug(slug);
  if (!category) return { title: "Category not found | FixMate" };
  const heroImage = category.featureImage || category.defaultImage;
  return {
    title: `${category.label} repair in Dhaka | FixMate`,
    description: category.description,
    alternates: { canonical: `/categories/${category.slug}` },
    openGraph: {
      title: `${category.label} repair | FixMate`,
      description: category.description,
      images: heroImage ? [{ url: heroImage }] : [],
    },
  };
}

export default async function CategoryPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const { slug } = await params;
  const [category, options] = await Promise.all([fetchCategoryBySlug(slug), fetchServiceFilters()]);
  if (!category) notFound();

  const query = { ...parseServiceQuery(await searchParams, options), category: category.value };
  const currentHref = categoryPageHref(query, options);

  let list: ServiceListResult | null = null;
  try {
    list = await fetchServiceList(query, options);
  } catch {
    list = null;
  }

  if (list && list.total > 0 && query.page > list.totalPages) {
    redirect(categoryPageHref({ ...query, page: list.totalPages }, options));
  }

  const pageHrefs = list ? Array.from({ length: list.totalPages }, (_, index) => categoryPageHref({ ...query, page: index + 1 }, options)) : [];
  const categoryHeroImage = category.featureImage || category.defaultImage;
  const serviceSlides = (list?.services ?? [])
    .filter((service) => service.image && service.image !== categoryHeroImage)
    .slice(0, 5)
    .map((service) => ({ src: service.image, alt: service.title }));
  const slides = categoryHeroImage
    ? [{ src: categoryHeroImage, alt: `${category.label} repairs` }, ...serviceSlides]
    : serviceSlides.length
    ? serviceSlides
    : [{ src: category.defaultImage, alt: category.label }];

  const heroEyebrow = (
    <div className="flex items-center gap-2">
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand [&_svg]:size-4.5">
        <CategoryIcon name={category.icon} aria-hidden />
      </span>
      <span className="text-caption font-bold uppercase tracking-wider text-brand">Repair Category</span>
    </div>
  );

  const heroBadge = (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      {category.startingPrice && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-small font-semibold text-ink shadow-xs">
          <Tag className="size-3.5 text-brand" aria-hidden />
          From ${category.startingPrice}
        </span>
      )}
      <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-small font-semibold text-brand">
        <Sparkles className="size-3.5" aria-hidden />
        {category.serviceCount} {category.serviceCount === 1 ? "repair available" : "repairs available"}
      </span>
    </div>
  );

  return (
    <section aria-label={`${category.label} repairs`} className="pb-section pt-8 sm:pt-10 lg:pt-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${category.label} repair`,
          description: category.description,
        }}
      />
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-small text-muted">
          <Link href="/" className="transition-colors hover:text-brand">
            Home
          </Link>
          <ChevronRight className="size-3.5 text-muted/60" aria-hidden />
          <Link href="/services" className="transition-colors hover:text-brand">
            Services
          </Link>
          <ChevronRight className="size-3.5 text-muted/60" aria-hidden />
          <span className="font-semibold text-ink" aria-current="page">
            {category.label}
          </span>
        </nav>

        <ServiceBrowser
          heroTitle={`${category.label} repair`}
          heroDescription={category.description}
          heroEyebrow={heroEyebrow}
          heroBadge={heroBadge}
          slides={slides}
          slidesLabel={`${category.label} repairs`}
          categoryRouting
          hideCategoryFilter
          query={query}
          options={options}
          total={list?.total ?? null}
        >
          {list ? (
            <ServiceResults
              services={list.services}
              page={list.currentPage}
              totalPages={list.totalPages}
              pageHrefs={pageHrefs}
              resetHref={`/categories/${category.slug}`}
            />
          ) : (
            <EmptyState
              icon={<RefreshCw />}
              title="Services could not be loaded"
              description="The service list did not respond. Check your connection and try again."
              action={<ButtonLink href={currentHref}>Try again</ButtonLink>}
            />
          )}
        </ServiceBrowser>
      </Container>
    </section>
  );
}
