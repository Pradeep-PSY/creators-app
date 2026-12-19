import { useNavigate } from "react-router-dom";
import { useNow } from "../../hooks/useNow.js";
import { formatIST } from "../../lib/time.js";

export default function RightRail({ upcoming, username }) {
  const navigate = useNavigate();
  const now = useNow();
  const next = [...upcoming]
    .filter((call) => call.end > now)
    .sort((a, b) => a.start - b.start)[0];
  const until = next ? next.start - now : 0;
  const state = !next
    ? "waiting"
    : now >= next.start
      ? "live"
      : until <= 10 * 60 * 1000
        ? "join"
        : "waiting";
  const minutes = Math.max(0, Math.ceil(until / (60 * 1000)));
  const duration = next ? (minutes > 60 ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : `${minutes}m`) : "";

  return (
    <aside className="grid content-start gap-4">
      {next ? (
        <section className="rounded-2xl bg-hero-bg p-4 text-surface">
          <p className="text-xs text-hero-sub">
            {state === "live" ? "Live now" : `Next call · in ${duration}`}
          </p>
          {state === "live" ? (
            <>
              <p className="mt-3 text-sm font-semibold">
                Live now · Started {Math.max(0, Math.floor((now - next.start) / (60 * 1000)))} min ago
              </p>
              <button
                className="mt-4 min-h-11 w-full rounded-lg bg-danger-btn text-sm font-semibold"
                onClick={() => navigate(`/call/${next.id}`)}
                type="button"
              >
                Join now
              </button>
              <p className="mt-3 text-xs text-hero-sub">{next.name} is waiting for you.</p>
            </>
          ) : (
            <>
              {state === "join" ? (
                <>
                  <span className="mt-3 inline-block rounded-full bg-live-bg px-2 py-1 text-xs text-live-fg">
                    Starts in {minutes} min
                  </span>
                  <button
                    className="mt-3 min-h-11 w-full rounded-lg bg-surface text-sm font-semibold text-ink-strong"
                    onClick={() => navigate(`/call/${next.id}`)}
                    type="button"
                  >
                    Join call
                  </button>
                </>
              ) : (
                <>
                  <button
                    className="mt-3 min-h-11 w-full cursor-not-allowed rounded-lg bg-hero-btn-bg text-sm text-surface"
                    disabled
                    type="button"
                  >
                    Opens at {formatIST(next.start - 10 * 60 * 1000, { hour: "2-digit", minute: "2-digit" })}
                  </button>
                  <p className="mt-3 text-xs text-hero-sub">
                    You can join 10 minutes before the call.
                  </p>
                </>
              )}
              <p className="mt-3 text-sm font-semibold">{next.name}</p>
              <p className="mt-1 text-xs text-hero-sub">
                {next.type} · {next.duration} min
              </p>
            </>
          )}
        </section>
      ) : null}

      <section className="rounded-2xl border border-card-border bg-surface p-4">
        <p className="text-sm font-semibold">✨ Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
        <button className="mt-3 text-xs font-semibold" type="button">
          View all ›
        </button>
      </section>

      <section className="rounded-2xl border border-card-border bg-surface p-4">
        <h2 className="text-sm font-semibold">Your booking link</h2>
        <p className="mt-2 text-xs leading-5 text-ink-muted">
          One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and tell us who they are when booking.
        </p>
        <p className="mt-3 break-all text-xs">creator.link/{username || "aanya"}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            className="min-h-10 rounded-lg border border-border text-xs"
            onClick={async (event) => {
              await navigator.clipboard?.writeText(`creator.link/${username || "aanya"}`);
              event.currentTarget.textContent = "Copied";
            }}
            type="button"
          >
            Copy
          </button>
          <button
            className="min-h-10 rounded-lg bg-ink-strong text-xs text-surface"
            onClick={() => navigate("/dashboard/brands-work")}
            type="button"
          >
            Preview booking page
          </button>
        </div>
      </section>
    </aside>
  );
}
