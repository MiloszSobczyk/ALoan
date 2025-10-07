export type PaymentPeriod = "Monthly" | "Half-Yearly" | "Yearly";

export type LoanOffer = {
  id: string;
  bankName: string;
  interestRate: number;
  loanAmount: number;
  payment: number;
  duration: number;
  dependents: number;
  paymentPeriod: PaymentPeriod;
  income: number;
};
