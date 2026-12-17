function UpcomingEvent() {
  return (
    <section className="site-event-card">
      <span className="site-event-label">
        <span aria-hidden="true" className="site-event-indicator" />
        UPCOMING EVENT
      </span>
      <h2>Live Q&amp;A: Building a Slow Morning Routine</h2>
      <p>Sun, Aug 24 · 7:30 PM</p>
      <button className="site-reminder-button" type="button">
        Set Reminder
      </button>
    </section>
  );
}

function SubscriptionCard({ description, name, price }) {
  return (
    <article className="site-subscription-card">
      <h3>{name}</h3>
      <p className="site-subscription-price">
        {price} <span>/mo</span>
      </p>
      <p className="site-subscription-description">{description}</p>
      <button className="site-accent-button site-subscribe-button" type="button">
        Subscribe
      </button>
    </article>
  );
}

function Subscriptions() {
  return (
    <section className="site-subscriptions">
      <div className="site-subscriptions-heading">
        <h2>Subscriptions</h2>
        <button type="button">View all ›</button>
      </div>
      <SubscriptionCard
        description="Community posts & Lives"
        name="Community"
        price="₹199"
      />
      <SubscriptionCard
        description="Everything + 1:1 access"
        name="Inner Circle"
        price="₹599"
      />
    </section>
  );
}

export default function SitePreviewSidebar() {
  return (
    <aside className="site-preview-sidebar">
      <UpcomingEvent />
      <div aria-hidden="true" className="site-carousel-dots">
        <span className="site-carousel-dot site-carousel-dot-active" />
        <span className="site-carousel-dot" />
        <span className="site-carousel-dot" />
      </div>
      <Subscriptions />
    </aside>
  );
}
