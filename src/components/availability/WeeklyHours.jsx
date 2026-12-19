import { useState } from "react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const times = [
  "6:00 AM","6:30 AM","7:00 AM","7:30 AM","8:00 AM","8:30 AM","9:00 AM","9:30 AM",
  "10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","12:30 PM","1:00 PM","1:30 PM",
  "2:00 PM","2:30 PM","3:00 PM","3:30 PM","4:00 PM","4:30 PM","5:00 PM","5:30 PM",
  "6:00 PM","6:30 PM","7:00 PM","7:30 PM","8:00 PM","8:30 PM","9:00 PM",
];

function toMinutes(value) {
  const match = value.match(/(\d+):(\d+)\s(AM|PM)/);
  if (!match) return 0;
  let minutes = Number(match[1]) % 12 * 60 + Number(match[2]);
  if (match[3] === "PM") minutes += 12 * 60;
  return minutes;
}

function RangeEditor({ range, ranges, onCancel, onSave }) {
  const parts = range.split("–");
  const [start, setStart] = useState(parts[0] || "10:00 AM");
  const [end, setEnd] = useState(parts[1]?.trim() || "1:00 PM");
  const [error, setError] = useState("");
  const used = ranges.filter((item) => item !== range);

  function save() {
    if (toMinutes(end) <= toMinutes(start)) {
      setError("End time must be after start time.");
      return;
    }
    const nextStart = toMinutes(start);
    const nextEnd = toMinutes(end);
    for (const item of used) {
      const [usedStart, usedEnd] = item.split("–").map((value) => value.trim());
      const existingStart = toMinutes(usedStart);
      const existingEnd = toMinutes(usedEnd);
      if (nextStart < existingEnd && nextEnd > existingStart) {
        setError("This range overlaps another range.");
        return;
      }
    }
    onSave(`${start}–${end}`);
  }

  return (
    <div className="relative flex flex-wrap items-center gap-2 rounded-lg border border-card-border bg-surface p-2">
      <select
        aria-label="Start time"
        className="min-h-10 rounded-lg border border-border px-2 text-sm"
        onChange={(event) => setStart(event.target.value)}
        value={start}
      >
        {times.map((time) => (
          <option key={time} value={time}>{time}</option>
        ))}
      </select>
      <span className="text-sm">–</span>
      <select
        aria-label="End time"
        className="min-h-10 rounded-lg border border-border px-2 text-sm"
        onChange={(event) => setEnd(event.target.value)}
        value={end}
      >
        {times.map((time) => (
          <option key={time} value={time}>{time}</option>
        ))}
      </select>
      <button
        aria-label="Save time"
        className="min-h-10 min-w-10 rounded-lg bg-ink-strong text-surface"
        onClick={save}
        type="button"
      >
        ✓
      </button>
      <button
        aria-label="Cancel time edit"
        className="min-h-10 min-w-10 rounded-lg border border-border"
        onClick={onCancel}
        type="button"
      >
        ×
      </button>
      {error ? <p className="basis-full text-xs text-danger" role="alert">{error}</p> : null}
    </div>
  );
}

export default function WeeklyHours({ draft, setDraft }) {
  const [editing, setEditing] = useState(null);
  const [copyDay, setCopyDay] = useState(null);

  function updateDay(dayName, updater) {
    setDraft((current) => ({
      ...current,
      weekly: current.weekly.map((day) =>
        day.day === dayName ? updater(day) : day,
      ),
    }));
  }

  function saveRange(dayName, rangeIndex, value) {
    updateDay(dayName, (day) => ({
      ...day,
      ranges: day.ranges.map((range, index) => (index === rangeIndex ? value : range)),
    }));
    setEditing(null);
  }

  function copyHours(sourceName) {
    const source = draft.weekly.find((day) => day.day === sourceName);
    setCopyDay({ sourceName, selected: draft.weekly
      .filter((day) => day.day !== sourceName && day.enabled && JSON.stringify(day.ranges) !== JSON.stringify(source.ranges))
      .map((day) => day.day) });
  }

  function applyCopy() {
    if (!copyDay) return;
    const source = draft.weekly.find((day) => day.day === copyDay.sourceName);
    setDraft((current) => ({
      ...current,
      weekly: current.weekly.map((day) =>
        copyDay.selected.includes(day.day)
          ? { ...day, enabled: true, ranges: [...source.ranges] }
          : day,
      ),
    }));
    setCopyDay(null);
  }

  return (
    <section className="rounded-2xl border border-card-border bg-surface p-5">
      <h2 className="text-lg font-semibold">Weekly hours</h2>
      <p className="mt-1 text-xs leading-5 text-ink-muted">
        Set when you're free. Fans and brands book from these hours — you approve every request.
        Brand calls follow your AI agent's hours while it's on.
      </p>
      <div className="mt-5 grid gap-3">
        {draft.weekly.map((day) => (
          <div className="grid min-h-11 items-center gap-2 sm:grid-cols-[110px_minmax(0,1fr)_58px]" key={day.day}>
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                checked={day.enabled}
                className="h-4 w-4 accent-ink-strong"
                onChange={(event) => updateDay(day.day, (current) => ({
                  ...current,
                  enabled: event.target.checked,
                  ranges: event.target.checked && current.ranges.length === 0
                    ? ["10:00 AM–1:00 PM"]
                    : current.ranges,
                }))}
                type="checkbox"
              />
              {day.day}
            </label>
            {day.enabled ? (
              <div className="flex flex-wrap gap-2">
                {day.ranges.map((range, rangeIndex) =>
                  editing?.day === day.day && editing.index === rangeIndex ? (
                    <RangeEditor
                      key={range}
                      onCancel={() => setEditing(null)}
                      onSave={(value) => saveRange(day.day, rangeIndex, value)}
                      range={range}
                      ranges={day.ranges}
                    />
                  ) : (
                    <button
                      className="min-h-9 rounded-lg border border-border px-3 text-xs"
                      key={range}
                      onClick={() => setEditing({ day: day.day, index: rangeIndex })}
                      type="button"
                    >
                      {range}
                    </button>
                  ),
                )}
                <button
                  aria-label={`Add range for ${day.day}`}
                  className="min-h-9 min-w-9 rounded-lg border border-border"
                  onClick={() => updateDay(day.day, (current) => ({
                    ...current,
                    ranges: [...current.ranges, "2:00 PM–6:00 PM"],
                  }))}
                  type="button"
                >
                  +
                </button>
              </div>
            ) : (
              <span className="text-sm text-muted-label">Unavailable</span>
            )}
            {day.enabled ? (
              <button
                className="min-h-9 text-left text-xs text-muted-label sm:text-center"
                onClick={() => copyHours(day.day)}
                type="button"
              >
                Copy
              </button>
            ) : null}
          </div>
        ))}
      </div>
      {copyDay ? (
        <div className="mt-3 rounded-xl border border-card-border bg-surface p-4 shadow-lg">
          <p className="text-sm font-semibold">Copy {copyDay.sourceName}'s hours to</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {days.filter((day) => day !== copyDay.sourceName).map((dayName) => {
              const day = draft.weekly.find((item) => item.day === dayName);
              const source = draft.weekly.find((item) => item.day === copyDay.sourceName);
              const identical = day.enabled && JSON.stringify(day.ranges) === JSON.stringify(source.ranges);
              const label = !day.enabled ? "Turns it on" : identical ? "Same hours" : "";
              return (
                <label className="flex min-h-9 items-center gap-2 text-xs text-ink-muted" key={dayName}>
                  <input
                    checked={copyDay.selected.includes(dayName)}
                    disabled={identical}
                    onChange={(event) => setCopyDay((current) => ({
                      ...current,
                      selected: event.target.checked
                        ? [...current.selected, dayName]
                        : current.selected.filter((item) => item !== dayName),
                    }))}
                    type="checkbox"
                  />
                  {dayName}
                  {label ? <span className="ml-auto text-muted-label">{label}</span> : null}
                </label>
              );
            })}
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <button className="min-h-10 rounded-lg px-3 text-sm" onClick={() => setCopyDay(null)} type="button">Cancel</button>
            <button
              className="min-h-10 rounded-lg bg-ink-strong px-3 text-sm text-surface disabled:bg-save-disabled disabled:text-disabled-fg"
              disabled={copyDay.selected.length === 0}
              onClick={applyCopy}
              type="button"
            >
              Copy to {copyDay.selected.length === 1 ? copyDay.selected[0] : `${copyDay.selected.length} days`}
            </button>
          </div>
        </div>
      ) : null}
      <div className="mt-5 rounded-lg bg-panel p-4 text-xs leading-5 text-ink-muted">
        Changes to your hours only apply to new bookings — calls already booked won't change.
        Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.
      </div>
    </section>
  );
}
