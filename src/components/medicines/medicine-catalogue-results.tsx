import Link from "next/link";
import { ArrowRight, Info, Pill, SearchX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionHeading } from "@/components/ui/section-heading";
import { MedicineCatalogueSearch } from "@/components/medicines/medicine-catalogue-search";
import { MedicineCategoryFilter } from "@/components/medicines/medicine-category-filter";
import { DEMO_MEDICINE_SUGGESTIONS } from "@/lib/demo-medicine-suggestions";
import { findCategoryBySlug } from "@/lib/medicine-categories";
import { MedicineRequestDialog } from "@/components/medicines/medicine-request-dialog";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const DEMO_CATALOGUE_DISCLOSURE =
  "These are sample medicine entries for demonstration purposes only. Live pharmacy inventory, stock and pricing are not connected.";

interface CatalogueSearchParams {
  q?: string | string[];
  category?: string | string[];
}

function normalizeParam(value: string | string[] | undefined): string {
  return typeof value === "string" ? value.trim() : "";
}

function buildMedicinesHref(categorySlug?: string, query?: string): string {
  const params = new URLSearchParams();
  const trimmedQuery = query?.trim();
  if (trimmedQuery) params.set("q", trimmedQuery);
  if (categorySlug) params.set("category", categorySlug);
  const queryString = params.toString();
  return queryString ? `${ROUTES.medicines}?${queryString}` : ROUTES.medicines;
}

export async function MedicineCatalogueResults({
  searchParams,
}: {
  searchParams: Promise<CatalogueSearchParams>;
}) {
  const { q, category } = await searchParams;
  const query = normalizeParam(q);
  const rawCategory = normalizeParam(category);
  const selectedCategory = rawCategory ? findCategoryBySlug(rawCategory) : undefined;
  const selectedCategorySlug = selectedCategory?.slug ?? "";
  const hasUnknownCategory = rawCategory.length > 0 && !selectedCategory;
  const normalizedQuery = query.toLowerCase();

  const results = hasUnknownCategory
    ? []
    : DEMO_MEDICINE_SUGGESTIONS.filter((item) => {
    const matchesCategory = selectedCategorySlug
      ? item.categorySlugs.includes(selectedCategorySlug)
      : true;
    const matchesQuery = normalizedQuery
      ? item.label.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.terms.some((term) => term.includes(normalizedQuery))
      : true;
    return matchesCategory && matchesQuery;
  });

  const hasFilters = query.length > 0 || rawCategory.length > 0;
  const showEmpty = hasUnknownCategory || results.length === 0;
  const canRequestMedicine = !hasUnknownCategory && query.length > 0 && results.length === 0;

  return (
    <Container className="py-12 sm:py-16">
      <SectionHeading
        as="h1"
        title="Explore Medicines"
        description="Browse sample medicine entries by name, composition type, or category. Use search to find a demo entry quickly."
      />

      <div className="mt-6 max-w-3xl rounded-xl border border-border bg-surface px-4 py-3">
        <p className="flex items-start gap-2 text-sm leading-relaxed text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{DEMO_CATALOGUE_DISCLOSURE}</span>
        </p>
      </div>

      <div className="mt-8 max-w-4xl">
        <MedicineCatalogueSearch
          key={`${selectedCategorySlug}::${query}`}
          initialQuery={query}
          selectedCategorySlug={selectedCategorySlug}
        />
        <MedicineCategoryFilter
          selectedCategorySlug={selectedCategorySlug}
          rawCategory={rawCategory}
          currentQuery={query}
        />
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">
            {showEmpty
              ? "No matching demo entries"
              : `${results.length} ${results.length === 1 ? "demo entry" : "demo entries"}`}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {hasFilters ? (
              <>
                {query ? (
                  <>
                    Search: <span className="font-medium text-foreground">{query}</span>
                  </>
                ) : null}
                {query && selectedCategory ? <span aria-hidden="true"> · </span> : null}
                {selectedCategory ? (
                  <>
                    Category:{" "}
                    <span className="font-medium text-foreground">{selectedCategory.name}</span>
                  </>
                ) : null}
                {hasUnknownCategory ? (
                  <>
                    Category:{" "}
                    <span className="font-medium text-foreground">{rawCategory}</span> (not a
                    known demo category)
                  </>
                ) : null}
              </>
            ) : (
              "Showing all sample medicine entries available in this demo."
            )}
          </p>
        </div>
        {hasFilters ? (
          <Link
            href={ROUTES.medicines}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Clear filters
          </Link>
        ) : null}
      </div>

      {showEmpty ? (
        <EmptyState
          className="mt-8"
          icon={<SearchX className="h-6 w-6" />}
          title="No matching demo entries found"
          description={
            hasUnknownCategory
              ? "The selected category is not part of this demo catalogue. Clear the filter to view available sample entries."
              : "Try a different medicine name or composition, choose another category, or clear your filters to see all sample entries."
          }
          action={
            <>
              {canRequestMedicine ? <MedicineRequestDialog initialMedicineName={query} /> : null}
              {hasFilters ? (
                <Link
                  href={ROUTES.medicines}
                  className={buttonVariants({ variant: canRequestMedicine ? "outline" : "primary" })}
                >
                  View all demo medicines
                </Link>
              ) : null}
              <Link href={ROUTES.home} className={buttonVariants({ variant: "outline" })}>
                Back to home
              </Link>
            </>
          }
        />
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((item) => {
            const medicineHref = buildMedicinesHref(undefined, item.label);
            return (
              <Card key={item.label} as="article" padding="md" className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-secondary"
                    aria-hidden="true"
                  >
                    <Pill className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <Badge variant="neutral" size="sm">
                    Demo item
                  </Badge>
                </div>

                <CardTitle as="h2" className="mt-4 text-base leading-snug">
                  {item.label}
                </CardTitle>
                <CardDescription className="mt-2">
                  Entry type: <span className="font-medium text-foreground">{item.category}</span>
                </CardDescription>

                <div className="mt-4 flex flex-wrap gap-2" aria-label="Demo category tags">
                  {item.categorySlugs.map((slug) => {
                    const categoryName = findCategoryBySlug(slug)?.name ?? slug;
                    const isActive = selectedCategorySlug === slug;
                    return (
                      <span
                        key={slug}
                        className={cn(
                          "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium",
                          isActive
                            ? "border-primary/20 bg-primary/10 text-primary"
                            : "border-border bg-background text-muted",
                        )}
                      >
                        {categoryName}
                      </span>
                    );
                  })}
                </div>

                <p className="mt-4 text-xs leading-relaxed text-muted">
                  Sample entry for demonstration only. Not verified pharmacy stock.
                </p>

                <div className="mt-auto border-t border-border pt-4">
                  <Link
                    href={medicineHref}
                    aria-label={`Search for ${item.label}`}
                    className={buttonVariants({ variant: "outline", size: "sm", fullWidth: true })}
                  >
                    <span>Search this medicine</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <p className="mt-8 flex items-start gap-2 border-t border-border pt-6 text-xs leading-relaxed text-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          Demo catalogue uses only existing sample medicine names already present in this project.
          No prices, stock status, manufacturers, pack sizes, ratings, or medical claims are shown.
        </span>
      </p>
    </Container>
  );
}






