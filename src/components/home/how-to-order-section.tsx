import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, FileText, Info, Search, Store } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ROUTES } from "@/lib/constants";

interface OrderStep {
  number: number;
  icon: LucideIcon;
  title: string;
  description: string;
  footerNote?: string;
  action?: { label: string; href: string; ariaLabel: string };
}

const ORDER_STEPS: readonly OrderStep[] = [
  {
    number: 1,
    icon: Search,
    title: "Search Medicine",
    description: "Search by medicine name, brand name or salt composition.",
    action: {
      label: "Go to medicine search",
      href: ROUTES.medicines,
      ariaLabel: "Go to medicine search",
    },
  },
  {
    number: 2,
    icon: FileText,
    title: "Review Information",
    description:
      "Review the available medicine information and any prescription-related guidance.",
    footerNote: "Read-only demo guidance; live stock and pricing are not connected.",
  },
  {
    number: 3,
    icon: Store,
    title: "Connect With Pharmacy",
    description: "Contact the pharmacy once its verified contact details are available.",
    action: {
      label: "View store profile",
      href: ROUTES.storeProfile,
      ariaLabel: "View store profile",
    },
  },
];

/** Three-step informational guide linking only to existing public routes. */
export function HowToOrderSection() {
  return (
    <section
      aria-labelledby="how-to-order-heading"
      className="bg-background py-14 sm:py-20"
    >
      <Container>
        <SectionHeading
          as="h2"
          id="how-to-order-heading"
          align="center"
          title="How to Connect With Your Pharmacy"
          description="Find the medicine information you need and learn how to connect with your local pharmacy."
          className="mx-auto"
        />

        <ol className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-3">
          {ORDER_STEPS.map(({ number, icon: Icon, title, description, footerNote, action }) => (
            <li key={number} className="flex">
              <Card as="article" padding="md" className="flex h-full w-full flex-col">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <Badge variant="neutral" size="sm">
                    Step {number}
                  </Badge>
                </div>

                <CardTitle className="mt-4 text-base sm:text-lg">{title}</CardTitle>
                <CardDescription className="mt-2">{description}</CardDescription>

                <div className="mt-auto flex min-h-11 items-center border-t border-border pt-4">
                  {action ? (
                    <Link
                      href={action.href}
                      aria-label={action.ariaLabel}
                      className={buttonVariants({
                        variant: "outline",
                        size: "sm",
                        fullWidth: true,
                      })}
                    >
                      <span>{action.label}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  ) : (
                    <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{footerNote}</span>
                    </p>
                  )}
                </div>
              </Card>
            </li>
          ))}
        </ol>

        <p className="mt-8 border-t border-border pt-6 text-xs leading-relaxed text-muted">
          No ordering, prescription submission, or live pharmacy contact is available
          in this demo.
        </p>
      </Container>
    </section>
  );
}
