import { ThemeProvider } from "@mui/material";
import theme from "./theme/theme";
import MainLayout from "./layouts/MainLayout";
import "./index.css";
import CssBaseline from "@mui/material/CssBaseline";
import UserProvider from "./context/UserContext";
import { LoanOfferProvider } from "./context/LoanOfferContext";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <UserProvider>
        <LoanOfferProvider>
          <MainLayout></MainLayout>
        </LoanOfferProvider>
      </UserProvider>
    </ThemeProvider>
  );
}
