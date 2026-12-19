import { useDashboardData } from "../../context/DashboardDataContext.jsx";
import { formatIST } from "../../lib/time.js";

export default function PastCallsPage() {
  const { state } = useDashboardData();
  const calls = state?.pastCalls || [];

  return (
    <main className="min-h-[calc(100vh-56px)] px-5 py-7 lg:px-8 lg:py-8">
      <h1 className="text-2xl font-semibold">Past calls</h1>
      {calls.length ? (
        <div className="mt-5 grid gap-2">
          {calls.map((call) => (
            <article
              className="flex min-h-14 items-center rounded-xl border border-card-border px-4"
              key={call.id}
            >
              <span className="font-medium">{call.name}</span>
              <span className="ml-auto text-xs text-ink-muted">
                {formatIST(call.start, { month: "short", day: "numeric" })} · {call.type} · {call.duration} min
              </span>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-5 text-sm text-ink-muted">Coming soon</p>
      )}
    </main>
  );
}
