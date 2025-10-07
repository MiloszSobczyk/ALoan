import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import LoanDetailsPage from "./pages/LoanDetailsPage";
import ProfilePage from "./pages/ProfilePage";
import AdminPage from "./pages/AdminPage";
import ApprovalPage from "./pages/ApprovalPage";
import ErrorPage from "./pages/ErrorPage";
import UserProvider, { useUser, type UserRole } from "./context/UserContext";

function PrivateRoute({ role }: { role: UserRole }) {
  const user = useUser();
  return user.role === role ? <Outlet /> : <Navigate to="/error" />;
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}>
            <Route element={<PrivateRoute role="Admin" />}>
              <Route path="admin" element={<AdminPage />} />
              <Route path="approval" element={<ApprovalPage />} />
            </Route>
            <Route path="profile" element={<ProfilePage />} />
            <Route index element={<HomePage />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="loan/:loanId" element={<LoanDetailsPage />} />
            <Route path="*" element={<ErrorPage />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </UserProvider>
  </React.StrictMode>,
);
