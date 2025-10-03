import { useState, type ReactNode } from "react";
import mainLayoutBackground from "../assets/mainLayoutBackground.jpg";
import LoginForm from "../features/login/LoginForm";
import NavigationBar from "../components/NavigationBar";
import { Box, Container } from "@mui/material";
import { useUserUpdate } from "../context/UserContext";

interface Props {
  children: ReactNode;
}

export default function MainLayout({ children }: Props) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const changeUserByRole = useUserUpdate();
  return (
    <>
      <NavigationBar openLogin={() => setIsLoginOpen(true)} />
      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${mainLayoutBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        {children}
      </Box>
      <LoginForm
        open={isLoginOpen}
        onClose={(userRole) => {
          changeUserByRole(userRole);
          setIsLoginOpen(false);
        }}
      />
    </>
  );
}
