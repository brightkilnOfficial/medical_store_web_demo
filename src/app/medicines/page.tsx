import type { Metadata } from "next";
import { Suspense } from "react";
import { MedicineCatalogueResults } from "@/components/medicines/medicine-catalogue-results";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Explore Medicines",
  description:
    "Browse sample medicine entries by name or category on the BrightKiln PharmaCare demo storefront. Demo data only; live inventory is not connected.",
};

export default function MedicinesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; category?: string | string[] }>;
}) {
  return (
    <Suspense
      fallback={
        <Container className="py-12 sm:py-16">
          <div className="h-10 w-56 animate-pulse rounded-lg bg-border/60" />
          <div className="mt-4 h-5 w-full max-w-2xl animate-pulse rounded-lg bg-border/40" />
          <div className="mt-8 h-24 max-w-4xl animate-pulse rounded-xl bg-border/30" />
        </Container>
      }
    >
      <MedicineCatalogueResults searchParams={searchParams} />
    </Suspense>
  );
}
