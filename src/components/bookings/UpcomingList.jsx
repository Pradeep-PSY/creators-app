import { useNavigate } from "react-router-dom";
import { useNow } from "../../hooks/useNow.js";
import { formatIST } from "../../lib/time.js";

function callState(call, now) {
  const untilStart = call.start - now;
  if (now >= call.end) return "ended";
  if (now >= call.start) return "live";
  if (untilStart <= 10 * 60 * 1000) return "join";
  return "waiting";
}

export default function UpcomingList({ upcoming, onJoin }) {
  const navigate = useNavigate();
  const now = useNow();
  const sorted = [...upcoming].sort((a, b) => a.start - b.start);

  return (
    <section className="mt-6 rounded-2xl border border-card-border bg-surface p-4">
      <h2 className="text-xs font-semibold">
        UPCOMING <span className="ml-1 rounded-full bg-panel px-2 py-1">{sorted.length}</span>
      </h2>
      <div className="mt-3 grid gap-2">
        {sorted.map((call) => {
          const date = new Date(call.start);
          const today = new Date(now);
          const isToday =
            date.getFullYear() === today.getFullYear() &&
            date.getMonth() === today.getMonth() &&
            date.getDate() === today.getDate();
          const state = callState(call, now);
          const untilStart = Math.max(0, call.start - now);
          const minutes = Math.ceil(untilStart / (60 * 1000));
          const status =
            state === "live"
              ? "Live"
              : state === "join"
                ? `Starts in ${minutes} min`
                : `Starts in ${Math.ceil(minutes / 60)}h`;

          return (
            <article
              className="grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-card-border p-3"
              key={call.id}
            >
              <div
                className={`flex h-12 flex-col items-center justify-center rounded-lg text-center ${
                  isToday ? "bg-ink-strong text-surface" : "bg-panel text-ink"
                }`}
              >
                <span className="text-[9px] font-semibold">
                  {isToday ? "TODAY" : formatIST(call.start, { weekday: "short" }).toUpperCase()}
                </span>
                <strong className="text-sm">{formatIST(call.start, { day: "numeric" })}</strong>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-panel text-xs">
                    {call.name[0]}
                  </span>
                  <strong className="truncate text-sm">{call.name}</strong>
                </div>
                <p className="mt-1 text-xs text-ink-muted">
                  {formatIST(call.start, { hour: "2-digit", minute: "2-digit" })}–
                  {formatIST(call.end, { hour: "2-digit", minute: "2-digit" })} · {call.type === "Brand" ? "Video" : call.type} · {call.duration} min · ₹{Number(call.price).toLocaleString("en-IN")}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {state === "live" ? (
                  <button
                    className="min-h-9 rounded-lg bg-danger-btn px-3 text-xs font-semibold text-surface"
                    onClick={() => onJoin(call)}
                    type="button"
                  >
                    Join now
                  </button>
                ) : state === "join" ? (
                  <>
                    <span className="rounded-full bg-live-bg px-2 py-1 text-[11px] text-live-fg">{status}</span>
                    <button
                      className="min-h-9 rounded-lg bg-ink-strong px-3 text-xs text-surface"
                      onClick={() => onJoin(call)}
                      type="button"
                    >
                      Join call
                    </button>
                  </>
                ) : (
                  <span className="text-xs text-ink-muted">{status}</span>
                )}
                <button
                  aria-label={`Details for ${call.name}`}
                  className="min-h-9 rounded-lg border border-border px-3 text-xs"
                  onClick={() => navigate(`/call/${call.id}`)}
                  type="button"
                >
                  Details
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
