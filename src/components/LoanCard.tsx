import { useContext } from "react";
import { Card, CardContent, Typography } from "@mui/material";
import type { LoanOffer } from "../types/loan";
import { LoanOfferContext } from "../context/LoanOfferContext";

type Props = {
  loan: LoanOffer;
};

export default function LoanCard({ loan }: Props) {
  const loanContext = useContext(LoanOfferContext);

  if (!loanContext) {
    throw new Error("LoanCard must be used within a LoanOfferProvider");
  }

  const { selectLoan } = loanContext;

  const handleSelectLoan = (): void => {
    selectLoan(loan.id);
  };

  return (
    <Card
      sx={{
        mb: 2,
        maxWidth: 500,
        mx: "auto",
        boxShadow: 3,
        borderRadius: 2,
        transition: "0.3s",
        "&:hover": {
          boxShadow: 6,
          transform: "scale(1.05)",
          cursor: "pointer",
        },
      }}
      onClick={handleSelectLoan}
    >
      <CardContent sx={{ textAlign: "center" }}>
        <Typography variant="h6" gutterBottom>
          {loan.bankName}
        </Typography>
        <Typography variant="body2">Amount: ${loan.loanAmount.toLocaleString()}</Typography>
        <Typography variant="body2">Duration: {loan.duration} months</Typography>
        <Typography variant="body2">Interest Rate: {loan.interestRate}%</Typography>
        <Typography variant="body2">Payment: ${loan.payment.toLocaleString()}</Typography>
      </CardContent>
    </Card>
  );
}
