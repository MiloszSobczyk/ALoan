import {
  Box,
  Button,
  MenuItem,
  Select,
  TextField,
  Typography,
  Snackbar,
  Alert,
  Fade,
} from "@mui/material";
import { useState } from "react";
import type { LoanOffer, PaymentPeriod } from "../../types/loan";
import { useLoans } from "../../context/LoanOfferContext";
import LoanSearchResults from "./LoanSearchResults";
import type { EditableFields } from "../../components/LoanCard";

export default function ExpandedSearchForm() {
  const [amount, setAmount] = useState<number>(10000);
  const [duration, setDuration] = useState<number>(12);
  const [dependents, setDependents] = useState<number>(1);
  const [paymentPeriod, setPaymentPeriod] = useState<PaymentPeriod>("Monthly");
  const [filteredOffers, setFilteredOffers] = useState<LoanOffer[]>([]);
  const [showNotification, setShowNotification] = useState<boolean>(false);
  const [showResults, setShowResults] = useState<boolean>(false);

  const loanOffers = useLoans()?.loanOffers || [];

  const detailsExtraFields: EditableFields = {
    "Credit Score": 500,
    Purpose: "",
  };

  const handleSearch = () => {
    console.log("Searching offers with:", { amount, duration, income: dependents, paymentPeriod });

    let results = loanOffers.filter((offer) => {
      const withinAmount = offer.loanAmount >= amount * 0.8 && offer.loanAmount <= amount * 1.2;
      const withinDuration = offer.duration >= duration * 0.8 && offer.duration <= duration * 1.2;
      const affordable = dependents === 0 || offer.payment <= dependents * 0.4;

      return withinAmount && withinDuration && affordable;
    });

    if (results.length === 0) {
      setShowNotification(true);
      results = loanOffers;
    }

    setFilteredOffers(results);
    setShowResults(false);
    setTimeout(() => setShowResults(true), 50);
  };

  const handleCloseNotification = (_event?: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === "clickaway") return;
    setShowNotification(false);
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
          label="Dependents"
          type="number"
          value={dependents}
          onChange={(e) => setDependents(Number(e.target.value))}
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

      <Fade in={showResults}>
        <Box>
          {filteredOffers.length > 0 && (
            <LoanSearchResults offers={filteredOffers} formExtraFields={detailsExtraFields} />
          )}
        </Box>
      </Fade>

      <Snackbar
        open={showNotification}
        autoHideDuration={4000}
        onClose={handleCloseNotification}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={handleCloseNotification} severity="warning" sx={{ width: "100%" }}>
          No suitable offers found. Perhaps look into other ones.
        </Alert>
      </Snackbar>
    </Box>
  );
}
