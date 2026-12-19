import { useEffect, useRef, useState } from "react";

export default function TimeDropdown({
  label,
  value,
  times,
  isUnavailable,
  onSelect,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    rootRef.current
      ?.querySelector('[role="option"][aria-selected="true"]')
      ?.scrollIntoView({ block: "center" });
  }, [open, value]);

  useEffect(() => {
    if (!open) return undefined;
    function closeOutside(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }
    function closeOnEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div className="relative" ref={rootRef}>
      <button
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={label}
        className={`flex min-h-10 min-w-[108px] items-center justify-between gap-2 rounded-lg border bg-surface px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong ${
          open ? "border-ink-strong ring-1 ring-ink-strong" : "border-border"
        }`}
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        {value}
        <span aria-hidden="true" className="text-ink-muted">⌄</span>
      </button>
      {open ? (
        <div
          aria-label={label}
          className="absolute left-0 top-[calc(100%+6px)] z-50 w-[168px] overflow-hidden rounded-xl border border-card-border bg-surface shadow-xl"
          role="listbox"
        >
          <div className="max-h-[276px] overflow-y-auto p-1.5">
            {times.map((time) => {
              const unavailable = isUnavailable(time) && time !== value;
              const selected = time === value;
              return (
                <button
                  aria-disabled={unavailable || undefined}
                  aria-selected={selected}
                  className={`flex min-h-10 w-full items-center justify-between rounded-lg px-2.5 text-left text-sm disabled:cursor-not-allowed ${
                    selected
                      ? "bg-surface-sunken font-semibold text-ink-strong"
                      : unavailable
                        ? "cursor-not-allowed text-disabled-fg"
                        : "text-ink hover:bg-surface-soft"
                  }`}
                  disabled={unavailable}
                  key={time}
                  onClick={() => {
                    if (unavailable) return;
                    onSelect(time);
                    setOpen(false);
                  }}
                  role="option"
                  type="button"
                >
                  {time}
                  {unavailable ? (
                    <span className="text-[11px] text-muted-label">In use</span>
                  ) : selected ? (
                    <span aria-hidden="true">✓</span>
                  ) : null}
                </button>
              );
            })}
          </div>
          <p className="border-t border-border px-2.5 py-2 text-[11px] leading-4 text-ink-subtle">
            Times already in your hours are greyed out.
          </p>
        </div>
      ) : null}
    </div>
  );
}
