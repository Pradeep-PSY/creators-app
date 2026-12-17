function FeatureIcon({ name }) {
  const paths = {
    image: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </>
    ),
    card: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20M6 15h4" />
      </>
    ),
    link: <path d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 2.93l-1.72 1.71m2.72 6.36a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.71-1.71" />,
  };

  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 shrink-0 text-ink"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

const features = [
  ["image", "Post exclusive content for your subscribers"],
  ["card", "Sell memberships & one-off unlocks"],
  ["link", "Replace every other bio link with this one"],
];

export default function PreviewFeatures() {
  return (
    <section
      aria-label="Creator site benefits"
      className="grid gap-5 rounded-2xl border border-border bg-surface px-5 py-5 shadow-sm sm:px-6 sm:py-6"
    >
      {features.map(([icon, text]) => (
        <div className="flex items-center gap-3" key={text}>
          <FeatureIcon name={icon} />
          <p className="text-base leading-6 text-ink-muted">{text}</p>
        </div>
      ))}
    </section>
  );
}
