import { useEffect } from "react";
import { formatIST } from "../../lib/time.js";

export default function RequestDrawer({ request, shared, onAccept, onClose, onDecline }) {
  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!request) return null;
  const date = formatIST(request.slotStart, { weekday: "short", month: "short", day: "numeric" });
  const start = formatIST(request.slotStart, { hour: "2-digit", minute: "2-digit" });
  const end = formatIST(request.slotStart + request.duration * 60 * 1000, { hour: "2-digit", minute: "2-digit" });

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/20"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <aside
        aria-modal="true"
        className="absolute bottom-2 right-2 top-2 w-[calc(100%-16px)] max-w-[420px] overflow-y-auto rounded-l-2xl bg-surface p-5 shadow-xl"
        role="dialog"
      >
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-panel text-sm font-semibold">
            {request.name[0]}
          </span>
          <div>
            <h2 className="text-lg font-semibold">{request.name}</h2>
            <p className="mt-1 text-xs text-ink-muted">{request.handle} · Fan since Aug 2026</p>
          </div>
          <button
            aria-label="Close"
            className="ml-auto h-9 w-9 text-ink-muted"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-panel px-3 py-2">
            {request.firstTime ? "First-time booking" : "Booked 2 calls before"}
          </span>
          <span className="rounded-full bg-warn-bg px-3 py-2 text-warn-text">Respond in 22h</span>
        </div>
        <dl className="mt-5 grid gap-4 text-sm">
          <div>
            <dt className="text-xs text-ink-muted">Call</dt>
            <dd className="mt-1">{request.type} call · {request.duration} min</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-muted">When</dt>
            <dd className="mt-1">{date} · {start} – {end} IST</dd>
            {shared ? <dd className="mt-1 text-xs text-warn-text">1 other request for this time</dd> : null}
          </div>
          <div>
            <dt className="text-xs text-ink-muted">Payment</dt>
            <dd className="mt-1">₹{Number(request.price || request.budget).toLocaleString("en-IN")} paid</dd>
            <dd className="mt-1 text-xs leading-5 text-ink-muted">
              Held safely until you accept. Refunded to {request.name.split(" ")[0]} automatically if you decline.
            </dd>
          </div>
        </dl>
        <div className="mt-5 rounded-lg bg-panel p-4">
          <p className="text-xs font-medium text-ink-muted">Message from {request.name.split(" ")[0]}</p>
          <p className="mt-2 text-sm leading-5">"{request.message}"</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2">
          <button
            className="min-h-11 rounded-lg border border-danger-btn text-sm text-danger-btn"
            onClick={() => onDecline(request)}
            type="button"
          >
            Decline
          </button>
          <button
            className="min-h-11 rounded-lg bg-ink-strong text-sm font-semibold text-surface"
            onClick={() => onAccept(request)}
            type="button"
          >
            Accept
          </button>
        </div>
      </aside>
    </div>
  );
}
