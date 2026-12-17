export default function EmailChip({ email, onEdit }) {
  return (
    <div className="flex min-h-12 items-center justify-between gap-4 rounded-xl bg-surface-sunken px-4 font-geist text-base text-ink">
      <span className="min-w-0 truncate">{email}</span>
      <button
        className="min-h-10 shrink-0 rounded-md font-semibold text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
        onClick={onEdit}
        type="button"
      >
        Edit
      </button>
    </div>
  );
}
