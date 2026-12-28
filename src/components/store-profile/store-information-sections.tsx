import type { LucideIcon } from "lucide-react";
import { Clock, Mail, MapPin, Phone, Plus, Store } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { DEMO_NOTICE, ROUTES } from "@/lib/constants";
import { PLACEHOLDER_TEXT, storeValue, STORE_PROFILE_CONFIG } from "@/lib/store-config";

interface PlaceholderField {
  label: string;
  value: string | null;
  icon: LucideIcon;
}

function PlaceholderList({ fields }: { fields: readonly PlaceholderField[] }) {
  return (
    <dl className="divide-y divide-border">
      {fields.map(({ label, value, icon: Icon }) => {
        const isPlaceholder = value === null;
        return (
          <div key={label} className="flex flex-col gap-2 py-3.5 first:pt-4 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <dt className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-foreground">
              <Icon className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
              <span className="min-w-0">{label}</span>
            </dt>
            <dd className="flex min-w-0 flex-wrap items-center gap-2 sm:justify-end">
              <span
                className={
                  isPlaceholder
                    ? "min-w-0 break-words text-sm leading-relaxed text-muted"
                    : "min-w-0 break-words text-sm font-medium leading-relaxed text-foreground"
                }
              >
                {storeValue(value)}
              </span>
              {isPlaceholder ? (
                <Badge variant="neutral" size="sm" className="shrink-0">
                  Pending
                </Badge>
              ) : null}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

/** Store Profile introduction and honest demo notice. */
export function StoreIntroductionSection() {
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeading
        as="h1"
        title="Store profile"
        description="Public store information, demonstration Drug Licence Form 20 and Form 21 records, official licence QR availability, and the BrightKiln store QR."
      />

      <Card as="section" aria-label="Demo notice" className="mt-8 max-w-3xl">
        <Badge variant="primary" dot>
          Demo placeholder
        </Badge>
        <CardDescription className="mt-4">{DEMO_NOTICE}</CardDescription>
        <CardDescription className="mt-2">
          No verified drug licence numbers, issue or expiry dates, issuing authority approvals,
          pharmacist registrations, or government verification claims are shown.
        </CardDescription>
        <nav aria-label="Breadcrumb" className="mt-6">
          <Link href={ROUTES.home} className={buttonVariants({ variant: "outline" })}>
            Back to home
          </Link>
        </nav>
      </Card>
    </Container>
  );
}

/** Store identity, contact information, business address and operating hours. */
export function StoreInformationSection() {
  const { store } = STORE_PROFILE_CONFIG;

  const contactFields: readonly PlaceholderField[] = [
    { label: "Contact number", value: store.contactNumber, icon: Phone },
    { label: "Business email", value: store.businessEmail, icon: Mail },
    { label: "Store location URL", value: store.storeLocationUrl, icon: MapPin },
  ];

  const addressFields: readonly PlaceholderField[] = [
    { label: "Complete business address", value: store.businessAddress, icon: Store },
    { label: "City", value: store.city, icon: MapPin },
    { label: "District", value: store.district, icon: MapPin },
    { label: "State", value: store.state, icon: MapPin },
    { label: "PIN code", value: store.pincode, icon: MapPin },
    { label: "Opening hours", value: store.openingHours, icon: Clock },
  ];

  return (
    <section
      aria-labelledby="store-information-heading"
      className="border-t border-border bg-surface py-12 sm:py-16"
    >
      <Container>
        <SectionHeading
          as="h2"
          id="store-information-heading"
          title="Store identity and business information"
          description="Fields below use explicit placeholders until verified business details are supplied."
        />

        <Card as="section" aria-label="Store identity and logo" className="mt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <span
                className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-sm"
                aria-hidden="true"
              >
                <Plus className="h-7 w-7" strokeWidth={2.5} />
              </span>
              <div className="min-w-0">
                <CardTitle as="h3" className="text-xl sm:text-2xl">
                  <span translate="no">{store.logoText}</span>
                </CardTitle>
                <CardDescription className="mt-1">{store.logoShortName} public storefront</CardDescription>
              </div>
            </div>
            <Badge variant="neutral" dot className="self-start sm:self-auto">
              Store details pending verification
            </Badge>
          </div>

          <p className="mt-5 max-w-[70ch] text-sm leading-relaxed text-muted">{store.description}</p>

          <div className="mt-5 border-t border-border pt-4">
            <PlaceholderList
              fields={[{ label: "Legal business name", value: store.legalBusinessName, icon: Store }]}
            />
          </div>
        </Card>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card as="section" aria-label="Store contact information" className="h-full">
            <CardTitle as="h3" className="text-base sm:text-lg">
              Store contact information
            </CardTitle>
            <CardDescription className="mt-1">
              Verified phone, email and location link will appear here once confirmed.
            </CardDescription>
            <div className="mt-4">
              <PlaceholderList fields={contactFields} />
            </div>
          </Card>

          <Card as="section" aria-label="Business address and operating hours" className="h-full">
            <CardTitle as="h3" className="text-base sm:text-lg">
              Business address and operating hours
            </CardTitle>
            <CardDescription className="mt-1">
              Address and hours are shown as {PLACEHOLDER_TEXT.toLowerCase()} until verified.
            </CardDescription>
            <div className="mt-4">
              <PlaceholderList fields={addressFields} />
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
