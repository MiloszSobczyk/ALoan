import { Box, Typography } from "@mui/material";
import QuickSearchForm from "../../components/QuickSearchForm";
import type { LoanOffer } from "../../types/loan";
import { useState } from "react";
import { generateLoanOffers } from "../../utils/mockLoans";
import LoanResults from "./LoanResults";

export default function LoanSearchFeature() {
  const [offers, setOffers] = useState<LoanOffer[]>([]);

  const handleSearch = () => {
    const results = generateLoanOffers(5); // mock 5 offers
    setOffers(results);
  };

  return (
    <Box textAlign="center">
      <Typography variant="h4" gutterBottom>
        Find the Best Loan in Minutes
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Loan Hub helps you compare offers from different companies and choose the best option for
        you.
      </Typography>

      <QuickSearchForm onSearch={handleSearch} />

      {offers.length > 0 && <LoanResults offers={offers} />}
    </Box>
  );
}
