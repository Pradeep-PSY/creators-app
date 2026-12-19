import { useNavigate } from "react-router-dom";

export default function AvailabilityHeader({
  active = "availability",
  dirty,
  isSaving,
  onBack,
  onSave,
  onTab,
  saved,
  invalidSave = false,
  username,
}) {
  const navigate = useNavigate();
  const saveDisabled = (!dirty && saved) || isSaving || invalidSave;
  const label = active === "availability" ? "Save availability" : "Save pricing";

  return (
    <header>
      <button
        className="min-h-10 text-sm text-ink-muted"
        onClick={onBack}
        type="button"
      >
        ← Bookings
      </button>
      <h1 className="mt-1 text-2xl font-semibold">Availability &amp; pricing</h1>
      <p className="mt-1 text-sm text-ink-muted">
        Set when people can book you, and what your calls cost.
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-fit rounded-lg bg-panel p-1">
          <button
            className={`min-h-9 rounded-md px-4 text-sm ${
              active === "availability"
                ? "bg-ink-strong text-surface"
                : "text-ink-muted"
            }`}
            onClick={() => onTab("availability")}
            type="button"
          >
            Availability
          </button>
          <button
            className={`min-h-9 rounded-md px-4 text-sm ${
              active === "pricing"
                ? "bg-ink-strong text-surface"
                : "text-ink-muted"
            }`}
            onClick={() => onTab("pricing")}
            type="button"
          >
            Pricing
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="min-h-10 rounded-lg border border-card-border px-3 text-xs text-ink-muted"
            type="button"
          >
            Asia/Kolkata (IST)
          </button>
          <button
            className="min-h-10 min-w-[140px] rounded-lg bg-ink-strong px-4 text-sm font-semibold text-surface disabled:cursor-not-allowed disabled:bg-save-disabled disabled:text-disabled-fg"
            disabled={saveDisabled}
            onClick={onSave}
            type="button"
          >
            {isSaving ? "Saving…" : label}
          </button>
        </div>
      </div>
      <div className="fixed bottom-4 right-4 z-20 flex min-h-12 items-center gap-3 rounded-xl border border-card-border bg-surface px-3 text-xs shadow-lg">
        <span className="hidden text-ink-muted sm:inline">Your booking page</span>
        <span>creator.link/{username || "aanya"}</span>
        <button
          className="min-h-8 rounded-md border border-border px-2"
          onClick={async (event) => {
            await navigator.clipboard?.writeText(`creator.link/${username || "aanya"}`);
            event.currentTarget.textContent = "Copied";
          }}
          type="button"
        >
          Copy
        </button>
        <button
          className="min-h-8 rounded-md bg-ink-strong px-3 text-surface"
          onClick={() => navigate("/dashboard/brands-work")}
          type="button"
        >
          ↗ Open
        </button>
      </div>
    </header>
  );
}
