import { Box, Button, TextField, Typography } from "@mui/material";
import { useState, useContext } from "react";
import type { LoanOffer } from "../../types/loan";
import { LoanOfferContext } from "../../context/LoanOfferContext";
import LoanSearchResults from "./LoanSearchResults";

export default function QuickSearchForm() {
  const [amount, setAmount] = useState<number>(10000);
  const [duration, setDuration] = useState<number>(12);
  const [filteredOffers, setFilteredOffers] = useState<LoanOffer[]>([]);
  const [offersFound, setOffersFound] = useState<boolean>(true);

  const loanOfferContext = useContext(LoanOfferContext);

  if (!loanOfferContext) {
    throw new Error("QuickSearchForm must be used within a LoanOfferProvider");
  }

  const { loanOffers } = loanOfferContext;

  const handleSearch = () => {
    console.log("Searching for offers with amount:", amount, "and duration:", duration);
    let results = loanOffers.filter((offer) => {
      const withinAmount = offer.loanAmount >= amount * 0.8 && offer.loanAmount <= amount * 1.2;
      const withinDuration = offer.duration >= duration * 0.8 && offer.duration <= duration * 1.2;
      return withinAmount && withinDuration;
    });

    if (results.length === 0) {
      setOffersFound(false);
      results = loanOffers;
    } else {
      setOffersFound(true);
    }

    setFilteredOffers(results);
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

      {!offersFound && (
        <Typography variant="body2" color="error" mt={3}>
          No suitable offers found. Perhaps look into other ones.
        </Typography>
      )}

      {filteredOffers.length > 0 && <LoanSearchResults offers={filteredOffers} />}
    </Box>
  );
}
