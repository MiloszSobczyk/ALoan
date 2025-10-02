import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import type { LoanOffer } from "../../types/loan";
import { generateLoanOffers } from "../../utils/mockLoans";
import LoanResults from "./LoanResults";

export default function QuickSearchForm() {
  const [amount, setAmount] = useState<number>(10000);
  const [duration, setDuration] = useState<number>(12);
  const [offers, setOffers] = useState<LoanOffer[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const results = generateLoanOffers(5);
    setOffers(results);
  };

  return (
    <Box textAlign="center" maxWidth={600} mx="auto" mt={3}>
      <Typography variant="h4" gutterBottom>
        Find the Best Loan in Minutes
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Loan Hub helps you compare offers from different companies and choose the best option for
        you.
      </Typography>

      {/* Form */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        display="flex"
        flexDirection="column"
        gap={2}
        mt={2}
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
        <Button type="submit" variant="contained" color="primary">
          Search
        </Button>
      </Box>

      {/* Results */}
      {offers.length > 0 && <LoanResults offers={offers} />}
    </Box>
  );
}
