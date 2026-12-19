import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { getSession, setSession } from "../../lib/mockApi.js";
import { useDashboardData } from "../../context/DashboardDataContext.jsx";

const overview = [
  ["Home", "/dashboard/home"],
  ["Bookings", "/dashboard"],
  ["Messages", "/dashboard/messages"],
  ["Analytics", "/dashboard/analytics"],
];

const mainLinks = [
  ["Brands & Work", "/dashboard/brands-work", "3"],
  ["DM Automation", "/dashboard/dm-automation"],
  ["Scheduling Posts", "/dashboard/scheduling-posts"],
];

const moreLinks = [
  ["Wallet & Earnings", "/dashboard/wallet"],
  ["Learn & Earn", "/dashboard/learn"],
];

function InitialAvatar({ name, photo, size = "md" }) {
  const initials = String(name || "Creator")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (photo) {
    return (
      <img
        alt=""
        className={`rounded-full object-cover ${size === "sm" ? "h-8 w-8" : "h-9 w-9"}`}
        src={photo}
      />
    );
  }

  return (
    <span
      className={`flex items-center justify-center rounded-full bg-ink text-surface ${
        size === "sm" ? "h-8 w-8 text-xs" : "h-9 w-9 text-sm"
      }`}
    >
      {initials}
    </span>
  );
}

function Section({ label, links, onNavigate }) {
  return (
    <div className="mt-5">
      <p className="mb-2 px-3 text-[11px] font-medium tracking-wide text-ink-faint">
        {label}
      </p>
      <nav className="grid gap-1">
        {links.map(([text, to, badge]) => (
          <NavLink
            className={({ isActive }) =>
              `flex min-h-10 items-center rounded-lg px-3 text-[13px] text-ink-muted ${
                isActive
                  ? "border border-card-border bg-surface text-ink-strong"
                  : "hover:bg-surface"
              }`
            }
            end={to === "/dashboard"}
            key={to}
            onClick={(event) => onNavigate(event, to)}
            to={to}
          >
            <span>{text}</span>
            {badge ? (
              <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-badge-red px-1 text-[11px] text-surface">
                {badge}
              </span>
            ) : null}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default function Sidebar({ open, onClose, onNavigate }) {
  const navigate = useNavigate();
  const { reset } = useDashboardData();
  const [session, setSessionState] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    getSession().then(setSessionState);
  }, []);

  useEffect(() => {
    function handleOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  async function logout() {
    await setSession(null);
    navigate("/", { replace: true });
  }

  const name = session?.name || "Aanya Kapoor";
  const email = session?.email || "aanya@example.com";
  const username = session?.username || "aanya";

  function handleNavigation(event, path) {
    if (!onNavigate(path)) {
      event.preventDefault();
      return;
    }
    if (open) onClose();
  }

  return (
    <>
      {open ? (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-black/20 lg:hidden"
          onClick={onClose}
          type="button"
        />
      ) : null}
      <aside
        className={`fixed bottom-0 left-0 top-0 z-50 flex w-[240px] flex-col border-r border-card-border bg-panel px-4 py-5 transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-8 items-center gap-2 px-1 text-sm font-semibold text-ink-strong">
          <span className="h-4 w-4 rounded-[4px] bg-ink-strong" />
          Creators.app
        </div>

        <NavLink
          className="mt-4 block rounded-xl border border-card-border bg-surface p-3"
          onClick={(event) => handleNavigation(event, "/dashboard")}
          to="/dashboard"
        >
          <p className="text-[10px] font-medium text-ink-faint">YOUR WEBSITE</p>
          <div className="mt-2 flex items-center gap-2">
            <InitialAvatar name={name} photo={session?.photoDataUrl} size="sm" />
            <span className="min-w-0 flex-1 truncate text-xs text-ink">
              creators.app/{username}
            </span>
            <span aria-hidden="true" className="text-ink-faint">›</span>
          </div>
        </NavLink>

        <Section
          label="OVERVIEW"
          links={overview}
          onNavigate={handleNavigation}
        />
        <Section label="MAIN" links={mainLinks} onNavigate={handleNavigation} />
        <Section label="MORE" links={moreLinks} onNavigate={handleNavigation} />

        <div className="mt-auto" ref={menuRef}>
          {menuOpen ? (
            <div className="mb-2 rounded-lg border border-card-border bg-surface p-1 shadow-lg">
              <button
                className="min-h-10 w-full rounded-md px-3 text-left text-sm text-ink hover:bg-panel"
                onClick={logout}
                type="button"
              >
                Log out
              </button>
              <button
                className="min-h-10 w-full rounded-md px-3 text-left text-sm text-ink hover:bg-panel"
                onClick={reset}
                type="button"
              >
                Reset demo data
              </button>
            </div>
          ) : null}
          <button
            aria-expanded={menuOpen}
            className="flex min-h-[58px] w-full items-center gap-2 rounded-xl border border-card-border bg-surface px-2 text-left"
            onClick={() => setMenuOpen((openMenu) => !openMenu)}
            type="button"
          >
            <InitialAvatar name={name} photo={session?.photoDataUrl} size="sm" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold text-ink">{name}</span>
              <span className="block truncate text-[10px] text-ink-muted">{email}</span>
            </span>
            <span className="text-xs text-ink-faint">{menuOpen ? "⌃" : "⌄"}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
