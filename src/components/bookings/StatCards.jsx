const stats = [
  ["Total live streams", "42", "+3"],
  ["Total video calls", "128", "+12"],
  ["Total audio calls", "76", "+5"],
  ["Total bookings", "246", "+20"],
];

export default function StatCards() {
  return (
    <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {stats.map(([label, value, delta]) => (
        <article
          className="min-h-[105px] rounded-2xl border border-card-border bg-surface p-4"
          key={label}
        >
          <p className="flex items-center gap-2 text-xs text-ink-muted">
            <span aria-hidden="true" className="h-3 w-3 rounded-full bg-panel" />
            {label}
          </p>
          <p className="mt-3 text-xl font-semibold">{value}</p>
          <p className="mt-2 text-xs text-delta-up">{delta} from last week</p>
        </article>
      ))}
    </section>
  );
}
