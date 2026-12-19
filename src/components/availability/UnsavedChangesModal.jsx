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
  const saveLabel = leaving
    ? kind === "availability"
      ? "Save and leave"
      : "Save and leave"
    : kind === "availability"
      ? "Save availability"
      : "Save pricing";
  const keepLabel = leaving
    ? "Keep editing"
    : kind === "availability"
      ? "Stay on Availability"
      : "Stay on Pricing";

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
        <div className="mt-6 grid gap-2 sm:grid-cols-3">
          <button
            className="min-h-10 rounded-lg px-3 text-sm text-ink"
            onClick={onDiscard}
            type="button"
          >
            Discard
          </button>
          <button
            className="min-h-10 rounded-lg bg-ink-strong px-3 text-sm text-surface"
            onClick={onSave}
            type="button"
          >
            {saveLabel}
          </button>
          <button
            className="min-h-10 rounded-lg bg-surface-soft px-3 text-sm"
            onClick={onKeep}
            type="button"
          >
            {keepLabel}
          </button>
        </div>
      </section>
    </div>
  );
}
