import { ChargesType } from "./enums/enums";
import { InwardRequest } from "./models/InwardRequestModel";
import { TransactionSectionType } from "./enums/enums";

const request: InwardRequest = {
  executionDate: "2026-05-04",
  charges: ChargesType.SHA,
  referenceNumber: "AB12CD34EF56",
  transactions: [
    {
      type: TransactionSectionType.SENDER,
      iban: "AE1234567890",
      amount: 1000,
    },
    {
      type: TransactionSectionType.RECEIVER,
      iban: "AE0987654321",
      amount: 1000,
    },
    {
      type: TransactionSectionType.ORDER,
      iban: "AE1122334455",
      amount: 1000,
    },
  ],
};