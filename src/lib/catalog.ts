export function categoryHref(slug: string) {
  return `/categories/${slug}`;
}

export function technicianHref(slug: string) {
  return `/technicians/${slug}`;
}

export function areaHref(slug: string) {
  return `/areas/${slug}`;
}

export const contactDetails = {
  email: "support@fixmate.io",
  phone: "+880 1700-000000",
  phoneHref: "tel:+8801700000000",
  address: ["House 12, Road 5", "Dhanmondi, Dhaka 1205"],
};
