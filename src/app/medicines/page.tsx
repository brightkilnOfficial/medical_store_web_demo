import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { DEMO_NOTICE, ROUTES } from "@/lib/constants";
import { CATEGORY_DEMO_NOTICE, findCategoryBySlug } from "@/lib/medicine-categories";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Medicines",
};

export default function MedicinesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; category?: string | string[] }>;
}) {
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeading
        as="h1"
        title="Medicines"
        description="Medicine search by brand and generic composition, categories and stock status will be added here."
      />

      <Suspense fallback={null}>
        <SubmittedQueryNotice searchParams={searchParams} />
      </Suspense>

      <Card as="section" aria-label="Demo notice" className="mt-8 max-w-3xl">
        <Badge variant="primary" dot>
          Demo placeholder
        </Badge>
        <CardDescription className="mt-4">{DEMO_NOTICE}</CardDescription>
        <nav aria-label="Breadcrumb" className="mt-6">
          <Link href={ROUTES.home} className={buttonVariants({ variant: "outline" })}>
            Back to home
          </Link>
        </nav>
      </Card>
    </Container>
  );
}

async function SubmittedQueryNotice({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; category?: string | string[] }>;
}) {
  const { q, category } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const categorySlug = typeof category === "string" ? category.trim() : "";

  if (!query && !categorySlug) return null;

  const categoryName =
    findCategoryBySlug(categorySlug)?.name ?? categorySlug;

  return (
    <Card
      as="section"
      aria-label="Submitted search and category"
      className="mt-8 max-w-3xl"
    >
      <Badge variant="secondary" dot>
        Request received
      </Badge>
      <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
        {query ? (
          <p>
            You searched for{" "}
            <span className="font-semibold text-foreground">{query}</span>. Search
            results will be added in a later phase.
          </p>
        ) : null}
        {categorySlug ? (
          <p>
            Selected category:{" "}
            <span className="font-semibold text-foreground">{categoryName}</span>.{" "}
            {CATEGORY_DEMO_NOTICE}
          </p>
        ) : null}
      </div>
    </Card>
  );
}
