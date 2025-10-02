import { ThemeProvider } from "@mui/material";
import theme from "./theme/theme";
import MainLayout from "./layouts/MainLayout";
import Counter from "./components/Counter";
import { useState } from "react";
import QuickSearchForm from "./features/search/QuickSearchForm.tsx";
import ExpandedSearchForm from "./features/search/ExpandedSearchForm";

function App() {
  const [activeView, setActiveView] = useState<"main" | "search">("main");

  return (
    <ThemeProvider theme={theme}>
      <MainLayout onNavigate={setActiveView}>
        {activeView === "main" && (
          <>
            <Counter />
            <QuickSearchForm />
          </>
        )}

        {activeView === "search" && <ExpandedSearchForm />}
      </MainLayout>
    </ThemeProvider>
  );
}

export default App;
