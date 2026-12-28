import type { LucideIcon } from "lucide-react";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

interface InfoField {
  label: string;
  value: string;
  icon: LucideIcon;
}

const LOCATION_FIELDS: readonly InfoField[] = [
  {
    label: "Store address",
    value: "Registered store address pending verification.",
    icon: MapPin,
  },
  {
    label: "Map location",
    value: "Map location has not been configured for this demo.",
    icon: MapPin,
  },
  {
    label: "Directions",
    value: "Directions will be available after the pharmacy location is verified.",
    icon: Navigation,
  },
] as const;

const EMERGENCY_FIELDS: readonly InfoField[] = [
  {
    label: "Emergency contact",
    value: "Emergency contact details are pending verification.",
    icon: Phone,
  },
  {
    label: "Night-duty availability",
    value: "Night-duty service information has not been provided.",
    icon: Clock,
  },
  {
    label: "Emergency helpline",
    value: "Emergency helpline availability has not been confirmed.",
    icon: Phone,
  },
] as const;

/** Public location/emergency information with honest unavailable states (no invented details). */
export function LocationEmergencySection() {
  return (
    <section
      aria-labelledby="location-emergency-heading"
      className="border-t border-border bg-surface py-12 sm:py-16"
    >
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <SectionHeading
            as="h2"
            id="location-emergency-heading"
            title="Pharmacy Location & Emergency Information"
            description="Find verified pharmacy location and emergency contact information. Details will be published once confirmed."
          />
          <Badge variant="neutral" dot className="self-start">
            Pending verification
          </Badge>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card as="section" aria-label="Pharmacy location information" className="h-full">
            <div className="flex items-start gap-3 border-b border-border pb-5">
              <span
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary"
                aria-hidden="true"
              >
                <MapPin className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <CardTitle className="text-base sm:text-lg">Pharmacy location</CardTitle>
                <CardDescription className="mt-1">
                  Address and directions are shown only after verified location details are supplied.
                </CardDescription>
              </div>
            </div>

            <dl className="divide-y divide-border">
              {LOCATION_FIELDS.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex gap-3 py-4 first:pt-5 last:pb-0">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-sm font-medium text-foreground">{label}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Card>

          <Card as="section" aria-label="Emergency contact information" className="h-full">
            <div className="flex items-start gap-3 border-b border-border pb-5">
              <span
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary"
                aria-hidden="true"
              >
                <Phone className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <CardTitle className="text-base sm:text-lg">Emergency contact</CardTitle>
                <CardDescription className="mt-1">
                  Emergency and helpline details will appear only when verified contact information is available.
                </CardDescription>
              </div>
            </div>

            <dl className="divide-y divide-border">
              {EMERGENCY_FIELDS.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex gap-3 py-4 first:pt-5 last:pb-0">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-sm font-medium text-foreground">{label}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted">
              No phone number, call action, or emergency service claim is shown until verified details are provided.
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}
