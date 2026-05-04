export type TransactionSectionType = string;

export interface TransactionSection {
  type: TransactionSectionType;
  iban: string;
  amount: number;
}