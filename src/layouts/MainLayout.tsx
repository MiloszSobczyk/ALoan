import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";
import { useState } from "react";
import mainLayoutBackground from "../assets/mainLayoutBackground.jpg";
import LoginForm from "../features/login/LoginForm";

type Props = {
  children: React.ReactNode;
  onNavigate?: (view: "main" | "search") => void;
};

export default function MainLayout({ children, onNavigate }: Props) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <>
      <AppBar
        position="static"
        sx={{ background: "rgba(25, 118, 210, 0.9)", zIndex: 1, boxShadow: "none" }}
      >
        <Toolbar>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, cursor: "pointer", userSelect: "none" }}
            onClick={() => onNavigate?.("main")}
          >
            Loan Hub
          </Typography>
          <Button color="inherit" onClick={() => onNavigate?.("search")}>
            Search
          </Button>
          <Button color="inherit" onClick={() => setIsLoginOpen(true)}>
            Login
          </Button>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage: `url(${mainLayoutBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <Box
          sx={{ position: "absolute", inset: 0, bgcolor: "rgba(255, 255, 255, 0.85)", zIndex: 0 }}
        />

        <Container sx={{ mt: 0, position: "relative", zIndex: 1 }}>{children}</Container>
      </Box>

      <LoginForm open={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}
