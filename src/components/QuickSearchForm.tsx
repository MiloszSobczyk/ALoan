import { Box, Button, TextField } from "@mui/material";
import { useState } from "react";

type Props = {
  onSearch: () => void;
};

export default function QuickSearchForm({ onSearch }: Props) {
  const [amount, setAmount] = useState<number>(10000);
  const [duration, setDuration] = useState<number>(12);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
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
      <Button type="submit" variant="contained" color="primary">
        Search
      </Button>
    </Box>
  );
}
