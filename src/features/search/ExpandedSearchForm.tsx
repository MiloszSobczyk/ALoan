import { Box, Button, MenuItem, Select, TextField, Typography } from "@mui/material";
import { useState, useContext } from "react";
import type { LoanOffer } from "../../types/loan";
import { LoanOfferContext } from "../../context/LoanOfferContext";
import LoanSearchResults from "./LoanSearchResults";

export type PaymentPeriod = "Monthly" | "Half-Yearly" | "Yearly";

export default function ExpandedSearchForm() {
  const [amount, setAmount] = useState<number>(10000);
  const [duration, setDuration] = useState<number>(12);
  const [income, setIncome] = useState<number>(0);
  const [paymentPeriod, setPaymentPeriod] = useState<PaymentPeriod>("Monthly");
  const [filteredOffers, setFilteredOffers] = useState<LoanOffer[]>([]);
  const [offersFound, setOffersFound] = useState<boolean>(true);

  const loanOfferContext = useContext(LoanOfferContext);

  if (!loanOfferContext) {
    throw new Error("ExpandedSearchForm must be used within a LoanOfferProvider");
  }

  const { loanOffers } = loanOfferContext;

  const handleSearch = () => {
    console.log("Searching offers with:", { amount, duration, income, paymentPeriod });

    let results = loanOffers.filter((offer) => {
      const withinAmount = offer.loanAmount >= amount * 0.8 && offer.loanAmount <= amount * 1.2;
      const withinDuration = offer.duration >= duration * 0.8 && offer.duration <= duration * 1.2;
      const affordable = income === 0 || offer.payment <= income * 0.4; // basic affordability check

      return withinAmount && withinDuration && affordable;
    });

    if (results.length === 0) {
      setOffersFound(false);
      results = loanOffers; // fallback to show all offers
    } else {
      setOffersFound(true);
    }

    setFilteredOffers(results);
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

        <TextField
          label="Income"
          type="number"
          value={income}
          onChange={(e) => setIncome(Number(e.target.value))}
          required
        />

        <Select
          value={paymentPeriod}
          onChange={(e) => setPaymentPeriod(e.target.value as PaymentPeriod)}
          required
        >
          <MenuItem value="Monthly">Monthly</MenuItem>
          <MenuItem value="Half-Yearly">Half-Yearly</MenuItem>
          <MenuItem value="Yearly">Yearly</MenuItem>
        </Select>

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
