export default function UnsavedChangesModal({
  kind = "availability",
  leaving = false,
  onDiscard,
  onKeep,
  onSave,
}) {
  const title =
    kind === "availability"
      ? "Save changes to availability?"
      : "Save changes to pricing?";
  const text = leaving
    ? kind === "availability"
      ? "You changed your weekly hours. If you leave now, these changes won't be saved."
      : "You changed your pricing. If you leave now, these changes won't be saved."
    : kind === "availability"
      ? "You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost."
      : "You changed your pricing. Save them before you switch to Availability, or they'll be lost.";
  const saveLabel = leaving ? "Save and leave" : "Save pricing";
  const isAvailability = kind === "availability";

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 p-4"
      role="presentation"
    >
      <section
        aria-modal="true"
        className="w-full max-w-[420px] rounded-2xl bg-surface p-6 shadow-xl"
        role="dialog"
      >
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-3 text-sm leading-5 text-ink-muted">{text}</p>
        <div className={`mt-6 grid gap-3 ${isAvailability ? "grid-cols-2" : "sm:grid-cols-3"}`}>
          <button
            className="min-h-11 rounded-lg border border-border bg-surface px-3 text-sm font-medium text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong"
            onClick={onDiscard}
            type="button"
          >
            Discard
          </button>
          <button
            className="min-h-11 rounded-lg bg-ink-strong px-3 text-sm font-medium text-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong"
            onClick={onSave}
            type="button"
          >
            {isAvailability ? "Save Availability" : saveLabel}
          </button>
          {!isAvailability ? (
            <button
              className="min-h-10 rounded-lg bg-surface-soft px-3 text-sm"
              onClick={onKeep}
              type="button"
            >
              {leaving ? "Keep editing" : "Stay on Pricing"}
            </button>
          ) : null}
        </div>
      </section>
    </div>
  );
}
