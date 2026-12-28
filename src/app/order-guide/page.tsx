import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardList,
  FileText,
  Info,
  PackageCheck,
  Phone,
  Search,
  Truck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Order & Prescription Guide",
  description:
    "Prepare medicine name, quantity, and prescription details before making a pharmacy enquiry. Informational demo guide only; no order submission or contact details are available.",
};

const PREPARATION_STEPS = [
  {
    number: "01",
    icon: Search,
    title: "Identify the medicine",
    description:
      "Keep the medicine name ready. Include the strength or composition if you know it, so the pharmacy can confirm the right item.",
  },
  {
    number: "02",
    icon: PackageCheck,
    title: "Check the required quantity",
    description:
      "Have the requested quantity ready before you enquire. This helps the pharmacy understand your request, but it does not guarantee stock availability.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Keep your prescription ready when applicable",
    description:
      "Keep a clear and readable copy available if the medicine requires one. This demo does not upload or transmit prescriptions.",
  },
  {
    number: "04",
    icon: Phone,
    title: "Confirm the pharmacy's availability",
    description:
      "Ask the pharmacy about availability and next steps once verified contact and service details are published. Do not assume contact channels are active in this demo.",
  },
] as const;

const PRESCRIPTION_GUIDANCE = [
  "Keep the prescription readable.",
  "Ensure the relevant medicine information is visible.",
  "Avoid cropped or unclear copies.",
  "Follow the instructions of your prescribing healthcare professional.",
  "Contact a qualified healthcare professional if you have questions about your prescription.",
] as const;

const SERVICE_STATUS = [
  {
    icon: ClipboardList,
    title: "Pickup",
    status: "Pending verification",
    description:
      "Pickup availability has not been confirmed. Service timings and pickup instructions have not been provided.",
  },
  {
    icon: Truck,
    title: "Delivery",
    status: "Pending verification",
    description:
      "Delivery availability has not been confirmed. Service areas, charges, and fulfilment commitments have not been verified.",
  },
] as const;

export default function OrderGuidePage() {
  return (
    <>
      <section aria-labelledby="order-guide-heading" className="bg-background py-12 sm:py-16">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-primary">Public guide</p>
            <SectionHeading
              as="h1"
              id="order-guide-heading"
              title="Medicine Order & Prescription Guide"
              description="Prepare the information you need before making a medicine enquiry with your local pharmacy."
              className="mt-3"
            />
          </div>

          <Card as="div" className="mt-8 max-w-4xl" aria-label="Demo notice">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" dot>
                Demo information
              </Badge>
              <Badge variant="neutral">No order submission</Badge>
            </div>
            <CardDescription className="mt-4">
              This page is for general preparation only. It does not place orders, collect personal
              information, upload prescriptions, or connect you to a verified pharmacy contact channel.
            </CardDescription>
          </Card>
        </Container>
      </section>

      <section aria-labelledby="prepare-enquiry-heading" className="border-t border-border bg-surface py-12 sm:py-16">
        <Container>
          <SectionHeading
            as="h2"
            id="prepare-enquiry-heading"
            title="How to prepare a medicine enquiry"
            description="Use these steps to organize the details before contacting a pharmacy once verified contact information is available."
          />

          <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {PREPARATION_STEPS.map(({ number, icon: Icon, title, description }) => (
              <li key={number} className="h-full">
                <Card as="article" className="flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="text-xs font-semibold tracking-wide text-muted" aria-label={`Step ${number}`}>
                      Step {number}
                    </span>
                  </div>
                  <CardTitle className="mt-4 text-base sm:text-lg">{title}</CardTitle>
                  <CardDescription className="mt-2">{description}</CardDescription>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="prescription-guidance-heading" className="border-t border-border bg-background py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <Card as="article" aria-labelledby="prescription-guidance-heading">
              <div className="flex items-start gap-3">
                <span
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary"
                  aria-hidden="true"
                >
                  <BadgeCheck className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <SectionHeading
                    as="h2"
                    id="prescription-guidance-heading"
                    title="Prescription preparation guidance"
                    description="General information to help you keep prescription details clear before speaking with a pharmacy or healthcare professional."
                  />
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {PRESCRIPTION_GUIDANCE.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted">
                This guide does not provide diagnosis, dosage recommendations, treatment advice, medicine substitutions, or prescription validity claims.
              </p>
            </Card>

            <Card as="section" aria-labelledby="contact-availability-heading" className="h-full">
              <div className="flex items-start gap-3">
                <span
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
                  aria-hidden="true"
                >
                  <Info className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <h2 id="contact-availability-heading" className="text-lg font-semibold text-foreground">
                    Contact and order availability
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Pharmacy contact and order-enquiry details are pending verification for this demo.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-border bg-background p-4">
                  <p className="text-sm font-medium text-foreground">No contact action available</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Phone, WhatsApp, email, and order-submission actions will appear only after verified pharmacy details are provided.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-background p-4">
                  <p className="text-sm font-medium text-foreground">No prescription upload</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    This demo does not accept uploads, store files, or transmit prescription information.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section aria-labelledby="pickup-delivery-heading" className="border-t border-border bg-surface py-12 sm:py-16">
        <Container>
          <SectionHeading
            as="h2"
            id="pickup-delivery-heading"
            title="Pickup and delivery information"
            description="Customers may ask about pickup or delivery in the future. For this demo, service availability is not confirmed."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {SERVICE_STATUS.map(({ icon: Icon, title, status, description }) => (
              <Card key={title} as="article" className="h-full">
                <div className="flex items-start justify-between gap-4">
                  <span
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <Badge variant="neutral" dot>
                    {status}
                  </Badge>
                </div>
                <CardTitle className="mt-4 text-base sm:text-lg">{title}</CardTitle>
                <CardDescription className="mt-2">{description}</CardDescription>
              </Card>
            ))}
          </div>

          <p className="mt-6 text-sm leading-relaxed text-muted">
            No delivery area, pickup window, service charge, or fulfilment timing is shown because verified information has not been provided.
          </p>
        </Container>
      </section>

      <section aria-labelledby="next-step-heading" className="border-t border-border bg-background py-12 sm:py-16">
        <Container>
          <Card as="div" className="max-w-4xl">
            <SectionHeading
              as="h2"
              id="next-step-heading"
              title="Continue to the medicine catalogue"
              description="Browse the demo medicine catalogue to find sample entries by name or category. Availability, pricing, and ordering are not connected."
            />
            <div className="mt-6">
              <Link href={ROUTES.medicines} className={buttonVariants({ variant: "primary" })}>
                <span>Browse medicines</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}

