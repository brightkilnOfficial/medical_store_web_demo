"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { SearchInput } from "@/components/ui/search-input";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import { cn, FOCUS_RING } from "@/lib/utils";

interface MedicineCatalogueSearchProps {
  initialQuery: string;
  selectedCategorySlug: string;
}

/** URL-driven catalogue search. Preserves the active category filter on submit. */
export function MedicineCatalogueSearch({
  initialQuery,
  selectedCategorySlug,
}: MedicineCatalogueSearchProps) {
  const router = useRouter();
  const [value, setValue] = useState(initialQuery);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    const trimmed = value.trim();
    if (trimmed) params.set("q", trimmed);
    if (selectedCategorySlug) params.set("category", selectedCategorySlug);
    const queryString = params.toString();
    router.push(queryString ? `${ROUTES.medicines}?${queryString}` : ROUTES.medicines);
  }

  const hasQuery = initialQuery.trim().length > 0;

  return (
    <form onSubmit={handleSubmit} className="w-full" role="search" aria-label="Search demo medicines">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <SearchInput
          label="Search medicines"
          placeholder="Search by medicine name or composition..."
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onClear={() => setValue("")}
          autoComplete="off"
          spellCheck={false}
          containerClassName="min-w-0 flex-1"
          className="min-h-12 bg-surface"
        />
        <button
          type="submit"
          className={cn(
            buttonVariants({ variant: "primary", size: "md" }),
            "w-full shrink-0 cursor-pointer sm:w-auto sm:min-h-12 sm:self-end",
          )}
        >
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Search</span>
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        {hasQuery ? (
          <button
            type="button"
            onClick={() => {
              const params = new URLSearchParams();
              if (selectedCategorySlug) params.set("category", selectedCategorySlug);
              const queryString = params.toString();
              router.push(queryString ? `${ROUTES.medicines}?${queryString}` : ROUTES.medicines);
            }}
            className={cn(
              "inline-flex min-h-11 items-center gap-1.5 rounded-lg text-muted transition-colors duration-150 hover:text-foreground",
              FOCUS_RING,
            )}
          >
            <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Clear search</span>
          </button>
        ) : (
          <p className="text-xs leading-relaxed text-muted">
            Search is limited to the demo entries shown on this page.
          </p>
        )}
      </div>
    </form>
  );
}
