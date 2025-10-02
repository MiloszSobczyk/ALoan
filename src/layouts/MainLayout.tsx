import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";
import { useState, type ReactNode } from "react";
import mainLayoutBackground from "../assets/mainLayoutBackground.jpg";
import LoginForm from "../features/login/LoginForm";

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <>
      <AppBar
        position="static"
        sx={{
          background: "rgba(25, 118, 210, 0.9)",
          zIndex: 1,
          boxShadow: "none",
        }}
      >
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Loan Hub
          </Typography>
          <Button color="inherit">Search</Button>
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
        {/* Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(255, 255, 255, 0.85)",
            zIndex: 0,
          }}
        />

        {/* Solid AppBar */}

        {/* Main content directly below AppBar */}
        <Container
          maxWidth="md"
          sx={{
            mt: 0,
            position: "relative",
            zIndex: 1,
          }}
        >
          {children}
        </Container>
      </Box>
      <LoginForm open={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}
