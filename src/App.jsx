import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SiteThemeProvider } from "./context/SiteThemeContext.jsx";
import WebsitePreviewPage from "./components/website/WebsitePreviewPage.jsx";
import LandingPage from "./pages/LandingPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <SiteThemeProvider>
        <Routes>
          <Route element={<LandingPage />} path="/" />
          <Route element={<WebsitePreviewPage />} path="/website-preview" />
          <Route element={<main>Dashboard</main>} path="/dashboard" />
        </Routes>
      </SiteThemeProvider>
    </BrowserRouter>
  );
}
