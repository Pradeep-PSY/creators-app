import { createContext, useContext, useEffect, useState } from "react";
import { getDashboardState, resetDemoData, saveDashboardState } from "../lib/mockApi.js";

const DashboardDataContext = createContext(null);

export function DashboardDataProvider({ children }) {
  const [state, setState] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    setLoading(true);
    const nextState = await getDashboardState();
    setState(nextState);
    setLoading(false);
  }

  useEffect(() => {
    refresh();
  }, []);

  async function updateState(updater) {
    const nextState =
      typeof updater === "function" ? updater(state) : updater;
    setState(nextState);
    await saveDashboardState(nextState);
    return nextState;
  }

  async function reset() {
    const nextState = await resetDemoData();
    setState(nextState);
    window.location.reload();
  }

  return (
    <DashboardDataContext.Provider
      value={{ state, loading, refresh, updateState, reset }}
    >
      {children}
    </DashboardDataContext.Provider>
  );
}

export function useDashboardData() {
  const context = useContext(DashboardDataContext);
  if (context === null) {
    throw new Error("useDashboardData must be used within a DashboardDataProvider");
  }
  return context;
}
