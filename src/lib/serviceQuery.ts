export interface FilterOption {
  value: string;
  label: string;
  icon?: string;
  serviceCount?: number;
}

export interface ServiceModeOption extends FilterOption {
  phrase: string;
}

export interface ServiceFilterOptions {
  categories: FilterOption[];
  serviceModes: ServiceModeOption[];
  sortOptions: FilterOption[];
  defaultSort: string;
  pageSize: number;
  maxPageSize: number;
  maxSearchLength: number;
}

export interface ServiceQuery {
  search: string;
  category: string | null;
  serviceMode: string | null;
  sort: string;
  page: number;
}

type RawParams = Record<string, string | string[] | undefined> | URLSearchParams;

function readParam(params: RawParams, key: string) {
  const value = params instanceof URLSearchParams ? params.get(key) : params[key];
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

function pickKnown<T extends FilterOption>(options: T[], value: string) {
  return options.find((option) => option.value === value) ?? null;
}

export function parseServiceQuery(params: RawParams, options: ServiceFilterOptions): ServiceQuery {
  const page = Number.parseInt(readParam(params, "page"), 10);
  return {
    search: readParam(params, "search"),
    category: pickKnown(options.categories, readParam(params, "category"))?.value ?? null,
    serviceMode: pickKnown(options.serviceModes, readParam(params, "serviceMode"))?.value ?? null,
    sort: pickKnown(options.sortOptions, readParam(params, "sort"))?.value ?? options.defaultSort,
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

export function serviceQueryToParams(query: ServiceQuery, options: ServiceFilterOptions) {
  const params = new URLSearchParams();
  if (query.search) params.set("search", query.search);
  if (query.category) params.set("category", query.category);
  if (query.serviceMode) params.set("serviceMode", query.serviceMode);
  if (query.sort && query.sort !== options.defaultSort) params.set("sort", query.sort);
  if (query.page > 1) params.set("page", String(query.page));
  return params;
}

export function serviceQueryHref(query: ServiceQuery, options: ServiceFilterOptions, basePath = "/services") {
  const params = serviceQueryToParams(query, options).toString();
  return params ? `${basePath}?${params}` : basePath;
}

export function withQuery(query: ServiceQuery, changes: Partial<ServiceQuery>): ServiceQuery {
  const resetsPage = Object.keys(changes).some((key) => key !== "page");
  return { ...query, ...changes, page: changes.page ?? (resetsPage ? 1 : query.page) };
}

export function activeFilterCount(query: ServiceQuery) {
  return [query.search, query.category, query.serviceMode].filter(Boolean).length;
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
