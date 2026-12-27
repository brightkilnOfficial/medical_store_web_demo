import { ROUTES } from "@/lib/constants";
import {
  DEMO_MEDICINE_SUGGESTIONS,
  type MedicineSuggestion,
} from "@/lib/demo-medicine-suggestions";

export interface FeaturedMedicine {
  /** Stable id derived from the existing demo suggestion label. */
  id: string;
  name: string;
  /** Existing demo classification: "Generic name" or "Salt composition". */
  entryType: MedicineSuggestion["category"];
  searchQuery: string;
  href: string;
  demoLabel: "Demo item";
}

/** Encode a medicine name for the existing /medicines?q= search route. */
export function medicineSearchHref(name: string): string {
  return `${ROUTES.medicines}?q=${encodeURIComponent(name)}`;
}

const FEATURED_LABELS = [
  "Paracetamol 500 mg",
  "Metformin 500 mg",
  "Omeprazole 20 mg",
  "Vitamin D3",
] as const;

function toId(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Featured entries derived from the existing demo search suggestions.
 * No separate medicine catalogue, manufacturer, price, stock or prescription claims.
 */
export const FEATURED_MEDICINES: readonly FeaturedMedicine[] =
  DEMO_MEDICINE_SUGGESTIONS.filter((suggestion) =>
    (FEATURED_LABELS as readonly string[]).includes(suggestion.label),
  ).map((suggestion) => ({
    id: toId(suggestion.label),
    name: suggestion.label,
    entryType: suggestion.category,
    searchQuery: suggestion.label,
    href: medicineSearchHref(suggestion.label),
    demoLabel: "Demo item",
  }));
