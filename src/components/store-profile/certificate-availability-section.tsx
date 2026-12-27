import { FileX2, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const DOCUMENT_CATEGORIES = [
  "Drug Licence Certificate",
  "Pharmacist Registration Certificate",
  "GST Certificate",
] as const;

const UNAVAILABLE_STATUS = "Certificate not available in this demo";
const VIEWING_NOTE = "Document viewing will be enabled when verified certificate copies are available.";

/** Non-interactive availability card; no certificate files or viewer are fabricated. */
export function CertificateAvailabilitySection() {
  return (
    <section
      aria-labelledby="certificate-availability-heading"
      className="border-t border-border bg-background py-12 sm:py-16"
    >
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <SectionHeading
            as="h2"
            id="certificate-availability-heading"
            title="Official Certificates & Documents"
            description="Official document copies will be made available after the relevant records have been supplied and verified."
          />
          <Badge variant="neutral" dot className="self-start">
            Documents pending
          </Badge>
        </div>

        <Card as="section" aria-label="Certificate availability" className="mt-8 max-w-4xl">
          <div className="flex items-start gap-3 border-b border-border pb-5">
            <span
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary"
              aria-hidden="true"
            >
              <FileX2 className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <CardTitle className="text-base sm:text-lg">Intended document categories</CardTitle>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                These categories describe the records planned for publication once verified
                copies are supplied.
              </p>
            </div>
          </div>

          <ul className="mt-5 flex flex-col gap-3">
            {DOCUMENT_CATEGORIES.map((category) => (
              <li
                key={category}
                className="flex min-w-0 flex-col gap-2 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <span className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-foreground">
                  <FileX2
                    className="h-4 w-4 shrink-0 text-muted"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="min-w-0">{category}</span>
                </span>
                <span className="self-start rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium leading-relaxed text-muted sm:self-auto">
                  {UNAVAILABLE_STATUS}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-5 flex items-start gap-2 border-t border-border pt-4 text-xs leading-relaxed text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{VIEWING_NOTE}</span>
          </p>
        </Card>
      </Container>
    </section>
  );
}
