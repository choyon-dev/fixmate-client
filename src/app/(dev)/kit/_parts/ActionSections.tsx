import React from "react";
import { ArrowRight, Heart, LayoutGrid, Plus, Search, Smartphone, Tv } from "lucide-react";
import { Button, ButtonLink, IconButton } from "@/components/ui/Button";
import { Badge, RoleBadge, StatusBadge, type JobStatus } from "@/components/ui/Badge";
import { Chip, ChipLink } from "@/components/ui/Chip";
import { Avatar } from "@/components/ui/Avatar";
import { Rating } from "@/components/ui/Rating";
import { Price } from "@/components/ui/Price";
import { Logo } from "@/components/ui/Logo";
import { PatternStrip } from "@/components/ui/PatternStrip";
import { TextLink } from "@/components/ui/TextLink";
import { NavItem } from "@/components/ui/NavItem";
import { KitRow, KitSection } from "./KitSection";

const statuses: JobStatus[] = ["requested", "accepted", "in-progress", "completed", "rejected", "cancelled", "paid", "unpaid", "pending", "approved"];

export function ActionSections() {
  return (
    <>
      <KitSection id="buttons" title="Buttons">
        <KitRow label="Variants">
          <Button>Book repair</Button>
          <Button variant="secondary">View details</Button>
          <Button variant="ghost">Sign in</Button>
          <Button variant="dark">Join as a technician</Button>
          <Button variant="danger">Cancel booking</Button>
        </KitRow>
        <KitRow label="Sizes and shape">
          <Button size="sm">Small</Button>
          <Button>Medium</Button>
          <Button size="lg">Large</Button>
          <Button shape="pill">Pill</Button>
          <Button variant="secondary" size="sm" leftIcon={<Plus aria-hidden className="size-4" />}>
            Add service
          </Button>
          <ButtonLink href="#buttons" variant="secondary" rightIcon={<ArrowRight aria-hidden className="size-4" />}>
            Link styled as button
          </ButtonLink>
          <TextLink href="#buttons">View all services</TextLink>
        </KitRow>
        <KitRow label="States: loading, disabled">
          <Button isLoading>Paying</Button>
          <Button disabled>Pay now</Button>
          <Button variant="secondary" isLoading>
            Saving
          </Button>
          <Button variant="secondary" disabled>
            Edit
          </Button>
        </KitRow>
        <KitRow label="Icon buttons: ghost, outline, solid">
          <IconButton label="Search" icon={<Search aria-hidden />} />
          <IconButton label="Save" variant="outline" icon={<Heart aria-hidden />} />
          <IconButton label="Add" variant="solid" icon={<Plus aria-hidden />} />
          <IconButton label="Search small" size="sm" icon={<Search aria-hidden />} />
          <IconButton label="Search large" size="lg" variant="outline" icon={<Search aria-hidden />} />
        </KitRow>
        <div data-tone="deep" className="flex flex-wrap items-center gap-3 rounded-tile bg-deep p-6">
          <Button variant="inverse">Inverse on deep</Button>
          <IconButton label="Pause" variant="inverse" icon={<Plus aria-hidden />} />
          <Price amount={110} label="Starting at" tone="inverse" />
        </div>
      </KitSection>

      <KitSection id="nav-items" title="Navigation items">
        <KitRow label="Header size: active and default">
          <NavItem href="#nav-items" active>
            Home
          </NavItem>
          <NavItem href="#nav-items">Services</NavItem>
          <NavItem href="#nav-items">How it works</NavItem>
        </KitRow>
        <div className="flex max-w-sm flex-col gap-1">
          <p className="text-small font-semibold text-muted">Menu size, used in the phone menu and dashboard</p>
          <NavItem href="#nav-items" size="lg" active>
            Home
          </NavItem>
          <NavItem href="#nav-items" size="lg">
            Services
          </NavItem>
        </div>
      </KitSection>

      <KitSection id="badges" title="Badges">
        <KitRow label="Booking, payment and approval status">
          {statuses.map((status) => (
            <StatusBadge key={status} status={status} />
          ))}
        </KitRow>
        <KitRow label="Tones and small size">
          <Badge tone="brand">Brand</Badge>
          <Badge tone="new">New</Badge>
          <Badge tone="neutral" size="sm">
            Small neutral
          </Badge>
          <RoleBadge role="customer" />
          <RoleBadge role="technician" />
          <RoleBadge role="admin" />
          <span className="rounded-control bg-deep p-2">
            <Badge tone="overlay" icon={Smartphone}>
              On a photo
            </Badge>
          </span>
        </KitRow>
      </KitSection>

      <KitSection id="chips" title="Chips">
        <KitRow label="Filter chips: active, default, outlined">
          <ChipLink href="#chips" active icon={<LayoutGrid aria-hidden />}>
            All services
          </ChipLink>
          <ChipLink href="#chips" icon={<Smartphone aria-hidden />}>
            Smartphone
          </ChipLink>
          <ChipLink href="#chips" icon={<Tv aria-hidden />}>
            TV
          </ChipLink>
          <Chip outlined>Home visit</Chip>
          <Chip outlined active>
            Shop drop-off
          </Chip>
          <Chip size="sm">Small chip</Chip>
        </KitRow>
      </KitSection>

      <KitSection id="people" title="People, ratings and prices">
        <KitRow label="Avatars: initials and photo, sm to xl">
          <Avatar name="Karim Ullah" size="sm" />
          <Avatar name="Rahim Ahmed" />
          <Avatar name="Nusrat Jahan" size="lg" />
          <Avatar name="Tanvir Hasan" size="xl" />
          <Avatar
            name="Rahim Ahmed"
            size="lg"
            label="Rahim Ahmed"
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80"
          />
        </KitRow>
        <KitRow label="Ratings: reviewed and new">
          <Rating value={4.8} count={12} />
          <Rating value={5} count={1} size="sm" />
          <Rating value={0} count={0} />
        </KitRow>
        <KitRow label="Prices: sizes and tones">
          <Price amount={75} label="Starting at" />
          <Price amount={1250} size="lg" tone="ink" />
          <Price amount={35.5} size="sm" />
        </KitRow>
      </KitSection>

      <KitSection id="brand" title="Brand">
        <KitRow>
          <Logo href="#brand" />
          <Logo href="#brand" size="sm" />
          <span data-tone="deep" className="rounded-control bg-deep p-4">
            <Logo href="#brand" tone="onDeep" />
          </span>
        </KitRow>
        <KitRow label="Rickshaw pattern strip">
          <div className="w-full overflow-hidden rounded-tile bg-deep pt-10">
            <PatternStrip />
          </div>
        </KitRow>
      </KitSection>
    </>
  );
}
