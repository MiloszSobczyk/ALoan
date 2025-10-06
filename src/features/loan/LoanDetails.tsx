import { useRef, useState } from "react";
import { useParams } from "react-router";
import { Box, Typography, TextField, Button, Snackbar, Alert } from "@mui/material";
import { useLoans } from "../../context/LoanOfferContext";
import { useUser } from "../../context/UserContext";

export default function LoanDetails() {
  const [submitted, setSubmitted] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);

  const { loanId } = useParams<{ loanId: string }>();
  const user = useUser();
  const loan = useLoans()?.loanOffers.find((l) => l.id === loanId);

  if (!loan) {
    return (
      <Typography variant="h6" color="error">
        Loan not found
      </Typography>
    );
  }

  const handleSubmit = () => {
    setSubmitted(true);
    setShowNotification(true);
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
            defaultValue={user.email || ""}
            inputRef={emailRef}
            fullWidth
            sx={{ mb: 2 }}
            disabled={submitted}
            slotProps={{
              inputLabel: {
                shrink: !!user.email,
              },
            }}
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
        open={showNotification}
        autoHideDuration={3000}
        onClose={() => setShowNotification(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success" sx={{ width: "100%" }}>
          Email submitted successfully!
        </Alert>
      </Snackbar>
    </>
  );
}
