export default function PriceMatrix({ draft, setDraft, errors }) {
  function setEnabled(type, enabled) {
    setDraft((current) => ({
      ...current,
      types: {
        ...current.types,
        [type]: { ...current.types[type], enabled },
      },
    }));
  }

  function setPrice(type, duration, value) {
    setDraft((current) => ({
      ...current,
      types: {
        ...current.types,
        [type]: {
          ...current.types[type],
          prices: { ...current.types[type].prices, [duration]: value.replace(/\D/g, "") },
        },
      },
    }));
  }

  return (
    <section className="rounded-2xl border border-card-border bg-surface p-5">
      <h2 className="text-lg font-semibold">Call prices</h2>
      <p className="mt-1 text-xs leading-5 text-ink-muted">
        Set what each call costs. Turn a call type off if you don't offer it.
      </p>
      {errors.noType ? (
        <p className="mt-3 text-xs text-danger" role="alert">Keep at least one call type on.</p>
      ) : null}
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse">
          <thead>
            <tr className="text-left text-xs text-ink-muted">
              <th className="pb-3 font-medium">Call type</th>
              {["15", "30", "60"].map((duration) => (
                <th className="pb-3 font-medium" key={duration}>{duration} min</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["video", "Video call"],
              ["voice", "Voice call"],
            ].map(([type, label]) => (
              <tr className="border-t border-card-border" key={type}>
                <th className="py-4 text-left text-sm font-medium">
                  <label className="flex items-center gap-2">
                    <input
                      checked={draft.types[type].enabled}
                      className="h-4 w-4 accent-ink-strong"
                      onChange={(event) => setEnabled(type, event.target.checked)}
                      type="checkbox"
                    />
                    {label}
                  </label>
                </th>
                {["15", "30", "60"].map((duration) => {
                  const value = draft.types[type].prices[duration];
                  const invalid =
                    draft.types[type].enabled &&
                    (value === "" || Number(value) < 100 || Number(value) > 50000);
                  return (
                    <td className="py-3 pr-2" key={duration}>
                      <label className="block">
                        <span className="sr-only">{label} {duration} minutes</span>
                        <span className="flex h-11 items-center rounded-lg border border-border px-3">
                          <span className="mr-1 text-ink-muted">₹</span>
                          <input
                            aria-invalid={invalid}
                            className="min-w-0 flex-1 outline-none"
                            disabled={!draft.types[type].enabled}
                            inputMode="numeric"
                            onChange={(event) => setPrice(type, duration, event.target.value)}
                            value={value}
                          />
                        </span>
                        {invalid ? (
                          <span className="mt-1 block text-[11px] text-danger">
                            Enter an amount between ₹100 and ₹50,000.
                          </span>
                        ) : null}
                      </label>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
