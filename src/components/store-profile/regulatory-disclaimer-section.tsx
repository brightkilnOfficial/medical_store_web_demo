import { Info, ShieldAlert } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { STORE_PROFILE_CONFIG } from "@/lib/store-config";

/** Regulatory disclaimer and the list of verified details still required. */
export function RegulatoryDisclaimerSection() {
  return (
    <section
      aria-labelledby="regulatory-disclaimer-heading"
      className="border-t border-border bg-surface py-12 sm:py-16"
    >
      <Container>
        <SectionHeading
          as="h2"
          id="regulatory-disclaimer-heading"
          title="Regulatory disclaimer and pending verification"
          description="Read this before treating any item on this page as official pharmacy credentials."
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card as="section" aria-label="Regulatory disclaimer" className="border-danger/20">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
              <div className="min-w-0">
                <CardTitle as="h3" className="text-base sm:text-lg">
                  Not a regulatory verification service
                </CardTitle>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-red-700">
                  {STORE_PROFILE_CONFIG.demoLicenceDisclaimer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {STORE_PROFILE_CONFIG.regulatoryDisclaimer}
                </p>
              </div>
            </div>
          </Card>

          <Card as="section" aria-label="Information pending verification">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="min-w-0">
                <CardTitle as="h3" className="text-base sm:text-lg">
                  Real-world information still required
                </CardTitle>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  The following details will be published only after they are supplied and verified:
                </p>
                <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-foreground">
                  {STORE_PROFILE_CONFIG.pendingFields.map((field) => (
                    <li key={field} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      <span className="min-w-0">{field}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
