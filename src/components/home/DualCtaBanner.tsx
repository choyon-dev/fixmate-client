import React from "react";
import Link from "next/link";
import { Wrench, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function DualCtaBanner() {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-line">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-8 sm:p-10 rounded-sheet bg-sheet border border-line flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-control bg-action-soft text-action flex items-center justify-center mb-6">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-ink mb-3">
              Need a Device or Appliance Repaired?
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed mb-6">
              Don&apos;t let broken hardware halt your routine. Connect with top-rated local pros, view
              transparent upfront pricing, and book online in 60 seconds.
            </p>
          </div>
          <Link href="/services">
            <Button variant="primary" size="md" className="gap-2">
              <span>Browse All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="p-8 sm:p-10 rounded-sheet bg-[#111B18] text-white border border-[#223129] flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-control bg-[#176B48] text-white flex items-center justify-center mb-6">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
              Are You a Certified Repair Technician?
            </h3>
            <p className="text-xs sm:text-sm text-[#A5B7AC] leading-relaxed mb-6">
              Join the FixMate specialist network. Expand your client base, manage bookings with our
              dedicated technician portal, and receive prompt direct payouts.
            </p>
          </div>
          <Link href="/sign-up?role=technician">
            <Button
              variant="outline"
              size="md"
              className="gap-2 text-white border-white/20 hover:bg-white/10"
            >
              <span>Join as a Technician</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
