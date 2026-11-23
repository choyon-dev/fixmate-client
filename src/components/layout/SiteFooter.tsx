import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { PatternStrip } from "@/components/ui/PatternStrip";
import { FooterCategories } from "@/components/layout/FooterCategories";
import { FooterColumn, footerLinkStyles } from "@/components/layout/footerParts";
import { FacebookLogo, LinkedInLogo, XLogo, YouTubeLogo } from "@/components/layout/SocialIcons";
import { contactDetails } from "@/lib/catalog";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/technicians", label: "Technicians" },
  { href: "/areas", label: "Areas" },
  { href: "/about", label: "About" },
  { href: "/sign-up?role=technician", label: "Join as a technician" },
];

const socialLinks = [
  { href: "https://x.com", label: "FixMate on X", icon: XLogo },
  { href: "https://facebook.com", label: "FixMate on Facebook", icon: FacebookLogo },
  { href: "https://linkedin.com", label: "FixMate on LinkedIn", icon: LinkedInLogo },
  { href: "https://youtube.com", label: "FixMate on YouTube", icon: YouTubeLogo },
];

const contactItem = "flex items-start gap-3 text-base text-on-deep-muted [&_svg]:mt-1 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-yellow";

export function SiteFooter() {
  return (
    <footer data-tone="deep" className="bg-deep text-on-deep">
      <PatternStrip />
      <Container className="pb-8 pt-14 sm:pt-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 flex max-w-sm flex-col gap-4 lg:col-span-1">
            <Logo tone="onDeep" />
            <p className="text-base text-on-deep-muted">
              Repair technicians for your devices and home appliances in Dhaka. See the price first, pay after the repair.
            </p>
            <ul className="flex gap-2" aria-label="Social links">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full bg-on-deep/10 text-on-deep transition-colors hover:bg-yellow hover:text-on-yellow"
                  >
                    <Icon className="size-4.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterColumn title="Explore">
            <ul className="flex flex-col">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkStyles}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterCategories />

          <div className="col-span-2 lg:col-span-1">
            <FooterColumn title="Contact">
              <ul className="flex flex-col gap-3">
                <li>
                  <a href={`mailto:${contactDetails.email}`} className={`${contactItem} rounded-control transition-colors hover:text-yellow`}>
                    <Mail aria-hidden />
                    {contactDetails.email}
                  </a>
                </li>
                <li>
                  <a href={contactDetails.phoneHref} className={`${contactItem} rounded-control tabular-nums transition-colors hover:text-yellow`}>
                    <Phone aria-hidden />
                    {contactDetails.phone}
                  </a>
                </li>
                <li className={contactItem}>
                  <MapPin aria-hidden />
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

        <div className="mt-12 border-t border-deep-line pt-6 text-small text-on-deep-muted">
          <p>© {new Date().getFullYear()} FixMate. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
