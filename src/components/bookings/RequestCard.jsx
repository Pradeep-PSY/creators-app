import { formatIST } from "../../lib/time.js";

export default function RequestCard({
  request,
  brand,
  selected,
  shared,
  onAccept,
  onDecline,
  onOpen,
  now,
}) {
  const remaining = request.expiresAt - now;
  const hours = Math.max(0, Math.ceil(remaining / (60 * 60 * 1000)));
  const date = formatIST(request.slotStart, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const time = formatIST(request.slotStart, {
    hour: "2-digit",
    minute: "2-digit",
  });
  const end = formatIST(
    request.slotStart + (request.duration || 30) * 60 * 1000,
    { hour: "2-digit", minute: "2-digit" },
  );

  return (
    <article
      className={`rounded-2xl border ${
        selected ? "border-ink-strong" : "border-card-border"
      } bg-surface p-4`}
    >
      <button
        className="block w-full text-left"
        onClick={() => onOpen(request)}
        type="button"
      >
        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-panel text-xs font-semibold">
            {request.name[0]}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <strong className="text-sm">{request.name}</strong>
              <span className="text-xs text-ink-muted">
                {request.type} · {request.duration} min
              </span>
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              {request.handle} · {brand
                ? request.barter
                  ? "Barter"
                  : "Brand booking"
                : request.firstTime
                  ? "First-time booking"
                  : "Booked 2 calls before"}
            </p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-sm font-semibold">
              {brand
                ? request.barter
                  ? "Barter"
                  : `₹${Number(request.budget).toLocaleString("en-IN")} budget`
                : `₹${Number(request.price).toLocaleString("en-IN")}`}
            </p>
            <p className="mt-3 rounded-full bg-warn-bg px-2 py-1 text-[11px] text-warn-text">
              Respond in {hours}h
            </p>
          </div>
        </div>
        <p className="mt-4 text-xs text-ink-muted">
          <span aria-hidden="true">▣</span> {date} · {time} – {end}
        </p>
        {shared ? (
          <p className="mt-2 text-[11px] text-ink-muted">
            1 other request for this time · the first one you accept gets the slot
          </p>
        ) : null}
        <p className="mt-3 text-sm leading-5">"{request.message}"</p>
        <p className="mt-3 text-xs font-semibold text-ink">
          View details ›
        </p>
      </button>
      <div className="mt-3 flex justify-end gap-2">
        <button
          className="min-h-10 rounded-lg border border-border px-4 text-sm"
          onClick={() => onDecline(request)}
          type="button"
        >
          Decline
        </button>
        <button
          className="min-h-10 rounded-lg bg-ink-strong px-5 text-sm font-semibold text-surface"
          onClick={() => onAccept(request)}
          type="button"
        >
          Accept
        </button>
      </div>
    </article>
  );
}
