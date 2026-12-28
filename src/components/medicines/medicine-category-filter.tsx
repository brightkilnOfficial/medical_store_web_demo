import Link from "next/link";
import { X } from "lucide-react";
import { MEDICINE_CATEGORIES } from "@/lib/medicine-categories";
import { ROUTES } from "@/lib/constants";
import { cn, FOCUS_RING } from "@/lib/utils";

interface MedicineCategoryFilterProps {
  selectedCategorySlug: string;
  rawCategory: string;
  currentQuery: string;
}

function buildMedicinesHref(categorySlug?: string, query?: string): string {
  const params = new URLSearchParams();
  const trimmedQuery = query?.trim();
  if (trimmedQuery) params.set("q", trimmedQuery);
  if (categorySlug) params.set("category", categorySlug);
  const queryString = params.toString();
  return queryString ? `${ROUTES.medicines}?${queryString}` : ROUTES.medicines;
}

/** URL-based category filter. Preserves the current search term when switching categories. */
export function MedicineCategoryFilter({
  selectedCategorySlug,
  rawCategory,
  currentQuery,
}: MedicineCategoryFilterProps) {
  const hasCategory = rawCategory.length > 0;
  const chipBase =
    "inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors duration-150";

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-foreground">Browse by category</p>
        {hasCategory ? (
          <Link
            href={buildMedicinesHref(undefined, currentQuery)}
            className={cn(
              "inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm text-muted transition-colors duration-150 hover:text-foreground",
              FOCUS_RING,
            )}
          >
            <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Clear category</span>
          </Link>
        ) : null}
      </div>

      <nav aria-label="Medicine categories" className="mt-3">
        <ul className="flex flex-wrap gap-2" role="list">
          <li>
            <Link
              href={buildMedicinesHref(undefined, currentQuery)}
              aria-current={!hasCategory ? "true" : undefined}
              className={cn(
                chipBase,
                !hasCategory
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground",
                FOCUS_RING,
              )}
            >
              All categories
            </Link>
          </li>
          {MEDICINE_CATEGORIES.map(({ slug, name }) => {
            const isActive = selectedCategorySlug === slug;
            return (
              <li key={slug}>
                <Link
                  href={buildMedicinesHref(slug, currentQuery)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    chipBase,
                    isActive
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground",
                    FOCUS_RING,
                  )}
                >
                  {name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

