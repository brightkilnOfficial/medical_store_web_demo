import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { Accordion, type AccordionItem } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Help & FAQ",
  description:
    "Answers to common questions about browsing demo medicines, requests, prescription guidance, pharmacy information, and pending contact services on BrightKiln PharmaCare.",
};

const LINK_CLASS =
  "font-medium text-primary underline decoration-primary/30 underline-offset-2 transition-colors hover:decoration-primary";

function link(href: string, label: string) {
  return (
    <Link href={href} className={LINK_CLASS}>
      {label}
    </Link>
  );
}

type FaqCategory = {
  id: string;
  title: string;
  description: string;
  items: AccordionItem[];
};

const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "medicine-search-availability",
    title: "Medicine Search & Availability",
    description: "How the demo medicine catalogue and search work.",
    items: [
      {
        id: "search-how",
        question: "How can I search for a medicine?",
        answer: (
          <p>
            You can use the {link(ROUTES.medicines, "Medicines")} page to search by medicine name or
            composition text. You can also browse by category and combine a search term with a
            category filter. The page updates the URL, so your search and category selection stay
            visible when you refresh or share the page.
          </p>
        ),
      },
      {
        id: "availability-real",
        question: "Are the medicines shown on this website available in the pharmacy?",
        answer: (
          <p>
            No. The medicines shown on this website are sample demo entries only. Live pharmacy
            stock, real-time availability, and inventory status are not connected to this demo.
          </p>
        ),
      },
      {
        id: "cannot-find",
        question: "Why can't I find a particular medicine?",
        answer: (
          <p>
            The catalogue contains a limited set of demo medicine entries, not a full pharmacy
            inventory. If your search does not match a demo entry, you may see an empty result. When
            an empty search result is shown, the page may offer a way to prepare medicine request
            details for your own reference.
          </p>
        ),
      },
      {
        id: "prices",
        question: "Are medicine prices displayed on this demo?",
        answer: (
          <p>
            No. Medicine prices, discounts, and charges are not currently provided in this demo.
            The catalogue is for browsing sample medicine information only.
          </p>
        ),
      },
    ],
  },
  {
    id: "medicine-requests",
    title: "Medicine Requests",
    description: "What the demo request option does and does not do.",
    items: [
      {
        id: "request-how",
        question: "How can I request a medicine that is not listed?",
        answer: (
          <p>
            If you search for a medicine on the {link(ROUTES.medicines, "Medicines")} page and no
            matching demo entry is found, you may see a &quot;Request This Medicine&quot; option.
            It opens a demo dialog where you can review the medicine name and copy the request
            details.
          </p>
        ),
      },
      {
        id: "request-sent",
        question: "Does copying a medicine request send it to the pharmacy?",
        answer: (
          <p>
            No. Copying a medicine request only copies the text to your clipboard. It does not send,
            submit, or transmit the request to the pharmacy, and it does not create a pharmacy
            notification or confirmation.
          </p>
        ),
      },
      {
        id: "request-after-copy",
        question: "What happens after I copy the request details?",
        answer: (
          <p>
            After copying, the details stay with you as copied text. This demo does not track the
            request, store it, or send it anywhere. If you need to contact a pharmacy, use only
            verified contact details once they are published on the{" "}
            {link(ROUTES.storeProfile, "Store Profile")} page.
          </p>
        ),
      },
    ],
  },
  {
    id: "prescription-guidance",
    title: "Prescription Guidance",
    description: "General preparation guidance before a pharmacy enquiry.",
    items: [
      {
        id: "upload-prescription",
        question: "Can I upload my prescription on this website?",
        answer: (
          <p>
            No. Prescription upload is not available in this demo. The website does not collect,
            store, or transmit prescription files or personal health information.
          </p>
        ),
      },
      {
        id: "prepare-enquiry",
        question: "What should I prepare before a medicine enquiry?",
        answer: (
          <p>
            You can review the {link(ROUTES.orderGuide, "Order & Prescription Guide")} for general
            preparation steps, such as keeping the medicine name, strength or composition, quantity,
            and any relevant prescription details ready before contacting a pharmacy.
          </p>
        ),
      },
      {
        id: "prescription-questions",
        question: "What if I have questions about my prescription?",
        answer: (
          <p>
            For questions about a prescription, medicine suitability, dosage, or treatment, contact a
            qualified healthcare professional. This demo provides general storefront information only
            and does not provide diagnosis, dosage, treatment, or substitution advice.
          </p>
        ),
      },
    ],
  },
  {
    id: "pharmacy-information",
    title: "Pharmacy Information",
    description: "Where to find public pharmacy details and verification status.",
    items: [
      {
        id: "find-profile",
        question: "Where can I find the pharmacy profile?",
        answer: (
          <p>
            You can visit the {link(ROUTES.storeProfile, "Store Profile")} page for public pharmacy
            information sections, including pharmacist, licence holder, drug licence, certificate,
            and location/emergency information placeholders.
          </p>
        ),
      },
      {
        id: "verified-details",
        question: "Are pharmacist and drug licence details verified?",
        answer: (
          <p>
            Not in this demo. Pharmacist, licence holder, drug licence, and certificate details are
            shown as pending verification or unavailable until verified information is provided. This
            website does not claim pharmacy verification or regulatory approval.
          </p>
        ),
      },
      {
        id: "address",
        question: "Where can I find the pharmacy address?",
        answer: (
          <p>
            The pharmacy address is not confirmed in this demo. The{" "}
            {link(ROUTES.storeProfile, "Store Profile")} page includes a location section that shows
            the address as pending verification until confirmed details are available.
          </p>
        ),
      },
      {
        id: "emergency-contact",
        question: "Is an emergency or night-duty contact available?",
        answer: (
          <p>
            No verified emergency, night-duty, or helpline contact is available in this demo. The{" "}
            {link(ROUTES.storeProfile, "Store Profile")} page shows these details as pending
            verification and does not provide a phone number or emergency call action.
          </p>
        ),
      },
    ],
  },
  {
    id: "pickup-delivery",
    title: "Pickup & Delivery",
    description: "Service availability status for this demo.",
    items: [
      {
        id: "pickup",
        question: "Is pharmacy pickup available?",
        answer: (
          <p>
            Pickup availability has not been verified for this demo. Please do not assume pickup is
            available until the pharmacy publishes confirmed service details.
          </p>
        ),
      },
      {
        id: "delivery",
        question: "Does the pharmacy offer home delivery?",
        answer: (
          <p>
            Home delivery availability has not been verified for this demo. This website does not
            confirm delivery service, delivery timing, or fulfilment commitments.
          </p>
        ),
      },
      {
        id: "delivery-charges",
        question: "What are the delivery charges and service areas?",
        answer: (
          <p>
            Delivery charges, service areas, and timings have not been provided or verified. The{" "}
            {link(ROUTES.orderGuide, "Order & Prescription Guide")} includes a neutral
            pending-verification notice for pickup and delivery information.
          </p>
        ),
      },
    ],
  },
  {
    id: "contact-ordering",
    title: "Contact & Ordering",
    description: "What contact and ordering features are currently available.",
    items: [
      {
        id: "place-order",
        question: "Can I place an order directly through this website?",
        answer: (
          <p>
            No. Actual order submission is not implemented in this demo. You can browse sample
            medicine entries and use the {link(ROUTES.orderGuide, "Order & Prescription Guide")} to
            prepare information before making an enquiry through verified channels when they are
            available.
          </p>
        ),
      },
      {
        id: "whatsapp",
        question: "Is WhatsApp ordering available?",
        answer: (
          <p>
            No. WhatsApp ordering is not configured in this demo, and no WhatsApp number is
            published.
          </p>
        ),
      },
      {
        id: "contact-pharmacy",
        question: "How can I contact the pharmacy?",
        answer: (
          <p>
            Verified pharmacy contact information is pending. This demo does not provide a phone
            number, WhatsApp link, email address, or contact form. For available public information,
            check the {link(ROUTES.storeProfile, "Store Profile")} page.
          </p>
        ),
      },
      {
        id: "track-order",
        question: "Can I track an order?",
        answer: (
          <p>
            No. Order tracking is not available because orders are not placed through this demo
            website.
          </p>
        ),
      },
    ],
  },
];

export default function HelpPage() {
  return (
    <>
      <section aria-labelledby="help-heading" className="bg-background py-12 sm:py-16">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-primary">Help center</p>
            <SectionHeading
              as="h1"
              id="help-heading"
              title="How Can We Help You?"
              description="Find answers to common questions about browsing medicines and using the BrightKiln PharmaCare demo storefront."
              className="mt-3"
            />
          </div>

          <Card as="div" className="mt-8 max-w-4xl" aria-label="Demo notice">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" dot>
                Demo information
              </Badge>
              <Badge variant="neutral">No live services</Badge>
            </div>
            <CardDescription className="mt-4">
              This help page explains how the current demo works. Live pharmacy services, verified
              contact details, stock availability, pricing, ordering, and delivery information have
              not been confirmed.
            </CardDescription>
          </Card>
        </Container>
      </section>

      <section aria-labelledby="faq-categories-heading" className="border-t border-border bg-surface py-12 sm:py-16">
        <Container>
          <SectionHeading
            as="h2"
            id="faq-categories-heading"
            title="Frequently asked questions"
            description="Choose a category below to view answers based on the features currently available in this demo."
          />

          <div className="mt-8 space-y-8">
            {FAQ_CATEGORIES.map((category) => (
              <div key={category.id} id={category.id} className="scroll-mt-24">
                <div className="mb-4 max-w-3xl">
                  <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{category.description}</p>
                </div>
                <Accordion items={category.items} />
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-xl border border-border bg-background p-4 text-sm leading-relaxed text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <p>
              Need to prepare before contacting a pharmacy? Visit the{" "}
              {link(ROUTES.orderGuide, "Order & Prescription Guide")}. For public pharmacy details,
              see the {link(ROUTES.storeProfile, "Store Profile")}.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}

