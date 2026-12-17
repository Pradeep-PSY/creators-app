import { createContext, useContext, useMemo, useState } from "react";

export const SITE_COLORS = [
  { id: "purple", label: "Purple", variable: "--color-purple" },
  { id: "charcoal", label: "Charcoal", variable: "--color-charcoal" },
  { id: "orange", label: "Orange", variable: "--color-orange" },
  { id: "red", label: "Red", variable: "--color-red" },
];

export const SITE_FONTS = [
  { id: "geist", label: "Geist", variable: "--font-geist" },
  { id: "figtree", label: "Figtree", variable: "--font-figtree" },
  { id: "dm-sans", label: "DM Sans", variable: "--font-dm-sans" },
  { id: "urbanist", label: "Urbanist", variable: "--font-urbanist" },
];

const SiteThemeContext = createContext(null);

export function SiteThemeProvider({ children }) {
  const [color, setColor] = useState("purple");
  const [font, setFont] = useState("geist");
  const value = useMemo(
    () => ({ color, font, setColor, setFont }),
    [color, font],
  );

  return (
    <SiteThemeContext.Provider value={value}>
      {children}
    </SiteThemeContext.Provider>
  );
}

export function useSiteTheme() {
  const context = useContext(SiteThemeContext);
  if (context === null) {
    throw new Error("useSiteTheme must be used within a SiteThemeProvider");
  }

  return context;
}
