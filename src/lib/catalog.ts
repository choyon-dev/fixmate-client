import {
  AirVent,
  Laptop,
  PlugZap,
  Refrigerator,
  Smartphone,
  Tv,
  WashingMachine,
  type LucideIcon,
} from "lucide-react";

export interface RepairCategory {
  value: string;
  label: string;
  icon: LucideIcon;
}

export const repairCategories: RepairCategory[] = [
  { value: "Smartphone", label: "Smartphone", icon: Smartphone },
  { value: "Laptop & PC", label: "Laptop & PC", icon: Laptop },
  { value: "AC", label: "Air conditioner", icon: AirVent },
  { value: "Refrigerator", label: "Refrigerator", icon: Refrigerator },
  { value: "TV", label: "TV", icon: Tv },
  { value: "Washing Machine", label: "Washing machine", icon: WashingMachine },
  { value: "Electrical", label: "Electrical", icon: PlugZap },
];

export function categoryHref(value: string) {
  return `/services?category=${encodeURIComponent(value)}`;
}

export function categoryFor(value: string) {
  return repairCategories.find((category) => category.value === value);
}

export const contactDetails = {
  email: "support@fixmate.io",
  phone: "+880 1700-000000",
  phoneHref: "tel:+8801700000000",
  address: ["House 12, Road 5", "Dhanmondi, Dhaka 1205"],
};
