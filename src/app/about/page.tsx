import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  HelpCircle,
  PhoneCall,
  Search,
  ShieldCheck,
  Star,
  Users,
  Wrench,
} from "lucide-react";
import { Container, PageHeader } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "About & How It Works | FixMate",
  description:
    "Learn about FixMate's on-demand home appliance and electronics repair marketplace, our verified technician standards, and pay-after-service model.",
};

const STEPS = [
  {
    step: "01",
    title: "Browse & Select Service",
    description:
      "Explore transparent repair catalogs across refrigerators, ACs, smartphones, televisions, and washing machines with upfront base pricing.",
    icon: Search,
  },
  {
    step: "02",
    title: "Submit Contextual Request",
    description:
      "Specify your problem details, device symptoms, service address, and preferred time slot. No upfront payment required.",
    icon: FileText,
  },
  {
    step: "03",
    title: "Certified Technician Dispatched",
    description:
      "A background-checked local specialist accepts the job, inspects your appliance, and carries out the repair using professional diagnostics.",
    icon: Wrench,
  },
  {
    step: "04",
    title: "Pay Only After Completion",
    description:
      "Verify the repair in person before paying. Settle the final invoice safely through Stripe checkout and download your tax receipt.",
    icon: CreditCard,
  },
];

const TRUST_PILLARS = [
  {
    title: "100% Background-Checked Technicians",
    description:
      "Every specialist undergoes skill verification, identity checks, and peer review before listing services on our network.",
    icon: ShieldCheck,
  },
  {
    title: "Pay-After-Service Guarantee",
    description:
      "Never risk paying in advance. Invoices are unlocked only after your technician completes the job and you inspect the result.",
    icon: CheckCircle2,
  },
  {
    title: "30-Day Workmanship Warranty",
    description:
      "All completed repair jobs are backed by our 30-day rework warranty. If issues recur, we dispatch a technician at zero added charge.",
    icon: Clock,
  },
  {
    title: "Real Customer Reviews & Ratings",
    description:
      "Unbiased feedback from confirmed customers ensures high service standards and rewards top-performing technicians.",
    icon: Star,
  },
];

const FAQS = [
  {
    q: "How does FixMate ensure fair repair pricing?",
    a: "Every listing shows a transparent base diagnosis price. For complex issues requiring spare parts, the technician provides a clear itemized final quote directly in the app before job completion.",
  },
  {
    q: "Can I cancel a repair request?",
    a: "Yes. Customers can freely cancel any request while its status remains 'Requested' with zero cancellation fees or penalties.",
  },
  {
    q: "What payment methods are supported?",
    a: "We support all major credit cards, debit cards, and Stripe checkout methods. Transactions are encrypted end-to-end.",
  },
  {
    q: "How do I become a verified FixMate technician?",
    a: "Register on our platform choosing the 'Technician' role, complete your profile with coverage areas and credentials, and submit your service listings for admin review.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main id="main" className="flex-1">
        <section className="border-b border-border bg-surface py-16 sm:py-24">
          <Container className="flex flex-col items-center text-center max-w-3xl">
            <Badge tone="brand" size="md" className="mb-4">
              Our Mission
            </Badge>
            <h1 className="font-head text-h1 sm:text-display font-bold text-ink tracking-tight">
              Reliable Appliance Repairs. Zero Blind Trust.
            </h1>
            <p className="mt-4 text-body sm:text-h3 text-muted leading-relaxed">
              FixMate was created to solve the lack of accountability in home electronics repair. We connect homeowners and businesses with background-checked specialists through a transparent, stage-tracked workflow.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink href="/services" size="lg">
                Browse Repair Services
              </ButtonLink>
              <ButtonLink href="/sign-up?role=technician" variant="secondary" size="lg">
                Join as Technician
              </ButtonLink>
            </div>
          </Container>
        </section>

        <section id="how-it-works" className="py-16 sm:py-20 border-b border-border bg-canvas">
          <Container>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Badge tone="neutral" size="md" className="mb-3">
                Workflow
              </Badge>
              <h2 className="font-head text-h2 font-bold text-ink">
                How FixMate Works
              </h2>
              <p className="mt-2 text-body text-muted">
                From initial symptom to final payment, every step is visible and tracked in your dashboard.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.step}
                    className="flex flex-col rounded-2xl border border-border bg-surface p-6 shadow-xs relative overflow-hidden"
                  >
                    <span className="font-mono text-caption font-bold text-muted mb-4">
                      STEP {step.step}
                    </span>
                    <div className="grid size-12 place-items-center rounded-xl bg-brand-soft text-brand mb-4">
                      <Icon className="size-6" />
                    </div>
                    <h3 className="font-head text-h3 font-bold text-ink mb-2">
                      {step.title}
                    </h3>
                    <p className="text-small text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Container>
        </section>

        <section className="py-16 sm:py-20 border-b border-border bg-surface">
          <Container>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Badge tone="neutral" size="md" className="mb-3">
                Quality Standards
              </Badge>
              <h2 className="font-head text-h2 font-bold text-ink">
                Engineered for Customer Confidence
              </h2>
              <p className="mt-2 text-body text-muted">
                Our platform enforces verification gates at every step of technician onboarding and service fulfillment.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {TRUST_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 rounded-2xl border border-border bg-canvas p-6"
                  >
                    <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-ink text-body mb-1">
                        {pillar.title}
                      </h3>
                      <p className="text-small text-muted leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Container>
        </section>

        <section className="py-16 sm:py-20 bg-canvas">
          <Container className="max-w-3xl">
            <div className="text-center mb-10">
              <Badge tone="neutral" size="md" className="mb-3">
                FAQ
              </Badge>
              <h2 className="font-head text-h2 font-bold text-ink">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              {FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-border bg-surface p-6 shadow-xs"
                >
                  <h3 className="font-semibold text-ink text-body mb-2 flex items-center gap-2">
                    <HelpCircle className="size-4 text-brand shrink-0" />
                    {faq.q}
                  </h3>
                  <p className="text-small text-muted leading-relaxed pl-6">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-brand/20 bg-brand-soft/40 p-8 text-center flex flex-col items-center">
              <h3 className="font-head text-h3 font-bold text-ink mb-2">
                Need Help with a Repair Right Now?
              </h3>
              <p className="text-small text-muted max-w-md mb-6">
                Explore our catalog of certified appliance technicians available for home visit and shop drop-off servicing.
              </p>
              <ButtonLink href="/services" size="md">
                Find a Technician
              </ButtonLink>
            </div>
          </Container>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
