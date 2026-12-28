import Image from "next/image";
import { FileText, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { STORE_PROFILE_CONFIG } from "@/lib/store-config";

/** Informational scope notes from the Drugs Rules, 1945; not a licence claim. */
const FORM_SCOPE_NOTES: Record<"Form 20" | "Form 21", string> = {
  "Form 20":
    "Form 20 is the retail drug licence form for drugs other than those in Schedules C, C(1) and X under the Drugs Rules, 1945.",
  "Form 21":
    "Form 21 is the retail drug licence form for drugs in Schedules C and C(1), excluding Schedule X, under the Drugs Rules, 1945.",
};

const OMITTED_FIELDS_NOTE =
  "No real licence number, issue date, expiry date, issuing authority approval, or verification claim is shown.";

/** Fictional Form 20 and Form 21 demonstration records with a prominent disclaimer. */
export function DemoDrugLicenceSection() {
  const { demoLicenceDisclaimer, demoLicences } = STORE_PROFILE_CONFIG;

  return (
    <section
      aria-labelledby="demo-drug-licence-heading"
      className="border-t border-border bg-background py-12 sm:py-16"
    >
      <Container>
        <SectionHeading
          as="h2"
          id="demo-drug-licence-heading"
          title="Demonstration Drug Licence Information"
          description="Sample Form 20 and Form 21 retail drug licence records are shown below for layout demonstration only."
        />

        <div
          role="note"
          aria-label="Demo licence disclaimer"
          className="mt-8 flex items-start gap-3 rounded-xl border-2 border-danger/40 bg-danger-soft p-4 sm:p-5"
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-sm font-bold leading-relaxed text-red-700 sm:text-base">
              {demoLicenceDisclaimer}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground">
              The references <span className="font-mono font-semibold">DEMO-F20-0001</span> and{" "}
              <span className="font-mono font-semibold">DEMO-F21-0001</span> are fictional and are
              not issued by the Food Safety and Drug Administration or any other authority. The
              sample document images below belong to third parties; their names, licence numbers and
              embedded QR codes are not BrightKiln PharmaCare credentials.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {demoLicences.map((licence) => (
            <Card
              key={licence.reference}
              as="article"
              className="flex h-full flex-col border-danger/20"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-danger-soft text-danger" aria-hidden="true">
                    <FileText className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <CardTitle as="h3" className="text-lg">
                    Drug Licence {licence.category}
                  </CardTitle>
                </div>
                <Badge variant="danger" dot className="shrink-0 text-red-700">
                  {licence.status}
                </Badge>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted">
                {FORM_SCOPE_NOTES[licence.category]}
              </p>

              <dl className="mt-4 divide-y divide-border border-t border-border">
                <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <dt className="text-sm font-medium text-foreground">Licence category</dt>
                  <dd className="min-w-0 break-words text-sm text-foreground">
                    {licence.category}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <dt className="text-sm font-medium text-foreground">Licence reference</dt>
                  <dd className="min-w-0 break-all font-mono text-sm font-semibold text-foreground">
                    {licence.reference}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <dt className="text-sm font-medium text-foreground">Description</dt>
                  <dd className="min-w-0 break-words text-sm text-muted">
                    {licence.description}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <dt className="text-sm font-medium text-foreground">Status</dt>
                  <dd className="min-w-0">
                    <Badge variant="danger" size="sm" className="text-red-700">
                      {licence.status}
                    </Badge>
                  </dd>
                </div>
              </dl>

              <div className="mt-4 border-t border-border pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    Sample document image
                  </p>
                  <Badge variant="danger" size="sm" className="text-red-700">
                    Not our licence
                  </Badge>
                </div>
                <div className="mt-3 flex justify-center rounded-xl border border-border bg-background p-3">
                  <Image
                    src={licence.sampleImage.src}
                    alt={licence.sampleImage.alt}
                    width={licence.sampleImage.width}
                    height={licence.sampleImage.height}
                    loading="lazy"
                    sizes="(max-width: 768px) 240px, 260px"
                    className="h-auto w-full max-w-[260px] rounded-md border border-border bg-white object-contain shadow-sm"
                  />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-muted">
                  {licence.sampleImage.caption}
                </p>
              </div>

              <CardDescription className="mt-auto border-t border-border pt-4">
                {OMITTED_FIELDS_NOTE}
              </CardDescription>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
