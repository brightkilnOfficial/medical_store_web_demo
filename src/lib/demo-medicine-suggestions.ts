/**
 * Clearly labelled local demo data for hero search suggestions.
 * These are illustrative names only and are not a live medicine catalogue
 * or an indication of stock availability.
 */
export interface MedicineSuggestion {
  label: string;
  category: "Brand name" | "Generic name" | "Salt composition";
  terms: readonly string[];
}

export const DEMO_MEDICINE_SUGGESTIONS: readonly MedicineSuggestion[] = [
  {
    label: "Paracetamol 500 mg",
    category: "Salt composition",
    terms: ["paracetamol", "acetaminophen", "fever", "pain"],
  },
  {
    label: "Metformin 500 mg",
    category: "Generic name",
    terms: ["metformin", "diabetes"],
  },
  {
    label: "Amoxicillin 500 mg",
    category: "Salt composition",
    terms: ["amoxicillin", "antibiotic"],
  },
  {
    label: "Cetirizine 10 mg",
    category: "Generic name",
    terms: ["cetirizine", "allergy"],
  },
  {
    label: "Omeprazole 20 mg",
    category: "Salt composition",
    terms: ["omeprazole", "acidity"],
  },
  {
    label: "Vitamin D3",
    category: "Generic name",
    terms: ["vitamin", "cholecalciferol", "d3"],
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
