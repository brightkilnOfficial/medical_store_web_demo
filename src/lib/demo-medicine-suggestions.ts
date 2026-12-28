/**
 * Clearly labelled local demo data for hero search suggestions and the public demo catalogue.
 * These are illustrative names only and are not a live medicine catalogue
 * or an indication of stock availability.
 */
export interface MedicineSuggestion {
  label: string;
  category: "Brand name" | "Generic name" | "Salt composition";
  terms: readonly string[];
  /** Existing demo category slugs used for public catalogue filtering only. */
  categorySlugs: readonly string[];
}

export const DEMO_MEDICINE_SUGGESTIONS: readonly MedicineSuggestion[] = [
  {
    label: "Paracetamol 500 mg",
    category: "Salt composition",
    terms: ["paracetamol", "acetaminophen", "fever", "pain"],
    categorySlugs: ["general-medicines", "pain-relief", "cold-cough-care"],
  },
  {
    label: "Metformin 500 mg",
    category: "Generic name",
    terms: ["metformin", "diabetes"],
    categorySlugs: ["diabetes-care", "general-medicines"],
  },
  {
    label: "Amoxicillin 500 mg",
    category: "Salt composition",
    terms: ["amoxicillin", "antibiotic"],
    categorySlugs: ["general-medicines"],
  },
  {
    label: "Cetirizine 10 mg",
    category: "Generic name",
    terms: ["cetirizine", "allergy"],
    categorySlugs: ["cold-cough-care", "general-medicines"],
  },
  {
    label: "Omeprazole 20 mg",
    category: "Salt composition",
    terms: ["omeprazole", "acidity"],
    categorySlugs: ["general-medicines"],
  },
  {
    label: "Vitamin D3",
    category: "Generic name",
    terms: ["vitamin", "cholecalciferol", "d3"],
    categorySlugs: ["vitamins-nutrition", "general-medicines"],
  },
] as const;

/** Return up to five matching demo suggestions; an empty query shows the sample list. */
export function getDemoMedicineSuggestions(query: string): MedicineSuggestion[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [...DEMO_MEDICINE_SUGGESTIONS].slice(0, 5);
  }

  return DEMO_MEDICINE_SUGGESTIONS.filter(
    (item) =>
      item.label.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized) ||
      item.terms.some((term) => term.includes(normalized)),
  ).slice(0, 5);
}
