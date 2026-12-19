import { useDashboardData } from "../../context/DashboardDataContext.jsx";
import IntroHero from "./IntroHero.jsx";
import SetupChecklist from "./SetupChecklist.jsx";
import MainBookingsPage from "./MainBookingsPage.jsx";

export default function BookingsPage() {
  const { state, loading } = useDashboardData();

  if (loading || !state) {
    return null;
  }

  const complete = state.setup?.hoursSaved && state.setup?.pricingSaved;
  if (complete) {
    return <MainBookingsPage username={state.users?.["aanya@example.com"]?.username} />;
  }

  return (
    <main className="min-h-[calc(100vh-56px)] px-5 py-7 lg:px-8 lg:py-8">
      <header>
        <h1 className="text-2xl font-semibold">Bookings</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Get booked for 1:1 calls by fans and brands.
        </p>
      </header>
      <div className="mt-6">
        <IntroHero />
        <SetupChecklist complete={false} />
      </div>
    </main>
  );
}
