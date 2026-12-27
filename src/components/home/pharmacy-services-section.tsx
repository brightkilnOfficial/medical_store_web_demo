import type { LucideIcon } from "lucide-react";
import { FileText, Info, RefreshCw, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

interface PharmacyService {
  icon: LucideIcon;
  title: string;
  description: string;
  status: string;
}

const SERVICE_STATUS = "Details pending verification";

const PHARMACY_SERVICES: readonly PharmacyService[] = [
  {
    icon: FileText,
    title: "Prescription Enquiries",
    description:
      "Prescription-related medicine enquiries can be discussed with the pharmacy once verified contact details are available.",
    status: SERVICE_STATUS,
  },
  {
    icon: Truck,
    title: "Pickup & Delivery",
    description:
      "Pickup and delivery arrangements will be displayed after the pharmacy confirms its available services and coverage.",
    status: SERVICE_STATUS,
  },
  {
    icon: RefreshCw,
    title: "Refill Assistance",
    description:
      "Ask the pharmacy about refill assistance once the relevant contact and service information is verified.",
    status: SERVICE_STATUS,
  },
];

const SERVICE_DISCLOSURE =
  "Service information is illustrative. Please verify availability and arrangements directly with the pharmacy.";

/** Informational service cards; no availability, delivery or refill claims. */
export function PharmacyServicesSection() {
  return (
    <section
      aria-labelledby="pharmacy-services-heading"
      className="border-t border-border bg-background py-14 sm:py-20"
    >
      <Container>
        <SectionHeading
          as="h2"
          id="pharmacy-services-heading"
          align="center"
          title="Pharmacy Services"
          description="Learn which pharmacy services will be published after the store confirms its details."
          className="mx-auto"
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {PHARMACY_SERVICES.map(({ icon: Icon, title, description, status }) => (
            <Card
              key={title}
              as="article"
              padding="md"
              className="flex h-full flex-col"
            >
              <span
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary"
                aria-hidden="true"
              >
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>

              <CardTitle className="mt-4 text-base sm:text-lg">{title}</CardTitle>
              <CardDescription className="mt-2">{description}</CardDescription>

              <div className="mt-auto border-t border-border pt-4">
                <Badge variant="neutral" size="sm">
                  {status}
                </Badge>
              </div>
            </Card>
          ))}
        </div>

        <p className="mt-8 flex items-start gap-2 border-t border-border pt-6 text-xs leading-relaxed text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{SERVICE_DISCLOSURE}</span>
        </p>
      </Container>
    </section>
  );
}
