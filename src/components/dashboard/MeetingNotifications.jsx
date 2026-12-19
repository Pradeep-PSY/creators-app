import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDashboardData } from "../../context/DashboardDataContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import { useNow } from "../../hooks/useNow.js";

export default function MeetingNotifications() {
  const location = useLocation();
  const navigate = useNavigate();
  const now = useNow();
  const { state } = useDashboardData();
  const { pushToast } = useToast();
  const notified = useRef(new Set());

  useEffect(() => {
    if (!state || location.pathname.startsWith("/dashboard")) return;
    const call = [...(state.upcoming || [])]
      .filter((item) => item.end > now)
      .sort((a, b) => a.start - b.start)[0];
    if (!call) return;
    const untilStart = call.start - now;
    if (untilStart <= 10 * 60 * 1000 && untilStart > 0) {
      const key = `join-${call.id}`;
      if (notified.current.has(key)) return;
      notified.current.add(key);
      pushToast(
        {
          duration: 10000,
          content: (
            <div>
              <p className="text-[10px] font-semibold text-ink-muted">STARTS IN 10 MIN</p>
              <p className="mt-1 text-sm font-semibold">Your call with {call.name} is coming up</p>
              <p className="mt-1 text-xs text-ink-muted">
                {call.name} · {call.type === "Brand" ? "Video" : call.type} · {call.duration} min
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  className="min-h-9 rounded-lg border border-border px-2 text-xs"
                  onClick={() => {
                    notified.current.delete(key);
                    window.setTimeout(() => notified.current.add(key), 5 * 60 * 1000);
                  }}
                  type="button"
                >
                  Remind me in 5 min
                </button>
                <button
                  className="min-h-9 rounded-lg bg-ink-strong px-2 text-xs text-surface"
                  onClick={() => navigate(`/call/${call.id}`)}
                  type="button"
                >
                  Open lobby
                </button>
              </div>
            </div>
          ),
        },
        "top",
      );
    }
    if (untilStart <= 0) {
      const key = `live-${call.id}`;
      if (notified.current.has(key)) return;
      notified.current.add(key);
      pushToast(
        {
          duration: 10000,
          content: (
            <div>
              <p className="text-[10px] font-semibold text-danger-btn">LIVE NOW</p>
              <p className="mt-1 text-sm font-semibold">
                {call.name} is waiting — your call has started
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  className="min-h-9 rounded-lg border border-border px-2 text-xs"
                  type="button"
                >
                  Dismiss
                </button>
                <button
                  className="min-h-9 rounded-lg bg-danger-btn px-2 text-xs text-surface"
                  onClick={() => navigate(`/call/${call.id}`)}
                  type="button"
                >
                  Join now
                </button>
              </div>
            </div>
          ),
        },
        "top",
      );
    }
  }, [location.pathname, now, state, pushToast, navigate]);

  return null;
}
