import { BrowserRouter, Route, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LandingPage />} path="/" />
        <Route
          element={<main>TEMP: website preview (Phase 11)</main>}
          path="/website-preview"
        />
      </Routes>
    </BrowserRouter>
  );
}
