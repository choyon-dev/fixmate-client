import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/layout/Wordmark";
import { FacebookLogo, LinkedInLogo, XLogo, YouTubeLogo } from "@/components/layout/SocialIcons";
import { categoryHref, contactDetails, repairCategories } from "@/lib/catalog";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/sign-up?role=technician", label: "Join as a technician" },
];

const socialLinks = [
  { href: "https://x.com", label: "FixMate on X", icon: XLogo },
  { href: "https://facebook.com", label: "FixMate on Facebook", icon: FacebookLogo },
  { href: "https://linkedin.com", label: "FixMate on LinkedIn", icon: LinkedInLogo },
  { href: "https://youtube.com", label: "FixMate on YouTube", icon: YouTubeLogo },
];

const linkStyles =
  "inline-flex min-h-8 items-center rounded-control text-small text-on-deep-muted transition-colors hover:text-on-deep";

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-small font-semibold text-on-deep">{title}</h2>
      {children}
    </div>
  );
}

export function PublicFooter() {
  return (
    <footer className="bg-deep text-on-deep [--action:var(--on-deep)]">
      <Container className="pb-8 pt-16 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="col-span-2 flex max-w-sm flex-col gap-4 lg:col-span-4">
            <Wordmark tone="deep" />
            <p className="text-body text-on-deep-muted">
              Verified technicians for your devices and home appliances in Dhaka. See the price first, pay after
              the repair.
            </p>
            <ul className="-ml-3 flex gap-1" aria-label="Social links">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-11 items-center justify-center rounded-control text-on-deep-muted transition-colors hover:bg-deep-line hover:text-on-deep"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <FooterColumn title="Explore">
              <ul className="flex flex-col gap-1">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkStyles}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          </div>

          <div className="lg:col-span-3">
            <FooterColumn title="Repair categories">
              <ul className="flex flex-col gap-1">
                {repairCategories.map((category) => (
                  <li key={category.value}>
                    <Link href={categoryHref(category.value)} className={linkStyles}>
                      {category.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <FooterColumn title="Contact">
              <ul className="flex flex-col gap-3 text-small text-on-deep-muted">
                <li>
                  <a href={`mailto:${contactDetails.email}`} className="group inline-flex items-center gap-3 rounded-control transition-colors hover:text-on-deep">
                    <Mail aria-hidden className="size-4 shrink-0" />
                    {contactDetails.email}
                  </a>
                </li>
                <li>
                  <a href={contactDetails.phoneHref} className="inline-flex items-center gap-3 rounded-control tabular-nums transition-colors hover:text-on-deep">
                    <Phone aria-hidden className="size-4 shrink-0" />
                    {contactDetails.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0" />
                  <address className="not-italic">
                    {contactDetails.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </li>
              </ul>
            </FooterColumn>
          </div>
        </div>

        <div className="mt-14 border-t border-deep-line pt-6 text-small text-on-deep-muted">
          <p>© {new Date().getFullYear()} FixMate. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
