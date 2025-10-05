import { Card, CardContent, Typography } from "@mui/material";
import type { LoanOffer } from "../types/loan";
import { Link } from "react-router";

type Props = {
  loan: LoanOffer;
};

export default function LoanCard({ loan }: Props) {
  return (
    <Card
      component={Link}
      to={`/loan/${loan.id}`}
      sx={{
        mb: 2,
        maxWidth: 500,
        mx: "auto",
        boxShadow: 3,
        borderRadius: 2,
        textDecoration: "none",
        color: "inherit",
        display: "block",
        backgroundColor: "background.paper",
        transition: "0.3s",
        "&:hover": {
          boxShadow: 6,
          transform: "scale(1.05)",
          cursor: "pointer",
        },
      }}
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
