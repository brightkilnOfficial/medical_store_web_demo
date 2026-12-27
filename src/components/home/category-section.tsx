import Link from "next/link";
import { ArrowRight, Info, ShieldCheck } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  CATEGORY_DEMO_NOTICE,
  MEDICINE_CATEGORIES,
  PRESCRIPTION_SAFETY_NOTE,
} from "@/lib/medicine-categories";

/** Data-driven demo category browsing cards; no filtering or inventory claims. */
export function CategorySection() {
  return (
    <section aria-labelledby="category-heading" className="bg-background py-14 sm:py-20">
      <Container>
        <SectionHeading
          as="h2"
          id="category-heading"
          align="center"
          title="Explore Medicine Categories"
          description="Browse healthcare categories and explore the products relevant to your needs."
          className="mx-auto"
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {MEDICINE_CATEGORIES.map(({ slug, name, description, icon: Icon, href }) => (
            <Link
              key={slug}
              href={href}
              aria-label={`Browse ${name} category`}
              className="group block h-full rounded-card"
            >
              <Card
                padding="md"
                className="flex h-full flex-col transition-colors duration-150 group-hover:border-primary/40 group-focus-visible:border-primary/40"
              >
                <span
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary transition-colors duration-150 group-hover:bg-primary/10 group-hover:text-primary group-focus-visible:bg-primary/10 group-focus-visible:text-primary"
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>

                <CardTitle className="mt-4 text-base sm:text-lg">{name}</CardTitle>
                <CardDescription className="mt-2">{description}</CardDescription>

                <div className="mt-auto flex items-center justify-between border-t border-border pt-4 text-xs font-medium text-muted transition-colors duration-150 group-hover:text-primary group-focus-visible:text-primary">
                  <span>Browse category</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs leading-relaxed text-muted sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <p className="flex items-start gap-2">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{CATEGORY_DEMO_NOTICE}</span>
          </p>
          <p className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{PRESCRIPTION_SAFETY_NOTE}</span>
          </p>
        </div>
      </Container>
    </section>
  );
}
