function VerifiedIcon() {
  return (
    <svg
      aria-label="Verified"
      className="site-verified-icon"
      fill="currentColor"
      role="img"
      viewBox="0 0 16 16"
    >
      <path d="M8 1.2 9.7 2l1.9-.1.8 1.7 1.5 1.1-.4 1.9.4 1.9-1.5 1.1-.8 1.7-1.9-.1-1.7.8-1.7-.8-1.9.1-.8-1.7L2.1 8.5l.4-1.9-.4-1.9 1.5-1.1.8-1.7 1.9.1L8 1.2Zm-1 9.1 4-4-.9-.9L7 8.5 5.9 7.4 5 8.3l2 2Z" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg
      aria-hidden="true"
      className="site-placeholder-person"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M5 21c.45-4.1 3.2-6.5 7-6.5s6.55 2.4 7 6.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function CreatorProfile({ creator }) {
  return (
    <section className="site-creator-card">
      <div aria-hidden="true" className="site-cover-placeholder" />
      <div className="site-profile-content">
        <div aria-hidden="true" className="site-avatar-placeholder">
          <PersonIcon />
        </div>
        <div className="site-creator-name">
          <h2>{creator.name}</h2>
          <VerifiedIcon />
        </div>
        <p className="site-creator-bio">
          {creator.bio} <a className="site-accent-link" href="#creator-bio">see more</a>
        </p>
        <div className="site-creator-actions">
          <button className="site-accent-button site-enquiry-button" type="button">
            Send Enquiry
          </button>
          <button className="site-connect-button" type="button">
            Connect <span aria-hidden="true">⌄</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function HighlightsCard({ highlights }) {
  return (
    <section className="site-highlights-card">
      <h3>Highlights</h3>
      <div className="site-highlights-list">
        {highlights.map((highlight) => (
          <div className="site-highlight" key={highlight}>
            <span aria-hidden="true" className="site-highlight-placeholder" />
            <span className="site-highlight-label">{highlight}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function CreatorColumn({ creator }) {
  return (
    <div className="site-creator-column">
      <CreatorProfile creator={creator} />
      <HighlightsCard highlights={creator.highlights} />
    </div>
  );
}
