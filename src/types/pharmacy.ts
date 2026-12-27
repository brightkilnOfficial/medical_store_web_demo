export type DrugLicenseForm = "Form 20" | "Form 21";

export interface DrugLicenseInfo {
  form: DrugLicenseForm;
  /** Null until a verified licence number is provided by the pharmacy. */
  licenseNumber: string | null;
  issuingAuthority: string | null;
}

export interface StoreHours {
  openTime: string;
  closeTime: string;
  /** ISO 8601 or weekday-specific hours can be added when confirmed. */
  notes: string | null;
}

export interface PharmacyBranch {
  id: string;
  displayName: string;
  address: string | null;
  city: string | null;
  district: string | null;
  state: string;
  pincode: string | null;
  phone: string | null;
  hours: StoreHours | null;
  licenses: DrugLicenseInfo[];
  mapUrl: string | null;
  publicQrCodeUrl: string | null;
}

export interface StockUpdateEntry {
  /** ISO 8601 timestamp. */
  recordedAt: string;
  summary: string;
}

export interface PharmacyProfile {
  legalName: string | null;
  branches: PharmacyBranch[];
  /** ISO 8601 timestamp of the most recent verified stock update. */
  liveStockUpdatedAt: string | null;
  stockUpdateHistory: StockUpdateEntry[];
  emergencyContact: string | null;
}
