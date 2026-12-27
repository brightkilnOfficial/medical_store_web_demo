export interface Pharmacist {
  id: string;
  name: string | null;
  photographUrl: string | null;
  /** Null until a verified registration number is supplied. */
  registrationNumber: string | null;
  registrationCouncil: string | null;
  branchId: string | null;
}
