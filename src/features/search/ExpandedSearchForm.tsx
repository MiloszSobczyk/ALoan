import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";

export default function ExpandedSearchForm() {
  const [amount, setAmount] = useState<number | "">("");
  const [duration, setDuration] = useState<number | "">("");
  const [income, setIncome] = useState<number | "">("");
  const [expenses, setExpenses] = useState<number | "">("");
  const [dependents, setDependents] = useState<number | "">("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log({
      amount,
      duration,
      income,
      expenses,
      dependents,
    });
    alert("Mock search triggered! Check console for submitted values.");
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        p: 4,
        bgcolor: "white",
        borderRadius: 2,
        boxShadow: 3,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        width: "100%",
        maxWidth: 500,
      }}
    >
      <Typography variant="h5" gutterBottom>
        Find the Best Loan
      </Typography>

      <TextField
        label="Loan Amount"
        type="number"
        fullWidth
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />

      <TextField
        label="Duration (months)"
        type="number"
        fullWidth
        value={duration}
        onChange={(e) => setDuration(Number(e.target.value))}
      />

      <TextField
        label="Monthly Income"
        type="number"
        fullWidth
        value={income}
        onChange={(e) => setIncome(Number(e.target.value))}
      />

      <TextField
        label="Living Costs"
        type="number"
        fullWidth
        value={expenses}
        onChange={(e) => setExpenses(Number(e.target.value))}
      />

      <TextField
        label="Number of Dependents"
        type="number"
        fullWidth
        value={dependents}
        onChange={(e) => setDependents(Number(e.target.value))}
      />

      <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
        Search Offers
      </Button>
    </Box>
  );
}
