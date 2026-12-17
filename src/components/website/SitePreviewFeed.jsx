function ImagePlaceholder({ label, overlay }) {
  return (
    <div
      aria-label={label}
      className={`site-media-placeholder ${overlay ? "site-media-overlay" : ""}`}
      role="img"
    >
      {overlay ? <span>{overlay}</span> : null}
    </div>
  );
}

function MediaGrid({ kind }) {
  const isFour = kind === "four";
  const tileCount = isFour ? 5 : 3;

  return (
    <div className={`site-media-grid ${isFour ? "site-media-grid-four" : "site-media-grid-three"}`}>
      {Array.from({ length: tileCount }, (_, index) => (
        <ImagePlaceholder
          key={`${kind}-${index}`}
          label={`Neutral image placeholder ${index + 1}`}
          overlay={isFour && index === tileCount - 1 ? "+3" : ""}
        />
      ))}
    </div>
  );
}

function FeedFilters() {
  return (
    <div
      aria-label="Post filters"
      className="site-feed-filters"
      role="group"
    >
      <button className="site-feed-filter site-feed-filter-active" type="button">
        All
      </button>
      <button className="site-feed-filter" type="button">
        Members Only
      </button>
      <button className="site-feed-filter" type="button">
        Public
      </button>
    </div>
  );
}

function FeedPost({ post }) {
  return (
    <article className="site-feed-post">
      <p className="site-post-time">{post.time}</p>
      {post.kind ? <MediaGrid kind={post.kind} /> : null}
      {post.caption ? <p className="site-post-caption">{post.caption}</p> : null}
      {post.text ? (
        <p className="site-post-copy">
          {post.text} <a className="site-accent-link" href="#post">see more</a>
        </p>
      ) : null}
    </article>
  );
}

export default function FeedColumn({ posts }) {
  return (
    <section aria-label="Creator posts" className="site-feed-column">
      <FeedFilters />
      <h2 className="site-section-heading">Recent</h2>
      <div className="site-feed-list">
        {posts.map((post) => (
          <FeedPost key={post.time} post={post} />
        ))}
        <p className="site-post-time site-final-post-time">18h ago</p>
      </div>
    </section>
  );
}
