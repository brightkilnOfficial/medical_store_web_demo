import { FileText, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const LICENCE_FORMS = ["Form 20", "Form 21", "Form 20B", "Form 21B"] as const;

const PENDING_STATUS = "Details pending verification";
const LICENCE_NOTE = "Licence information is illustrative and has not been verified for this demo.";

/** Neutral illustration of referenced drug licence form types; no licence is claimed. */
export function DrugLicenceSection() {
  return (
    <section
      aria-labelledby="drug-licence-heading"
      className="border-t border-border bg-surface py-12 sm:py-16"
    >
      <Container>
        <SectionHeading
          as="h2"
          id="drug-licence-heading"
          title="Drug Licence Information"
          description="The form types below are listed for reference; no drug licence records have been verified for this demo."
        />

        <Card as="section" aria-label="Drug licence form types" className="mt-8 max-w-4xl">
          <div className="flex items-start gap-3 border-b border-border pb-5">
            <span
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary"
              aria-hidden="true"
            >
              <FileText className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <CardTitle className="text-base sm:text-lg">Referenced licence forms</CardTitle>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                No licence numbers, issue or expiry dates, issuing authorities, or holder
                names are shown.
              </p>
            </div>
          </div>

          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {LICENCE_FORMS.map((formType) => (
              <li
                key={formType}
                className="flex min-w-0 flex-col gap-2 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
              >
                <span className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-foreground">
                  <FileText
                    className="h-4 w-4 shrink-0 text-muted"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="min-w-0">{formType}</span>
                </span>
                <Badge variant="neutral" size="sm" className="self-start sm:self-auto">
                  {PENDING_STATUS}
                </Badge>
              </li>
            ))}
          </ul>

          <p className="mt-5 flex items-start gap-2 border-t border-border pt-4 text-xs leading-relaxed text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{LICENCE_NOTE}</span>
          </p>
        </Card>
      </Container>
    </section>
  );
}
