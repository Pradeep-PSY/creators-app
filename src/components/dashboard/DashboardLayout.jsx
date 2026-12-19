import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import TimeTravelPanel from "./TimeTravelPanel.jsx";
import MeetingNotifications from "./MeetingNotifications.jsx";

export default function DashboardLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface font-inter text-ink">
      <Sidebar open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <header className="sticky top-0 z-30 flex h-14 items-center border-b border-card-border bg-surface px-4 lg:hidden">
        <button
          aria-label="Open navigation"
          className="flex h-10 w-10 items-center justify-center rounded-md border border-card-border"
          onClick={() => setDrawerOpen(true)}
          type="button"
        >
          <span aria-hidden="true" className="block h-4 w-5 border-y-2 border-ink" />
        </button>
      </header>
      <main className="min-h-[calc(100vh-56px)] lg:ml-[240px] lg:min-h-screen">
        <Outlet />
      </main>
      <TimeTravelPanel />
      <MeetingNotifications />
    </div>
  );
}
