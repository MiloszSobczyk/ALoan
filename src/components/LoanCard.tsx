import { Card, CardContent, Typography } from "@mui/material";
import type { LoanOffer } from "../types/loan";

type Props = {
  loan: LoanOffer;
};

export default function LoanCard({ loan }: Props) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{loan.bankName}</Typography>
        <Typography variant="body2">Amount: ${loan.loanAmount}</Typography>
        <Typography variant="body2">Duration: {loan.duration} months</Typography>
        <Typography variant="body2">Interest Rate: {loan.interestRate}%</Typography>
        <Typography variant="body2">Monthly Payment: ${loan.monthlyPayment}</Typography>
      </CardContent>
    </Card>
  );
}
