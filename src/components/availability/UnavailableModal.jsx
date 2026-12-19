import { useMemo, useState } from "react";
import { useNow } from "../../hooks/useNow.js";
import { formatIST } from "../../lib/time.js";

function monthStart(now) {
  const date = new Date(now);
  date.setHours(12, 0, 0, 0);
  date.setDate(1);
  return date;
}

function dayKey(instant) {
  const date = new Date(instant);
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export default function UnavailableModal({ onCancel, onSave, upcoming }) {
  const now = useNow();
  const [month, setMonth] = useState(() => monthStart(now));
  const [range, setRange] = useState([]);
  const [note, setNote] = useState("");
  const monthYear = formatIST(month.getTime(), { month: "long", year: "numeric" });
  const todayKey = dayKey(now);

  const cells = useMemo(() => {
    const start = new Date(month);
    const offset = (start.getDay() + 6) % 7;
    start.setDate(start.getDate() - offset);
    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });
  }, [month]);

  function selectDate(date) {
    if (dayKey(date) < todayKey || date.getMonth() !== month.getMonth()) return;
    const selected = dayKey(date);
    setRange((current) => {
      if (current.length === 0) return [selected];
      if (current.length === 1) {
        const first = new Date(`${current[0].replace(/-/g, "/")} 12:00`);
        return selected >= current[0]
          ? [current[0], selected]
          : [selected, current[0]];
      }
      return [selected];
    });
  }

  const rangeStart = range[0];
  const rangeEnd = range[1] || range[0];
  const rangeText = rangeStart
    ? `${rangeStart.replace(/-/g, " / ")}${rangeEnd && rangeEnd !== rangeStart ? ` – ${rangeEnd.replace(/-/g, " / ")}` : ""}`
    : "";
  const booked = upcoming.filter((call) => {
    if (!rangeStart) return false;
    const callDate = new Date(call.start);
    const first = new Date(`${rangeStart.replace(/-/g, "/")} 12:00`);
    const last = new Date(`${(rangeEnd || rangeStart).replace(/-/g, "/")} 23:59`);
    return callDate >= first && callDate <= last;
  });

  function moveMonth(delta) {
    setMonth((current) => new Date(current.getFullYear(), current.getMonth() + delta, 1));
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/40 p-4">
      <section
        aria-modal="true"
        className="max-h-[calc(100dvh-32px)] w-full max-w-[520px] overflow-y-auto rounded-2xl bg-surface p-5"
        role="dialog"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold">Add unavailable days</h2>
            <p className="mt-1 text-xs text-ink-muted">
              Pick the days you're not available. No one can book you on these days.
            </p>
          </div>
          <button aria-label="Close" className="h-10 w-10" onClick={onCancel} type="button">×</button>
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between">
            <button className="h-10 w-10" onClick={() => moveMonth(-1)} type="button">‹</button>
            <p className="text-sm font-semibold">{monthYear}</p>
            <button className="h-10 w-10" onClick={() => moveMonth(1)} type="button">›</button>
          </div>
          <div className="mt-2 grid grid-cols-7 text-center text-[11px] text-ink-muted">
            {["Mo","Tu","We","Th","Fr","Sa","Su"].map((day) => <span key={day}>{day}</span>)}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-y-1">
            {cells.map((date) => {
              const key = dayKey(date);
              const selected = range.includes(key);
              const past = key < todayKey;
              const outside = date.getMonth() !== month.getMonth();
              return (
                <button
                  className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full text-xs ${
                    selected ? "bg-ink-strong text-surface" : outside ? "text-ink-faint" : "text-ink"
                  } ${past ? "cursor-not-allowed opacity-40" : ""}`}
                  disabled={past || outside}
                  key={key}
                  onClick={() => selectDate(date)}
                  type="button"
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>
        </div>
        {rangeStart ? (
          <div className="mt-4 rounded-lg bg-range-bar px-4 py-3 text-sm">
            {rangeText}
          </div>
        ) : null}
        {booked.length ? (
          <div className="mt-4 rounded-lg bg-warn-bg p-3 text-xs text-warn-text" role="alert">
            <strong>{booked.length} booked calls fall on these days</strong>
            {booked.map((call) => (
              <p className="mt-2" key={call.id}>
                {call.name} · {formatIST(call.start, { weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })} · {call.type}
              </p>
            ))}
            <p className="mt-2">
              These calls stay booked. If you can't make one, cancel it from Upcoming — they'll get your booking link to pick another time.
            </p>
          </div>
        ) : null}
        <label className="mt-4 block text-sm">
          Note for yourself (optional)
          <input
            className="mt-2 h-11 w-full rounded-lg border border-border px-3"
            onChange={(event) => setNote(event.target.value)}
            placeholder="Goa shoot"
            value={note}
          />
        </label>
        <div className="mt-5 flex justify-end gap-2">
          <button className="min-h-10 rounded-lg px-4 text-sm" onClick={onCancel} type="button">Cancel</button>
          <button
            className="min-h-10 rounded-lg bg-ink-strong px-4 text-sm text-surface disabled:bg-save-disabled disabled:text-disabled-fg"
            disabled={!rangeStart}
            onClick={() => onSave({ start: rangeStart, end: rangeEnd, note })}
            type="button"
          >
            Add unavailable days
          </button>
        </div>
      </section>
    </div>
  );
}
