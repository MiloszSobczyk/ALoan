import { useState } from "react";
import { Modal, Box, TextField, Button, Typography, Stack } from "@mui/material";
import type { UserRole } from "../../context/UserContext";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

interface LoginFormProps {
  open: boolean;
  onClose: (username: UserRole) => void;
}

export default function LoginForm({ open, onClose }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const onCloseLocal = (value: UserRole) => {
    setEmail("");
    setPassword("");
    setError(false);
    onClose(value);
  };

  const handleLogin = () => {
    if ((email !== "Admin" && email !== "Bob") || password === "") {
      setError(true);
      return;
    }
    onCloseLocal(email);
  };

  return (
    <Modal open={open} onClose={onCloseLocal}>
      <Box sx={style}>
        <Typography variant="h6" mb={2}>
          Login
        </Typography>
        <Stack spacing={2}>
          <TextField
            label="Username"
            type="username"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
            helperText={error ? "Invalid user" : ""}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button variant="contained" onClick={handleLogin}>
            Sign In
          </Button>
        </Stack>
      </Box>
    </Modal>
  );
}
