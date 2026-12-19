export default function AvailabilityCards({
  draft,
  setDraft,
  upcoming,
  onAddUnavailable,
}) {
  function removeUnavailable(id) {
    setDraft((current) => ({
      ...current,
      unavailable: current.unavailable.filter((item) => item.id !== id),
    }));
  }

  function updateRule(key, value) {
    setDraft((current) => ({
      ...current,
      rules: { ...current.rules, [key]: value },
    }));
  }

  return (
    <aside className="grid content-start gap-4">
      <section className="rounded-2xl border border-card-border bg-surface p-5">
        <h2 className="text-lg font-semibold">Unavailable days</h2>
        <p className="mt-1 text-xs leading-5 text-ink-muted">
          No one can book you on these days. If your AI agent is on, it still takes brand calls.
        </p>
        <div className="mt-4 grid gap-2">
          {draft.unavailable.map((item) => (
            <div className="flex items-center rounded-lg bg-panel px-3 py-3" key={item.id}>
              <div>
                <p className="text-xs font-semibold">{item.note}</p>
                <p className="mt-1 text-[11px] text-ink-muted">Unavailable all day</p>
              </div>
              <button
                aria-label={`Remove unavailable days ${item.note}`}
                className="ml-auto h-9 w-9 text-ink-muted"
                onClick={() => removeUnavailable(item.id)}
                type="button"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <button
          className="mt-3 min-h-10 w-full rounded-lg border border-border text-sm"
          onClick={onAddUnavailable}
          type="button"
        >
          Add unavailable days
        </button>
      </section>

      <section className="rounded-2xl border border-card-border bg-surface p-5">
        <h2 className="text-lg font-semibold">Booking rules</h2>
        <p className="mt-1 text-xs text-ink-muted">Recommended settings — most creators keep these.</p>
        <div className="mt-4 grid gap-3 text-sm">
          <label className="flex items-center justify-between gap-3">
            <span>Break between calls</span>
            <select
              className="min-h-9 rounded-md border border-border px-2"
              onChange={(event) => updateRule("breakMinutes", Number(event.target.value))}
              value={draft.rules.breakMinutes}
            >
              {[0,15,30].map((value) => <option key={value} value={value}>{value} min</option>)}
            </select>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span>Notice before a booking</span>
            <select
              className="min-h-9 rounded-md border border-border px-2"
              onChange={(event) => updateRule("noticeHours", Number(event.target.value))}
              value={draft.rules.noticeHours}
            >
              {[1,12,24,48].map((value) => <option key={value} value={value}>{value} hours</option>)}
            </select>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span>Book up to</span>
            <select
              className="min-h-9 rounded-md border border-border px-2"
              onChange={(event) => updateRule("bookDays", Number(event.target.value))}
              value={draft.rules.bookDays}
            >
              {[7,14,30,60].map((value) => <option key={value} value={value}>{value} days ahead</option>)}
            </select>
          </label>
          <button
            className="min-h-10 text-left text-xs text-ink"
            onClick={() => setDraft((current) => ({ ...current, rules: { breakMinutes: 15, noticeHours: 24, bookDays: 30 } }))}
            type="button"
          >
            Reset to recommended
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-card-border bg-surface p-5">
        <h2 className="text-lg font-semibold">Barter collaborations</h2>
        <p className="mt-2 break-words text-xs leading-5 text-ink-muted">
          Whether brands can offer you a product exchange deal instead of a paid one — based on your Instagram follower count.
        </p>
        <p className="mt-4 text-sm font-semibold">
          Available to you — under 10,000 Instagram followers
        </p>
        <p className="mt-2 text-xs leading-5 text-ink-muted">
          AI never takes a barter call, even if your AI agent is on. You'll handle those yourself.
        </p>
      </section>
    </aside>
  );
}
