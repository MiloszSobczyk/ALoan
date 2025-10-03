import { Box, Typography } from "@mui/material";
import LoanCard from "../../components/LoanCard";
import type { LoanOffer } from "../../types/loan";

type Props = {
  offers: LoanOffer[];
};

export default function LoanSearchResults({ offers }: Props) {
  return (
    <Box mt={4}>
      <Typography variant="h5" gutterBottom>
        Available Loan Offers
      </Typography>
      {offers.map((loan) => (
        <LoanCard key={loan.id} loan={loan} />
      ))}
    </Box>
  );
}
