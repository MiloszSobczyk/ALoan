import { ThemeProvider, Container } from "@mui/material";
import theme from "./theme/theme";
import MainLayout from "./layouts/MainLayout";
import LoanSearchFeature from "./features/loan/LoanSearchFeature";
import Counter from "./components/Counter";
import "./index.css";
import CssBaseline from "@mui/material/CssBaseline";
import UserProvider from "./context/UserContext";
function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <UserProvider>
        <MainLayout>
          <Container maxWidth="md">
            <Counter />
            <LoanSearchFeature />
          </Container>
        </MainLayout>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
