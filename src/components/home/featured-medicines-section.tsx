import Link from "next/link";
import { ArrowRight, Info, Pill } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FEATURED_MEDICINES } from "@/lib/featured-medicines";

const AVAILABILITY_DISCLOSURE = "Live availability not connected.";

/** Demo medicine entries linking into the existing search experience. */
export function FeaturedMedicinesSection() {
  return (
    <section
      aria-labelledby="featured-medicines-heading"
      className="bg-background py-14 sm:py-20"
    >
      <Container>
        <SectionHeading
          as="h2"
          id="featured-medicines-heading"
          align="center"
          title="Explore Medicines"
          description="Browse medicine information and search for products using their name or composition."
          className="mx-auto"
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_MEDICINES.map(({ id, name, entryType, href, demoLabel }) => (
            <Card
              key={id}
              as="article"
              padding="md"
              className="flex h-full flex-col"
            >
              <div
                className="flex h-28 items-center justify-center rounded-xl bg-secondary-soft"
                aria-hidden="true"
              >
                <Pill className="h-9 w-9 text-secondary" strokeWidth={1.5} />
              </div>

              <CardTitle className="mt-4 text-base leading-snug">{name}</CardTitle>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-muted">{entryType}</span>
                <Badge variant="neutral" size="sm">
                  {demoLabel}
                </Badge>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                {AVAILABILITY_DISCLOSURE}
              </p>

              <div className="mt-auto border-t border-border pt-4">
                <Link
                  href={href}
                  aria-label={`Search medicine ${name}`}
                  className={buttonVariants({
                    variant: "outline",
                    size: "sm",
                    fullWidth: true,
                  })}
                >
                  <span>Search medicine</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <p className="mt-8 flex items-start gap-2 border-t border-border pt-6 text-xs leading-relaxed text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Sample entries reuse demo search suggestions. Live availability and
            product details are not connected.
          </span>
        </p>
      </Container>
    </section>
  );
}
