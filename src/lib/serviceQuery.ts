export interface FilterOption {
  value: string;
  label: string;
  slug?: string;
  description?: string;
  icon?: string;
  defaultImage?: string;
  serviceCount?: number;
}

export interface ServiceModeOption extends FilterOption {
  phrase: string;
}

export interface RatingOption extends FilterOption {
  min: number;
}

export interface ServiceFilterOptions {
  categories: FilterOption[];
  serviceModes: ServiceModeOption[];
  areas: FilterOption[];
  durations: FilterOption[];
  ratings: RatingOption[];
  priceRange: { min: number; max: number };
  sortOptions: FilterOption[];
  defaultSort: string;
  pageSize: number;
  maxPageSize: number;
  maxSearchLength: number;
  weekdays: Array<{ value: number; label: string; short: string }>;
  hourOptions: Array<{ value: number; label: string }>;
}

export interface ServiceQuery {
  search: string;
  category: string | null;
  serviceMode: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  areas: string[];
  durations: string[];
  minRating: string | null;
  sort: string;
  page: number;
}

type RawParams = Record<string, string | string[] | undefined> | URLSearchParams;

function readAll(params: RawParams, key: string): string[] {
  const value = params instanceof URLSearchParams ? params.getAll(key) : params[key];
  const list = Array.isArray(value) ? value : value === undefined ? [] : [value];
  return list.map((item) => item.trim()).filter(Boolean);
}

function readParam(params: RawParams, key: string) {
  return readAll(params, key)[0] ?? "";
}

function pickKnown<T extends FilterOption>(options: T[], value: string) {
  return options.find((option) => option.value === value) ?? null;
}

function readPrice(params: RawParams, key: string) {
  const raw = readParam(params, key);
  if (raw === "") return null;
  const value = Number(raw);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

function knownValues(options: FilterOption[], values: string[]) {
  return [...new Set(values)].filter((value) => pickKnown(options, value));
}

export function parseServiceQuery(params: RawParams, options: ServiceFilterOptions): ServiceQuery {
  const page = Number.parseInt(readParam(params, "page"), 10);
  let minPrice = readPrice(params, "minPrice");
  let maxPrice = readPrice(params, "maxPrice");
  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) [minPrice, maxPrice] = [maxPrice, minPrice];
  if (minPrice !== null && minPrice <= options.priceRange.min) minPrice = null;
  if (maxPrice !== null && maxPrice >= options.priceRange.max) maxPrice = null;

  return {
    search: readParam(params, "search").slice(0, options.maxSearchLength),
    category: pickKnown(options.categories, readParam(params, "category"))?.value ?? null,
    serviceMode: pickKnown(options.serviceModes, readParam(params, "serviceMode"))?.value ?? null,
    minPrice,
    maxPrice,
    areas: knownValues(options.areas, readAll(params, "area")),
    durations: knownValues(options.durations, readAll(params, "duration")),
    minRating: pickKnown(options.ratings, readParam(params, "minRating"))?.value ?? null,
    sort: pickKnown(options.sortOptions, readParam(params, "sort"))?.value ?? options.defaultSort,
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

export function serviceQueryToParams(query: ServiceQuery, options: ServiceFilterOptions, includePaging = true) {
  const params = new URLSearchParams();
  if (query.search) params.set("search", query.search);
  if (query.category) params.set("category", query.category);
  if (query.serviceMode) params.set("serviceMode", query.serviceMode);
  if (query.minPrice !== null) params.set("minPrice", String(query.minPrice));
  if (query.maxPrice !== null) params.set("maxPrice", String(query.maxPrice));
  query.areas.forEach((area) => params.append("area", area));
  query.durations.forEach((duration) => params.append("duration", duration));
  if (query.minRating) params.set("minRating", query.minRating);
  if (query.sort && query.sort !== options.defaultSort) params.set("sort", query.sort);
  if (includePaging && query.page > 1) params.set("page", String(query.page));
  return params;
}

export function serviceQueryHref(query: ServiceQuery, options: ServiceFilterOptions, basePath = "/services") {
  const params = serviceQueryToParams(query, options).toString();
  return params ? `${basePath}?${params}` : basePath;
}

export function categoryPageHref(query: ServiceQuery, options: ServiceFilterOptions) {
  const category = query.category ? pickKnown(options.categories, query.category) : null;
  if (!category?.slug) return serviceQueryHref(query, options);
  return serviceQueryHref({ ...query, category: null }, options, `/categories/${category.slug}`);
}

export function withQuery(query: ServiceQuery, changes: Partial<ServiceQuery>): ServiceQuery {
  const resetsPage = Object.keys(changes).some((key) => key !== "page");
  return { ...query, ...changes, page: changes.page ?? (resetsPage ? 1 : query.page) };
}

export const clearedFilters: Partial<ServiceQuery> = {
  search: "",
  category: null,
  serviceMode: null,
  minPrice: null,
  maxPrice: null,
  areas: [],
  durations: [],
  minRating: null,
};

export const clearedPanelFilters: Partial<ServiceQuery> = {
  category: null,
  minPrice: null,
  maxPrice: null,
  areas: [],
  durations: [],
  minRating: null,
};

export function panelFilterCount(query: ServiceQuery) {
  return (
    (query.category ? 1 : 0) +
    (query.minPrice !== null || query.maxPrice !== null ? 1 : 0) +
    query.areas.length +
    query.durations.length +
    (query.minRating ? 1 : 0)
  );
}

export function hasAnyFilter(query: ServiceQuery) {
  return Boolean(query.search || query.serviceMode) || panelFilterCount(query) > 0;
}

export function serviceQueryTitle(query: ServiceQuery, options: ServiceFilterOptions) {
  const category = query.category ? pickKnown(options.categories, query.category) : null;
  const mode = query.serviceMode ? pickKnown(options.serviceModes, query.serviceMode) : null;
  const subject = category ? `${category.label} repairs` : query.search ? "Repairs" : "All repairs";
  const parts = [subject];
  if (mode) parts.push(mode.phrase);
  if (query.search) parts.push(`matching “${query.search}”`);
  return parts.join(" ");
}

export function labelFor(options: FilterOption[], value: string | null) {
  return value ? (pickKnown(options, value)?.label ?? value) : null;
}

export function formatPriceRange(query: ServiceQuery, options: ServiceFilterOptions, format: (value: number) => string) {
  if (query.minPrice === null && query.maxPrice === null) return null;
  return `${format(query.minPrice ?? options.priceRange.min)}–${format(query.maxPrice ?? options.priceRange.max)}`;
}
