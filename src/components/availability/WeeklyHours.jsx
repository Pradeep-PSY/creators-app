import { useState } from "react";
import TimeDropdown from "./TimeDropdown.jsx";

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

  function isTimeInUse(time) {
    const minutes = toMinutes(time);
    return used.some((item) => {
      const [usedStart, usedEnd] = item.split("–").map((part) => part.trim());
      return minutes >= toMinutes(usedStart) && minutes <= toMinutes(usedEnd);
    });
  }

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
    <div className="relative flex flex-wrap items-center gap-1.5 rounded-xl bg-surface-sunken p-1.5">
      <TimeDropdown
        isUnavailable={isTimeInUse}
        label="Start time"
        onSelect={setStart}
        times={times}
        value={start}
      />
      <span className="px-0.5 text-sm text-ink-muted">–</span>
      <TimeDropdown
        isUnavailable={isTimeInUse}
        label="End time"
        onSelect={setEnd}
        times={times}
        value={end}
      />
      <button
        aria-label="Save time"
        className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink-strong text-surface"
        onClick={save}
        type="button"
      >
        ✓
      </button>
      <button
        aria-label="Cancel time edit"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-ink-muted"
        onClick={onCancel}
        type="button"
      >
        ×
      </button>
      {error ? <p className="basis-full text-xs text-danger" role="alert">{error}</p> : null}
    </div>
  );
}

function formatDayList(dayNames) {
  const shortNames = dayNames.map((day) => day.slice(0, 3));
  if (shortNames.length < 2) return shortNames[0] || "";
  if (shortNames.length === 2) return shortNames.join(" and ");
  return `${shortNames.slice(0, -1).join(", ")} and ${shortNames[shortNames.length - 1]}`;
}

function CopyHoursPopover({
  copyDay,
  days,
  draft,
  onCancel,
  onChange,
  onCopy,
  sourceName,
}) {
  const source = draft.weekly.find((day) => day.day === sourceName);
  const targets = days
    .filter((dayName) => dayName !== sourceName)
    .map((dayName) => {
      const day = draft.weekly.find((item) => item.day === dayName);
      const identical =
        day.enabled && JSON.stringify(day.ranges) === JSON.stringify(source.ranges);
      return { dayName, day, identical };
    });
  const matchedDays = targets
    .filter((item) => item.identical)
    .map((item) => item.dayName);
  const summary = source.ranges.join("  ·  ");
  const selectionLabel =
    copyDay.selected.length === 1
      ? `Copy to ${copyDay.selected[0]}`
      : `Copy to ${copyDay.selected.length} days`;

  return (
    <div className="absolute left-0 top-[calc(100%+6px)] z-40 w-[min(420px,calc(100vw-48px))] rounded-xl border border-card-border bg-surface p-4 text-left shadow-xl sm:left-auto sm:right-0">
      <p className="text-sm font-semibold text-ink-strong">
        Copy {sourceName}'s hours to
      </p>
      <p className="mt-1 text-xs text-ink-muted">{summary}</p>
      {matchedDays.length > 0 ? (
        <p className="mt-3 rounded-lg bg-panel px-3 py-2 text-xs leading-4 text-ink-muted">
          {formatDayList(matchedDays)} already have these hours — nothing to copy there.
        </p>
      ) : null}
      <div className="mt-3 grid gap-1">
        {targets.map(({ dayName, day, identical }) => {
          const label = !day.enabled ? "Turns it on" : identical ? "Same hours" : "";
          return (
            <label
              className={`flex min-h-9 items-center gap-2 rounded-md px-1 text-xs ${
                identical ? "text-muted-label" : "text-ink"
              }`}
              key={dayName}
            >
              <input
                checked={identical || copyDay.selected.includes(dayName)}
                className="h-4 w-4 accent-ink-strong"
                disabled={identical}
                onChange={(event) =>
                  onChange((current) => ({
                    ...current,
                    selected: event.target.checked
                      ? [...current.selected, dayName]
                      : current.selected.filter((item) => item !== dayName),
                  }))
                }
                type="checkbox"
              />
              {dayName}
              {label ? (
                <span className="ml-auto text-[11px] text-muted-label">{label}</span>
              ) : null}
            </label>
          );
        })}
      </div>
      <p className="mt-2 text-[11px] leading-4 text-ink-subtle">
        Replaces the hours on the days you pick.
      </p>
      <div className="mt-3 flex justify-end gap-2">
        <button
          className="min-h-9 rounded-lg px-3 text-xs text-ink-muted hover:bg-surface-soft"
          onClick={onCancel}
          type="button"
        >
          Cancel
        </button>
        <button
          className="min-h-9 rounded-lg bg-ink-strong px-3 text-xs font-medium text-surface disabled:bg-save-disabled disabled:text-disabled-fg"
          disabled={copyDay.selected.length === 0}
          onClick={onCopy}
          type="button"
        >
          {selectionLabel}
        </button>
      </div>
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
    setCopyDay({
      sourceName,
      selected: draft.weekly
        .filter(
          (day) =>
            day.day !== sourceName &&
            day.enabled &&
            JSON.stringify(day.ranges) !== JSON.stringify(source.ranges),
        )
        .map((day) => day.day),
    });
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
              <div className="relative flex justify-start sm:justify-center">
                <button
                  className={`min-h-9 text-left text-xs sm:text-center ${
                    copyDay?.sourceName === day.day
                      ? "font-semibold text-ink-strong"
                      : "text-muted-label"
                  }`}
                  onClick={() =>
                    copyDay?.sourceName === day.day
                      ? setCopyDay(null)
                      : copyHours(day.day)
                  }
                  type="button"
                >
                  Copy
                </button>
                {copyDay?.sourceName === day.day ? (
                  <CopyHoursPopover
                    copyDay={copyDay}
                    days={days}
                    draft={draft}
                    onCancel={() => setCopyDay(null)}
                    onChange={setCopyDay}
                    onCopy={applyCopy}
                    sourceName={day.day}
                  />
                ) : null}
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-lg bg-panel p-4 text-xs leading-5 text-ink-muted">
        Changes to your hours only apply to new bookings — calls already booked won't change.
        Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.
      </div>
    </section>
  );
}
