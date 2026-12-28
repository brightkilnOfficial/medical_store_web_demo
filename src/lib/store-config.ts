import { BRAND, ROUTES } from "@/lib/constants";

/**
 * Centralized typed configuration for the public Store Profile.
 *
 * Only the brand name (already used site-wide) is populated. Every real-world
 * business, contact, address and regulatory field stays `null` until verified
 * information is supplied; null values render as explicit placeholders.
 */

/** Clearly identifiable placeholder shown for any detail not yet supplied. */
export const PLACEHOLDER_TEXT = "Not provided yet - demo placeholder";
export const PENDING_VERIFICATION_TEXT = "Pending verification";

export type DemoLicenceCategory = "Form 20" | "Form 21";
export type DemoLicenceStatus = "DEMONSTRATION ONLY";

export interface DemoLicenceSampleImage {
  /** Local asset under public/image; shown only as a labelled third-party sample. */
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly width: number;
  readonly height: number;
}

export interface DemoDrugLicence {
  readonly category: DemoLicenceCategory;
  readonly reference: string;
  readonly description: string;
  readonly status: DemoLicenceStatus;
  readonly sampleImage: DemoLicenceSampleImage;
}

export interface OfficialLicenceQr {
  /** Original authority-issued QR image URL; null until supplied and verified. */
  readonly imageUrl: string | null;
  readonly altText: string | null;
  readonly sourceNote: string | null;
}

export interface StoreInformation {
  readonly name: string;
  readonly logoText: string;
  readonly logoShortName: string;
  readonly description: string;
  readonly legalBusinessName: string | null;
  readonly businessAddress: string | null;
  readonly city: string | null;
  readonly district: string | null;
  readonly state: string | null;
  readonly pincode: string | null;
  readonly contactNumber: string | null;
  readonly businessEmail: string | null;
  readonly openingHours: string | null;
  readonly storeLocationUrl: string | null;
}

export interface StoreProfileConfig {
  readonly store: StoreInformation;
  readonly demoLicenceDisclaimer: string;
  readonly demoLicences: readonly DemoDrugLicence[];
  readonly officialLicenceQr: OfficialLicenceQr;
  readonly storeQrRoute: string;
  readonly qrPosterRoute: string;
  readonly pendingFields: readonly string[];
  readonly regulatoryDisclaimer: string;
}

export const STORE_PROFILE_CONFIG: StoreProfileConfig = {
  store: {
    name: BRAND.name,
    logoText: BRAND.name,
    logoShortName: BRAND.shortName,
    description:
      "Public storefront information for BrightKiln PharmaCare. Verified business, contact and regulatory details will be published here once supplied and confirmed.",
    legalBusinessName: null,
    businessAddress: null,
    city: null,
    district: null,
    state: null,
    pincode: null,
    contactNumber: null,
    businessEmail: null,
    openingHours: null,
    storeLocationUrl: null,
  },
  demoLicenceDisclaimer:
    "DEMO LICENCE INFORMATION — NOT A VALID GOVERNMENT-ISSUED LICENCE. NOT VERIFIED BY ANY REGULATORY AUTHORITY.",
  demoLicences: [
    {
      category: "Form 20",
      reference: "DEMO-F20-0001",
      description: "Illustrative retail drug licence information.",
      status: "DEMONSTRATION ONLY",
      sampleImage: {
        src: "/image/form20.jpg",
        alt: "Sample third-party Form 20 retail drug licence document; not issued to BrightKiln PharmaCare",
        caption:
          "Sample Form 20 document image (third-party example for visual reference only - not a BrightKiln PharmaCare licence).",
        width: 587,
        height: 829,
      },
    },
    {
      category: "Form 21",
      reference: "DEMO-F21-0001",
      description: "Illustrative retail drug licence information.",
      status: "DEMONSTRATION ONLY",
      sampleImage: {
        src: "/image/License.webp",
        alt: "Sample third-party retail drug licence document with an authority QR; not issued to BrightKiln PharmaCare",
        caption:
          "Sample retail licence document image (third-party example for visual reference only - not a Form 21 certificate or a BrightKiln PharmaCare licence).",
        width: 768,
        height: 1024,
      },
    },
  ],
  officialLicenceQr: {
    imageUrl: null,
    altText: null,
    sourceNote: null,
  },
  storeQrRoute: ROUTES.storeProfile,
  qrPosterRoute: ROUTES.qrPoster,
  pendingFields: [
    "Legal business name, proprietor or licence-holder details",
    "Complete business address, city, district, state and PIN code",
    "Contact number, business email and emergency contact information",
    "Opening hours and pharmacist duty timings",
    "Store location URL",
    "Pharmacist name, qualification and Pharmacy Council registration number",
    "Verified Form 20 and Form 21 drug licence certificates, licence numbers and dates",
    "Original authority-issued licence QR code",
  ],
  regulatoryDisclaimer:
    "This page is a public demonstration storefront, not a regulatory verification service. Fictional demonstration references, third-party sample document images (including any names, licence numbers, addresses or QR codes inside them), and the BrightKiln store QR must not be treated as government-issued credentials or official licensing proof for BrightKiln PharmaCare.",
};

/** Returns a clearly identifiable placeholder when a real-world value is absent. */
export function storeValue(value: string | null): string {
  return value ?? PLACEHOLDER_TEXT;
}
