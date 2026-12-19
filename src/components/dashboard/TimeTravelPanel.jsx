import { resetNow, shiftNow, useNow } from "../../hooks/useNow.js";
import { formatIST } from "../../lib/time.js";

const shifts = [
  ["+5 min", 5],
  ["+30 min", 30],
  ["+1 h", 60],
  ["+1 day", 24 * 60],
];

export default function TimeTravelPanel() {
  const now = useNow();
  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <div className="fixed bottom-3 left-3 z-[130] flex max-w-[300px] flex-wrap items-center gap-1 rounded-lg border border-card-border bg-surface p-2 text-xs shadow-lg">
      <span className="w-full text-ink-muted">
        {formatIST(now, { hour: "2-digit", minute: "2-digit" })} IST
      </span>
      {shifts.map(([label, minutes]) => (
        <button
          className="rounded-md border border-card-border px-2 py-1"
          key={label}
          onClick={() => shiftNow(minutes * 60 * 1000)}
          type="button"
        >
          {label}
        </button>
      ))}
      <button
        className="rounded-md border border-card-border px-2 py-1"
        onClick={resetNow}
        type="button"
      >
        Reset
      </button>
    </div>
  );
}
