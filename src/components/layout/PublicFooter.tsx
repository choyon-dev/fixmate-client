import React from "react";
import Link from "next/link";
import { Wrench, ShieldCheck, Clock, MapPin } from "lucide-react";

export function PublicFooter() {
  const serviceCategories = [
    "Smartphone & Tablet Repair",
    "Laptop & Computer Diagnostics",
    "Home Appliance Maintenance",
    "Smart TV & Audio Systems",
    "Gaming Console Servicing",
    "Smart Home Device Setup",
    "HVAC & Cooling Systems",
  ];

  const platformLinks = [
    { href: "/services", label: "Browse Services" },
    { href: "/about", label: "How FixMate Works" },
    { href: "/about", label: "Quality Warranty" },
    { href: "/about", label: "Verified Technicians" },
  ];

  const companyLinks = [
    { href: "/about", label: "About Us" },
    { href: "/about", label: "Security & Trust" },
    { href: "/about", label: "Terms of Service" },
    { href: "/about", label: "Help & Support" },
  ];

  return (
    <footer className="w-full bg-[#0A1310] text-[#A5B7AC] border-t border-[#1C2C24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-control bg-[#176B48] text-white flex items-center justify-center">
                <Wrench className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">FixMate</span>
            </Link>

            <p className="text-sm text-[#A5B7AC] leading-relaxed max-w-sm">
              FixMate is the on-demand repair marketplace connecting residential and commercial
              clients with certified, insured technicians for transparent, fast, and guaranteed
              repairs.
            </p>

            <div className="flex flex-col gap-2 pt-2 text-xs text-[#83978B]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#9BE5B5]" />
                <span>100% Verified and Background-Checked Technicians</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#9BE5B5]" />
                <span>Real-Time Repair Milestones and Tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#9BE5B5]" />
                <span>Onsite, Workshop, and Remote Service Modes</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold text-white tracking-wider uppercase">
              Repair Categories
            </h4>
            <ul className="flex flex-col gap-2 text-sm">
              {serviceCategories.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/services?category=${encodeURIComponent(cat)}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold text-white tracking-wider uppercase">
              Platform
            </h4>
            <ul className="flex flex-col gap-2 text-sm">
              {platformLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold text-white tracking-wider uppercase">
              Company
            </h4>
            <ul className="flex flex-col gap-2 text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1C2C24] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#687D71]">
          <p>© {new Date().getFullYear()} FixMate Marketplace Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              System Diagnostics
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
