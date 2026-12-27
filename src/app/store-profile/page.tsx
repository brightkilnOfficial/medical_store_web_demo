import type { Metadata } from "next";
import Link from "next/link";
import { DEMO_NOTICE, ROUTES } from "@/lib/constants";
import { CertificateAvailabilitySection } from "@/components/store-profile/certificate-availability-section";
import { DrugLicenceSection } from "@/components/store-profile/drug-licence-section";
import { LicenceHolderSection } from "@/components/store-profile/licence-holder-section";
import { PharmacistProfileSection } from "@/components/store-profile/pharmacist-profile-section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Store Profile",
  description:
    "Pending-verification pharmacist, licence-holder, drug licence and certificate information for the BrightKiln PharmaCare demo storefront.",
};

export default function StoreProfilePage() {
  return (
    <>
      <Container className="py-12 sm:py-16">
        <SectionHeading
          as="h1"
          title="Store profile"
          description="Pharmacy identity, branch selection, Drug Licence Form 20 and Form 21 information, and pharmacist details will be published here."
        />

        <Card as="section" aria-label="Demo notice" className="mt-8 max-w-3xl">
          <Badge variant="primary" dot>
            Demo placeholder
          </Badge>
          <CardDescription className="mt-4">{DEMO_NOTICE}</CardDescription>
          <CardDescription className="mt-2">
            No Drug Licence Form 20 or Form 21 numbers, pharmacist registration numbers,
            or verification claims are shown until verified information is supplied.
          </CardDescription>
          <nav aria-label="Breadcrumb" className="mt-6">
            <Link href={ROUTES.home} className={buttonVariants({ variant: "outline" })}>
              Back to home
            </Link>
          </nav>
        </Card>
      </Container>

      <PharmacistProfileSection />
      <LicenceHolderSection />
      <DrugLicenceSection />
      <CertificateAvailabilitySection />
    </>
  );
}
