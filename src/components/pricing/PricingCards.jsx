export default function PricingCards({ draft, setDraft }) {
  const enabledItems = [
    ["Video call", draft.types.video],
    ["Voice call", draft.types.voice],
  ].filter(([, type]) => type.enabled);

  return (
    <aside className="grid content-start gap-4">
      <section className="rounded-2xl border border-card-border bg-surface p-5">
        <h2 className="text-lg font-semibold">Brand calls</h2>
        <label className="mt-4 block text-sm text-ink-muted">
          Minimum budget
          <span className="mt-2 flex h-11 items-center rounded-lg border border-border px-3 text-ink">
            <span className="mr-1">₹</span>
            <input
              className="min-w-0 flex-1 outline-none"
              inputMode="numeric"
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  minimumBrandBudget: event.target.value.replace(/\D/g, ""),
                }))
              }
              value={draft.minimumBrandBudget}
            />
          </span>
        </label>
        <p className="mt-2 text-xs leading-5 text-ink-muted">
          Brands below this budget can't request a call.
        </p>
      </section>

      <section className="rounded-2xl border border-card-border bg-surface p-5">
        <h2 className="text-lg font-semibold">How fans see it</h2>
        <div className="mt-4 grid gap-3">
          {enabledItems.flatMap(([label, type]) =>
            ["15", "30", "60"].map((duration) => (
              <div className="flex items-center justify-between text-sm" key={`${label}-${duration}`}>
                <span>{label} · {duration} min</span>
                <strong>₹{Number(type.prices[duration] || 0).toLocaleString("en-IN")}</strong>
              </div>
            )),
          )}
        </div>
      </section>
    </aside>
  );
}
