export interface InwardRequest {
  executionDate: string; // ISO date string (e.g. "2026-05-04")

  charges: ChargesType;

  referenceNumber: string; 
  // constraint: alphanumeric, 12 characters (enforce via validator layer)

  transactions: TransactionSection[];
}