import { useNavigate } from "react-router-dom";

export default function IntroHero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[250px] overflow-hidden rounded-[20px] bg-hero-bg px-6 py-8 text-surface sm:px-10 sm:py-9">
      <div className="relative z-10 max-w-[620px]">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-hero-eyebrow">
          BOOKINGS · 1:1 CALLS
        </p>
        <h2 className="mt-5 max-w-[520px] text-3xl font-semibold leading-[1.12] sm:text-[38px]">
          Get paid for your time, and let brands come to you
        </h2>
        <p className="mt-4 max-w-[560px] text-sm leading-6 text-hero-sub">
          Fans book paid video or voice calls with you. Brands book calls to talk collabs.
          You set the hours and prices — and approve every request.
        </p>
        <button
          className="mt-6 min-h-11 rounded-lg bg-surface px-5 text-sm font-semibold text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2 focus-visible:ring-offset-hero-bg"
          onClick={() => navigate("/dashboard/availability")}
          type="button"
        >
          Set up bookings ↗
        </button>
        <p className="mt-3 text-xs text-hero-sub">
          Takes about 3 minutes. Nothing goes live until you share your link.
        </p>
      </div>

      <div className="absolute right-[-70px] top-10 hidden h-[170px] w-[300px] rotate-[6deg] rounded-xl bg-surface p-4 text-ink shadow-xl sm:block">
        <p className="text-sm font-semibold">Priya Sharma</p>
        <p className="mt-1 text-xs text-ink-muted">Video · 30 min · Thu 4:00 PM</p>
        <p className="mt-3 text-sm font-semibold">₹1,500</p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <span className="rounded-md border border-border px-3 py-2 text-center text-xs">Decline</span>
          <span className="rounded-md bg-ink-strong px-3 py-2 text-center text-xs text-surface">Accept</span>
        </div>
      </div>
      <div className="absolute bottom-5 right-10 hidden min-h-9 items-center rounded-full bg-surface px-4 text-xs text-ink shadow-lg sm:flex">
        Nike wants a collab call
      </div>
    </section>
  );
}
