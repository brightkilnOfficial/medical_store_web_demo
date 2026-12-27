import type { LucideIcon } from "lucide-react";
import { Briefcase, Phone, UserRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

interface LicenceHolderField {
  label: string;
  icon: LucideIcon;
}

const LICENCE_HOLDER_FIELDS: readonly LicenceHolderField[] = [
  { label: "Licence Holder / Proprietor Name", icon: UserRound },
  { label: "Role / Designation", icon: Briefcase },
  { label: "Emergency Contact Information", icon: Phone },
] as const;

const PENDING_STATUS = "Pending verification";

/** Pending-verification licence-holder fields; no ownership or contact claims are made. */
export function LicenceHolderSection() {
  return (
    <section
      aria-labelledby="licence-holder-heading"
      className="border-t border-border bg-background py-12 sm:py-16"
    >
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <SectionHeading
            as="h2"
            id="licence-holder-heading"
            title="Pharmacy Licence Holder Information"
            description="Licence-holder and proprietor information will be published after verification."
          />
          <Badge variant="neutral" dot className="self-start">
            {PENDING_STATUS}
          </Badge>
        </div>

        <Card as="section" aria-label="Licence holder fields" className="mt-8 max-w-4xl">
          <div className="flex items-start gap-3 border-b border-border pb-5">
            <span
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary"
              aria-hidden="true"
            >
              <UserRound className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <CardTitle className="text-base sm:text-lg">Licence holder record</CardTitle>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                No helpline, telephone link, or ownership claim is shown until verified
                information is supplied.
              </p>
            </div>
          </div>

          <dl className="divide-y divide-border">
            {LICENCE_HOLDER_FIELDS.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex flex-col gap-2 py-4 first:pt-5 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <dt className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-foreground">
                  <Icon
                    className="h-4 w-4 shrink-0 text-muted"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="min-w-0">{label}</span>
                </dt>
                <dd className="sm:text-right">
                  <Badge variant="neutral" size="sm">
                    {PENDING_STATUS}
                  </Badge>
                </dd>
              </div>
            ))}
          </dl>
        </Card>
      </Container>
    </section>
  );
}
