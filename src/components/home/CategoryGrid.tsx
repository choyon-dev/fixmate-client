import React from "react";
import Link from "next/link";
import {
  Smartphone,
  Laptop,
  Wind,
  Snowflake,
  Tv,
  RefreshCw,
  Zap,
  ArrowRight,
  Clock,
} from "lucide-react";

export function CategoryGrid() {
  const categories = [
    {
      id: "Smartphone",
      name: "Smartphone & Tablet",
      description: "OLED displays, battery replacement, charging port rework, and water recovery.",
      startingPrice: 45,
      estimatedTime: "1-2 hours",
      icon: Smartphone,
      link: "/services?category=Smartphone",
    },
    {
      id: "Laptop & PC",
      name: "Laptop & Computer",
      description: "Chip-level motherboard repair, liquid damage restoration, thermal cleaning, and SSD upgrades.",
      startingPrice: 65,
      estimatedTime: "2-4 hours",
      icon: Laptop,
      link: "/services?category=Laptop+%26+PC",
    },
    {
      id: "AC",
      name: "Air Conditioning",
      description: "Master cleaning, gas recharge, cooling efficiency check, and compressor capacitor diagnostics.",
      startingPrice: 50,
      estimatedTime: "1-2 hours",
      icon: Wind,
      link: "/services?category=AC",
    },
    {
      id: "Refrigerator",
      name: "Refrigerator & Freezer",
      description: "Inverter compressor troubleshooting, cooling coils, thermostat calibration, and gas leak sealing.",
      startingPrice: 60,
      estimatedTime: "Same-day",
      icon: Snowflake,
      link: "/services?category=Refrigerator",
    },
    {
      id: "TV",
      name: "Television & Audio",
      description: "4K and OLED panel diagnostics, backlight bar replacement, logic boards, and sound repair.",
      startingPrice: 55,
      estimatedTime: "2-3 hours",
      icon: Tv,
      link: "/services?category=TV",
    },
    {
      id: "Washing Machine",
      name: "Washing Machine",
      description: "Drainage pump replacement, motor carbon brushes, drum bearing alignment, and board error clearing.",
      startingPrice: 50,
      estimatedTime: "2-3 hours",
      icon: RefreshCw,
      link: "/services?category=Washing+Machine",
    },
    {
      id: "Electrical",
      name: "Electrical & Power",
      description: "Circuit breaker diagnostics, short-circuit troubleshooting, voltage stabilizer repairs, and rewiring.",
      startingPrice: 40,
      estimatedTime: "1-2 hours",
      icon: Zap,
      link: "/services?category=Electrical",
    },
  ];

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-[var(--primary)] uppercase tracking-wider">
            Specialized Categories
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Explore Dedicated Repair Departments
          </h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-xl">
            Every technician in our network is specialized and certified in their specific category.
            Select your device type to view available services.
          </p>
        </div>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)] hover:underline"
        >
          <span>View all categories</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <Link
              key={cat.id}
              href={cat.link}
              className="group p-5 rounded-[12px] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--primary)]/50 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-[8px] bg-[var(--primary-subtle)] text-[var(--primary)] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors mb-1.5">
                  {cat.name}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed mb-4">
                  {cat.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-[var(--text-secondary)]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{cat.estimatedTime}</span>
                </div>
                <span className="font-semibold text-[var(--text-primary)] tabular-nums">
                  From ${cat.startingPrice}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
