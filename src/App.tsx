import { ThemeProvider, Container } from "@mui/material";
import theme from "./theme/theme";
import MainLayout from "./layouts/MainLayout";
import LoanSearchFeature from "./features/loan/LoanSearchFeature";
import Counter from "./components/Counter";
import "./index.css";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <MainLayout>
        <Container maxWidth="md">
          <Counter />
          <LoanSearchFeature />
        </Container>
      </MainLayout>
    </ThemeProvider>
  );
}

export default App;
