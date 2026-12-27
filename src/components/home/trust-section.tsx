import type { LucideIcon } from "lucide-react";
import { FileCheck, MapPin, PackageCheck, UserRoundCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

interface TrustItem {
  icon: LucideIcon;
  title: string;
  description: string;
  status: string;
}

const TRUST_ITEMS: readonly TrustItem[] = [
  {
    icon: MapPin,
    title: "Local Pharmacy",
    description: "Store address and location details will be displayed after verification.",
    status: "Details pending",
  },
  {
    icon: UserRoundCheck,
    title: "Registered Pharmacist",
    description:
      "Pharmacist name and registration details will be displayed after verification.",
    status: "Verification pending",
  },
  {
    icon: FileCheck,
    title: "Drug Licence Details",
    description: "Applicable drug licence information will be displayed after verification.",
    status: "Verification pending",
  },
  {
    icon: PackageCheck,
    title: "Stock Information",
    description: "Live inventory updates are not connected in this demo.",
    status: "Demo information",
  },
] as const;

/** Public pharmacy information cards with honest, pending-verification status. */
export function TrustSection() {
  return (
    <section aria-labelledby="trust-heading" className="bg-background py-14 sm:py-20">
      <Container>
        <SectionHeading
          as="h2"
          id="trust-heading"
          align="center"
          title="A Pharmacy You Can Connect With"
          description="Find essential pharmacy information and understand how your local store serves you."
          className="mx-auto"
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map(({ icon: Icon, title, description, status }) => (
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
                <Badge variant="neutral" dot>
                  {status}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
