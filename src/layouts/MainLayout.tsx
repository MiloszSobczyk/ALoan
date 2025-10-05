import { useState, type ReactNode } from "react";
import mainLayoutBackground from "../assets/mainLayoutBackground.jpg";
import LoginForm from "../features/login/LoginForm";
import NavigationBar from "../features/navigation/NavigationBar";
import { Box } from "@mui/material";
import { useUserUpdate } from "../context/UserContext";
import { Outlet } from "react-router";

export default function MainLayout() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const changeUserByRole = useUserUpdate();

  return (
    <>
      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${mainLayoutBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <NavigationBar openLogin={() => setIsLoginOpen(true)} />
        <Outlet />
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
