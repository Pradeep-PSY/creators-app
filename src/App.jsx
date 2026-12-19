import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { SiteThemeProvider } from "./context/SiteThemeContext.jsx";
import WebsitePreviewPage from "./components/website/WebsitePreviewPage.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import { getSession } from "./lib/mockApi.js";
import DashboardLayout from "./components/dashboard/DashboardLayout.jsx";
import BookingsPage from "./components/bookings/BookingsPage.jsx";
import AvailabilityPage from "./components/availability/AvailabilityPage.jsx";
import PricingPage from "./components/pricing/PricingPage.jsx";
import PastCallsPage from "./components/bookings/PastCallsPage.jsx";

function PlaceholderPage({ title }) {
  return (
    <main className="min-h-screen bg-surface p-6 font-inter">
      <h1 className="text-2xl font-semibold text-ink">{title}</h1>
      {title === "Dashboard" ? null : <p className="mt-2 text-ink-muted">Coming soon</p>}
    </main>
  );
}

function ProtectedRoutes() {
  const [session, setSessionState] = useState(undefined);

  useEffect(() => {
    getSession().then(setSessionState);
  }, []);

  if (session === undefined) {
    return null;
  }
  if (!session?.profileComplete) {
    return <Navigate replace to="/" />;
  }
  return <Outlet />;
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteThemeProvider>
        <Routes>
          <Route element={<LandingPage />} path="/" />
          <Route element={<WebsitePreviewPage />} path="/website-preview" />
          <Route element={<ProtectedRoutes />}>
            <Route element={<DashboardLayout />}>
              <Route element={<BookingsPage />} path="/dashboard" />
              <Route element={<AvailabilityPage />} path="/dashboard/availability" />
              <Route element={<PricingPage />} path="/dashboard/pricing" />
              <Route element={<PastCallsPage />} path="/dashboard/past-calls" />
              <Route element={<PlaceholderPage title="Home" />} path="/dashboard/home" />
              <Route element={<PlaceholderPage title="Messages" />} path="/dashboard/messages" />
              <Route element={<PlaceholderPage title="Analytics" />} path="/dashboard/analytics" />
              <Route element={<PlaceholderPage title="Brands & Work" />} path="/dashboard/brands-work" />
              <Route element={<PlaceholderPage title="DM Automation" />} path="/dashboard/dm-automation" />
              <Route element={<PlaceholderPage title="Scheduling Posts" />} path="/dashboard/scheduling-posts" />
              <Route element={<PlaceholderPage title="Wallet & Earnings" />} path="/dashboard/wallet" />
              <Route element={<PlaceholderPage title="Learn & Earn" />} path="/dashboard/learn" />
              <Route element={<main className="p-6 font-inter text-ink">Meeting room — coming soon</main>} path="/call/:id" />
            </Route>
          </Route>
        </Routes>
      </SiteThemeProvider>
    </BrowserRouter>
  );
}
