export default function BackButton({ onClick }) {
  return (
    <button
      aria-label="Back"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
      onClick={onClick}
      type="button"
    >
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 20 20"
      >
        <path
          d="M15.75 10H4.25m0 0 5-5m-5 5 5 5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    </button>
  );
}
