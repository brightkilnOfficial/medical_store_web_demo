export type MedicineCategory =
  | "prescription"
  | "over-the-counter"
  | "vitamins-and-supplements"
  | "ayurveda"
  | "medical-devices"
  | "personal-care";

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface Medicine {
  id: string;
  brandName: string;
  genericComposition: string;
  manufacturer: string | null;
  category: MedicineCategory;
  packSize: string | null;
  stockStatus: StockStatus;
  requiresPrescription: boolean;
  /** ISO 8601 timestamp of the last recorded stock update. */
  lastStockUpdatedAt: string | null;
}
