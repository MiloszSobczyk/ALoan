import { Box, Button, TextField, Typography } from "@mui/material";
import type { LoanOffer } from "../../types/loan";
import { useState } from "react";
import { generateLoanOffers } from "../../utils/mockLoans";
import LoanSearchResults from "./LoanSearchResults";

export default function ExpandedSearchForm() {
  const [offers, setOffers] = useState<LoanOffer[]>([]);
  const [amount, setAmount] = useState<number>(10000);
  const [duration, setDuration] = useState<number>(12);

  const handleSearch = () => {
    const results = generateLoanOffers(5);
    setOffers(results);
  };

  return (
    <Box textAlign="center">
      <Typography variant="h4" gutterBottom>
        Find the loan based on expanded parameters
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Loan Hub helps you compare offers from different companies and choose the best option for
        you.
      </Typography>

      <Box
        component="form"
        display="flex"
        flexDirection="column"
        gap={2}
        mt={3}
        maxWidth={400}
        mx="auto"
      >
        <TextField
          label="Loan Amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          required
        />
        <TextField
          label="Duration (months)"
          type="number"
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          required
        />
        <Button variant="contained" color="primary" onClick={handleSearch}>
          Search
        </Button>
      </Box>

      {offers.length > 0 && <LoanSearchResults offers={offers} />}
    </Box>
  );
}
