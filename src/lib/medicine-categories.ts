import type { LucideIcon } from "lucide-react";
import {
  Apple,
  Baby,
  Bandage,
  Droplets,
  HeartPulse,
  Pill,
  ShowerHead,
  Wind,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";

export interface MedicineCategory {
  /** Stable slug used in /medicines?category=<slug>. */
  slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
  href: string;
}

/** Honest disclosure shown wherever category browsing appears. */
export const CATEGORY_DEMO_NOTICE =
  "Category browsing is a demo. Live inventory and category filtering are not connected.";

export const PRESCRIPTION_SAFETY_NOTE =
  "Some medicines require a valid prescription. Follow your healthcare professional's advice.";

/** Build a predictable, encoded category browsing URL. */
export function categoryHref(slug: string): string {
  return `${ROUTES.medicines}?category=${encodeURIComponent(slug)}`;
}

const CATEGORY_DATA: readonly Omit<MedicineCategory, "href">[] = [
  {
    slug: "general-medicines",
    name: "General Medicines",
    description: "Everyday medicines and general pharmacy essentials.",
    icon: Pill,
  },
  {
    slug: "diabetes-care",
    name: "Diabetes Care",
    description: "Supplies for diabetes monitoring and daily care.",
    icon: Droplets,
  },
  {
    slug: "heart-care",
    name: "Heart Care",
    description: "Heart health and cardiovascular care products.",
    icon: HeartPulse,
  },
  {
    slug: "cold-cough-care",
    name: "Cold & Cough Care",
    description: "Comfort products for cold, cough and breathing.",
    icon: Wind,
  },
  {
    slug: "pain-relief",
    name: "Pain Relief",
    description: "Everyday pain relief and comfort products.",
    icon: Bandage,
  },
  {
    slug: "vitamins-nutrition",
    name: "Vitamins & Nutrition",
    description: "Vitamins, supplements and nutrition products.",
    icon: Apple,
  },
  {
    slug: "baby-mother-care",
    name: "Baby & Mother Care",
    description: "Care products for mothers and young children.",
    icon: Baby,
  },
  {
    slug: "personal-care",
    name: "Personal Care",
    description: "Everyday hygiene and personal care essentials.",
    icon: ShowerHead,
  },
] as const;

/** Demo browsing categories only; not confirmed inventory or recommendations. */
export const MEDICINE_CATEGORIES: readonly MedicineCategory[] = CATEGORY_DATA.map(
  (category) => ({
    ...category,
    href: categoryHref(category.slug),
  }),
);

export function findCategoryBySlug(slug: string): MedicineCategory | undefined {
  return MEDICINE_CATEGORIES.find((category) => category.slug === slug);
}
