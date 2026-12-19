import { useNavigate } from "react-router-dom";

export default function SetupChecklist({ complete }) {
  const navigate = useNavigate();

  return (
    <section className="mt-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-[11px] font-semibold tracking-[0.12em] text-ink-muted">
          GET STARTED · 1 STEP + 1 OPTIONAL
        </p>
        <p className="text-xs text-ink-muted">{complete ? "1" : "0"} of 1 done</p>
      </div>
      <div className="grid overflow-hidden rounded-2xl border border-card-border bg-surface sm:grid-cols-2">
        <article className="border-b border-card-border p-6 sm:border-b-0 sm:border-r">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-panel text-xs font-semibold">1</span>
          <h3 className="mt-4 text-lg font-semibold">Set your hours &amp; prices</h3>
          <p className="mt-2 max-w-[420px] text-sm leading-5 text-ink-muted">
            Pick when people can book you and what each call costs — all on one page.
          </p>
          <button
            className="mt-5 min-h-11 rounded-lg bg-ink-strong px-5 text-sm font-semibold text-surface"
            onClick={() => navigate("/dashboard/availability")}
            type="button"
          >
            Set hours &amp; prices
          </button>
        </article>
        <article className="p-6">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-panel text-xs font-semibold">2</span>
          <div className="mt-4 flex items-center gap-2">
            <h3 className="text-lg font-semibold">Let AI take brand calls</h3>
            <span className="rounded-full bg-panel px-2 py-1 text-[11px] text-ink-muted">Optional</span>
          </div>
          <p className="mt-2 max-w-[420px] text-sm leading-5 text-ink-muted">
            Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.
          </p>
          <button
            className="mt-5 min-h-11 cursor-not-allowed rounded-lg bg-disabled-bg px-5 text-sm font-semibold text-disabled-fg"
            disabled
            type="button"
          >
            Coming soon
          </button>
        </article>
      </div>
    </section>
  );
}
