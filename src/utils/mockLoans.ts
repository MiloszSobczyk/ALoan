import { faker } from "@faker-js/faker";
import type { LoanOffer } from "../types/loan";

export function generateLoanOffers(count: number): LoanOffer[] {
  return Array.from({ length: count }).map(() => ({
    id: faker.string.uuid(),
    bankName: faker.company.name(),
    interestRate: faker.number.float({ min: 2, max: 15, fractionDigits: 2 }),
    loanAmount: faker.number.int({ min: 5000, max: 100000 }),
    monthlyPayment: faker.number.int({ min: 200, max: 2500 }),
    duration: faker.number.int({ min: 6, max: 60 }),
  }));
}
