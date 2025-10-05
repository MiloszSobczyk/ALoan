import { useContext, useState, useEffect } from "react";
import { useParams } from "react-router";
import { Box, Typography, TextField, Button, Snackbar, Alert } from "@mui/material";
import { LoanOfferContext } from "../../context/LoanOfferContext";
import { useUser } from "../../context/UserContext";

export default function LoanDetails() {
  const { loanId } = useParams<{ loanId: string }>();
  const loanContext = useContext(LoanOfferContext);
  const user = useUser();

  if (!loanContext) {
    throw new Error("LoanDetails must be used within a LoanOfferProvider");
  }

  const { loanOffers } = loanContext;
  const [loan, setLoan] = useState(loanOffers.find((l) => l.id === loanId) || null);
  const [email, setEmail] = useState(user.email || "");
  const [submitted, setSubmitted] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  useEffect(() => {
    const found = loanOffers.find((l) => l.id === loanId);
    setLoan(found || null);
  }, [loanId, loanOffers]);

  useEffect(() => {
    if (user.email && email === "") {
      setEmail(user.email);
    }
  }, [user.email, email]);

  if (!loan) {
    return (
      <Typography variant="h6" color="error">
        Loan not found
      </Typography>
    );
  }

  const handleSubmit = () => {
    setSubmitted(true);
    setNotificationOpen(true);
  };

  return (
    <>
      <Box
        sx={{
          maxWidth: 600,
          mx: "auto",
          mt: 5,
          p: 3,
          backgroundColor: "background.paper",
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Typography variant="h5" gutterBottom>
          {loan.bankName}
        </Typography>
        <Typography variant="body1">Amount: ${loan.loanAmount.toLocaleString()}</Typography>
        <Typography variant="body1">Duration: {loan.duration} months</Typography>
        <Typography variant="body1">Interest Rate: {loan.interestRate}%</Typography>
        <Typography variant="body1">Payment: ${loan.payment.toLocaleString()}</Typography>

        <Box sx={{ mt: 3, mb: 1, borderBottom: "1px solid #ccc" }} />

        <Box>
          <Typography variant="h6" gutterBottom>
            Enter your email
          </Typography>
          <TextField
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            sx={{ mb: 2 }}
            disabled={submitted}
          />
          <Button
            variant="contained"
            fullWidth
            sx={{ mb: 2 }}
            onClick={handleSubmit}
            disabled={submitted}
          >
            {submitted ? "Submitted" : "Submit"}
          </Button>
          {!user.email && !submitted && (
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="body2">Or login to autofill</Typography>
            </Box>
          )}
        </Box>
      </Box>

      <Snackbar
        open={notificationOpen}
        autoHideDuration={3000}
        onClose={() => setNotificationOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success" sx={{ width: "100%" }}>
          Email submitted successfully!
        </Alert>
      </Snackbar>
    </>
  );
}
