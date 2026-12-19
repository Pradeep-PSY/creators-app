import { useEffect, useState } from "react";
import { formatIST } from "../../lib/time.js";

const reasons = ["I'm not available then", "Not something I offer", "Fully booked this week", "Other"];

export default function DeclineModal({ request, onCancel, onConfirm }) {
  const [reason, setReason] = useState(reasons[0]);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);

  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onCancel();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onCancel]);

  if (!request) return null;
  const date = formatIST(request.slotStart, { weekday: "short", month: "short", day: "numeric" });
  const time = formatIST(request.slotStart, { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/40 p-4">
      <section
        aria-modal="true"
        className="max-h-[calc(100dvh-32px)] w-full max-w-[520px] overflow-y-auto rounded-2xl bg-surface p-5 shadow-xl"
        role="dialog"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold">Decline {request.name.split(" ")[0]}'s request?</h2>
            <p className="mt-2 text-xs text-ink-muted">
              {date} · {time} · {request.type} · {request.duration} min · ₹{Number(request.price || request.budget).toLocaleString("en-IN")}
            </p>
          </div>
          <button aria-label="Close" className="h-9 w-9 text-ink-muted" onClick={onCancel} type="button">×</button>
        </div>
        <fieldset className="mt-5">
          <legend className="text-sm font-medium">Reason</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {reasons.map((item) => (
              <button
                aria-pressed={reason === item}
                className={`min-h-9 rounded-lg border px-3 text-xs ${
                  reason === item
                    ? "border-ink-strong bg-panel text-ink-strong"
                    : "border-border text-ink-muted"
                }`}
                key={item}
                onClick={() => setReason(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="mt-5 block text-sm">
          Message for {request.name.split(" ")[0]} <span className="text-ink-muted">(optional)</span>
          <span className="mt-1 block text-xs text-ink-muted">
            {request.name.split(" ")[0]} will see this. A short note on why helps.
          </span>
          <textarea
            className="mt-2 h-24 w-full resize-none rounded-lg border border-border p-3 text-sm"
            maxLength={300}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={'e.g. "So sorry Priya, I\'m travelling that day — would love to chat another time!"'}
            value={message}
          />
          <span className="mt-1 block text-right text-xs text-ink-muted">{message.length} / 300</span>
        </label>
        <label className="mt-3 flex items-start gap-2 text-sm">
          <input
            checked={sendLink}
            className="mt-1 h-4 w-4 accent-ink-strong"
            onChange={(event) => setSendLink(event.target.checked)}
            type="checkbox"
          />
          <span>
            Send my booking link so {request.name.split(" ")[0]} can pick another time
            <span className="mt-1 block text-xs text-ink-muted">
              They'll see your open times for the next 30 days.
            </span>
          </span>
        </label>
        <p className="mt-4 rounded-lg bg-panel p-3 text-xs text-ink-muted">
          {request.name.split(" ")[0]} gets her ₹{Number(request.price || request.budget).toLocaleString("en-IN")} back automatically.
          The slot opens up for others.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button className="min-h-10 rounded-lg px-4 text-sm" onClick={onCancel} type="button">Cancel</button>
          <button
            className="min-h-10 rounded-lg bg-danger-btn px-4 text-sm font-semibold text-surface"
            onClick={() => onConfirm({ reason, message, sendLink })}
            type="button"
          >
            Decline request
          </button>
        </div>
      </section>
    </div>
  );
}
