import type { Metadata } from "next";
import { headers } from "next/headers";
import { Suspense } from "react";
import { BrightKilnStoreQrSection } from "@/components/store-profile/brightkiln-store-qr-section";
import { DemoDrugLicenceSection } from "@/components/store-profile/demo-drug-licence-section";
import { OfficialLicenceQrSection } from "@/components/store-profile/official-licence-qr-section";
import { RegulatoryDisclaimerSection } from "@/components/store-profile/regulatory-disclaimer-section";
import {
  StoreInformationSection,
  StoreIntroductionSection,
} from "@/components/store-profile/store-information-sections";
import { resolveRequestOrigin } from "@/lib/poster-origin";

export const metadata: Metadata = {
  title: "Store Profile",
  description:
    "Public BrightKiln PharmaCare store information, demonstration Form 20 and Form 21 drug licence records, official licence QR availability, and the BrightKiln store QR.",
};

async function StoreQrFromRequest() {
  const requestOrigin = resolveRequestOrigin(await headers());
  return <BrightKilnStoreQrSection initialOrigin={requestOrigin} />;
}

/** Public Store Profile; the BrightKiln store QR resolves the live origin per request. */
export default function StoreProfilePage() {
  return (
    <>
      <StoreIntroductionSection />
      <StoreInformationSection />
      <DemoDrugLicenceSection />
      <OfficialLicenceQrSection />
      <Suspense
        fallback={
          <div className="border-t border-border bg-background py-12 text-center text-sm text-muted" role="status">
            Preparing the BrightKiln store QR…
          </div>
        }
      >
        <StoreQrFromRequest />
      </Suspense>
      <RegulatoryDisclaimerSection />
    </>
  );
}
