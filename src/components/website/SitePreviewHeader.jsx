function PaperPlaneIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 20 20"
    >
      <path d="m2 9 15-6-5.8 15-2.7-6.5L2 9Z" />
      <path d="m8.5 11.5 4-4" />
    </svg>
  );
}

export default function SitePreviewHeader() {
  return (
    <header className="site-preview-header">
      <nav aria-label="Creator site" className="site-preview-tabs">
        <button className="site-preview-tab site-preview-tab-active" type="button">
          Home
        </button>
        <button className="site-preview-tab" type="button">
          Exclusive
        </button>
      </nav>
      <div className="site-preview-header-actions">
        <button className="site-login-button" type="button">
          Log In
        </button>
        <button className="site-accent-button site-join-button" type="button">
          Join
        </button>
        <button
          aria-label="Send a message"
          className="site-plane-button"
          type="button"
        >
          <PaperPlaneIcon />
        </button>
      </div>
    </header>
  );
}
