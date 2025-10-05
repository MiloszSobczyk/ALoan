import { useState } from "react";
import mainLayoutBackground from "../assets/mainLayoutBackground.jpg";
import LoginForm from "../features/login/LoginForm";
import NavigationBar from "../features/navigation/NavigationBar";
import { Box } from "@mui/material";
import { useUserUpdate } from "../context/UserContext";
import Counter from "../components/Counter";
import QuickSearchForm from "../features/search/QuickSearchForm";
import ExpandedSearchForm from "../features/search/ExpandedSearchForm";

export type View = "main" | "expandedSearch" | "fillDetails";

export default function MainLayout() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [currentView, setCurrentView] = useState<View>("main");
  const changeUserByRole = useUserUpdate();

  const renderView = () => {
    switch (currentView) {
      case "main":
        return (
          <>
            <Counter />
            <QuickSearchForm />
          </>
        );
      case "expandedSearch":
        return <ExpandedSearchForm />;
      case "fillDetails":
        return <></>;
      default:
        return <></>;
    }
  };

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
        <NavigationBar openLogin={() => setIsLoginOpen(true)} setCurrentView={setCurrentView} />
        {renderView()}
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
