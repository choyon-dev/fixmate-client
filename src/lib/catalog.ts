export function categoryHref(value: string) {
  return `/services?category=${encodeURIComponent(value)}`;
}

export const contactDetails = {
  email: "support@fixmate.io",
  phone: "+880 1700-000000",
  phoneHref: "tel:+8801700000000",
  address: ["House 12, Road 5", "Dhanmondi, Dhaka 1205"],
};
