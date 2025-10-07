import { faker } from "@faker-js/faker";
import type { LoanOffer, PaymentPeriod } from "../types/loan";

const paymentPeriods: PaymentPeriod[] = ["Monthly", "Half-Yearly", "Yearly"];

export function generateLoanOffers(count: number): LoanOffer[] {
  return Array.from({ length: count }).map(() => ({
    id: faker.string.uuid(),
    bankName: faker.company.name(),
    interestRate: faker.number.float({ min: 2, max: 15, fractionDigits: 2 }),
    loanAmount: faker.number.int({ min: 5000, max: 100000 }),
    payment: faker.number.int({ min: 200, max: 2500 }),
    duration: faker.number.int({ min: 6, max: 60 }),
    dependents: 1,
    paymentPeriod: faker.helpers.arrayElement(paymentPeriods),
    income: faker.number.int({ min: 1000, max: 10000 }),
  }));
}
