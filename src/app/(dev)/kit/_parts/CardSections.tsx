import React from "react";
import Image from "next/image";
import { ArrowRight, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardBody, CardFooter, CardMedia, CardMediaBadge, CardText, CardTitle } from "@/components/ui/Card";
import { CardGrid } from "@/components/ui/CardGrid";
import { Section, SectionHeader } from "@/components/ui/Container";
import { Price } from "@/components/ui/Price";
import { KitSection } from "./KitSection";

const photo = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80";

export function CardSections() {
  return (
    <>
      <KitSection id="cards" title="Cards">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardBody>
              <CardTitle>Plain card</CardTitle>
              <CardText>Static content such as a profile summary or a booking detail.</CardText>
            </CardBody>
          </Card>
          <Card variant="interactive">
            <CardBody>
              <CardTitle>Interactive card</CardTitle>
              <CardText>Lifts and turns green on hover. Used for tiles and links.</CardText>
            </CardBody>
          </Card>
          <Card variant="framed" as="article">
            <CardMedia framed>
              <Image src={photo} alt="" fill sizes="300px" />
              <CardMediaBadge>
                <Badge tone="overlay" icon={Smartphone}>
                  Smartphone
                </Badge>
              </CardMediaBadge>
            </CardMedia>
            <CardBody inset="framed">
              <CardTitle>Framed card with media</CardTitle>
              <CardFooter>
                <Price amount={75} label="Starting at" />
                <ButtonLink href="#cards" variant="secondary" size="sm">
                  View details
                </ButtonLink>
              </CardFooter>
            </CardBody>
          </Card>
          <Card variant="dashed">
            <CardBody className="justify-center">
              <ArrowRight aria-hidden className="size-6 text-brand" />
              <CardTitle>Dashed card</CardTitle>
              <CardText>For &quot;see all&quot; and add actions.</CardText>
            </CardBody>
          </Card>
        </div>
      </KitSection>

      <KitSection id="card-grid" title="Card grid">
        <p className="text-small text-muted">Grid on tablet and desktop. On phones it becomes a swipeable rail that shows a peek of the next card.</p>
        <CardGrid
          mobile="rail"
          label="Example cards"
          items={["First", "Second", "Third", "Fourth"]}
          getKey={(item) => item}
          renderItem={(item) => (
            <Card variant="interactive" fullHeight>
              <CardBody>
                <CardTitle>{item} card</CardTitle>
                <CardText>Same height as its neighbours.</CardText>
              </CardBody>
            </Card>
          )}
        />
      </KitSection>

      <KitSection id="sections" title="Section tones">
        <div className="overflow-hidden rounded-tile border-2 border-line">
          <Section className="py-10">
            <SectionHeader title="Default section" description="Plain page background for most content." />
          </Section>
          <Section tone="sunken" className="py-10">
            <SectionHeader title="Sunken section" description="Used to separate a band such as how it works." />
          </Section>
          <Section tone="deep" className="py-10">
            <SectionHeader tone="inverse" title="Deep section" description="Reserved for the hero panel and the footer." />
          </Section>
        </div>
      </KitSection>
    </>
  );
}
