import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDashboardData } from "../../context/DashboardDataContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import { useNow } from "../../hooks/useNow.js";
import { formatIST } from "../../lib/time.js";
import DeclineModal from "./DeclineModal.jsx";
import RequestCard from "./RequestCard.jsx";
import RequestDrawer from "./RequestDrawer.jsx";
import RightRail from "./RightRail.jsx";
import StatCards from "./StatCards.jsx";
import UpcomingList from "./UpcomingList.jsx";

export default function MainBookingsPage({ username }) {
  const navigate = useNavigate();
  const now = useNow();
  const { state, updateState } = useDashboardData();
  const { pushToast } = useToast();
  const [tab, setTab] = useState("fans");
  const [selected, setSelected] = useState(null);
  const [declining, setDeclining] = useState(null);
  const processedPast = useRef(new Set());

  useEffect(() => {
    if (!state) return;
    const ended = state.upcoming.filter(
      (call) => call.end <= now && !processedPast.current.has(call.id),
    );
    if (!ended.length) return;
    ended.forEach((call) => processedPast.current.add(call.id));
    updateState((current) => ({
      ...current,
      upcoming: current.upcoming.filter((call) => call.end > now),
      pastCalls: [...ended, ...current.pastCalls].filter(
        (call, index, calls) =>
          calls.findIndex((item) => item.id === call.id) === index,
      ),
    }));
  }, [now, state, updateState]);

  if (!state) return null;

  const brand = tab === "brands";
  const source = state.requests?.[tab] || [];
  const requests = source.filter((request) => request.expiresAt > now);
  const upcoming = [...(state.upcoming || [])].sort((a, b) => a.start - b.start);

  async function acceptRequest(request) {
    const amount = request.price || request.budget;
    await updateState((current) => {
      const nextRequestList = current.requests[tab].filter((item) => {
        if (item.id === request.id) return false;
        return item.slotStart !== request.slotStart;
      });
      const call = {
        id: `call-${request.id}-${request.slotStart}`,
        name: request.name,
        type: brand ? "Brand" : request.type,
        duration: request.duration,
        price: amount,
        brand,
        start: request.slotStart,
        end: request.slotStart + request.duration * 60 * 1000,
      };
      return {
        ...current,
        requests: {
          ...current.requests,
          [tab]: nextRequestList,
        },
        upcoming: [...current.upcoming, call].sort((a, b) => a.start - b.start),
      };
    });
    setSelected(null);
    setDeclining(null);
    pushToast({
      title: `Booked with ${request.name.split(" ")[0]} · ${formatIST(request.slotStart, {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })}`,
      tone: "ok",
    });
  }

  async function confirmDecline() {
    const request = declining;
    const tabName = tab;
    const originalIndex = state.requests[tabName].findIndex((item) => item.id === request.id);
    await updateState((current) => ({
      ...current,
      requests: {
        ...current.requests,
        [tabName]: current.requests[tabName].filter((item) => item.id !== request.id),
      },
    }));
    setSelected(null);
    setDeclining(null);
    pushToast({
      title: `Request declined · ${request.name.split(" ")[0]} is refunded ₹${Number(request.price || request.budget).toLocaleString("en-IN")}`,
      tone: "decline",
      duration: 6000,
      action: {
        label: "Undo",
        onClick: () => {
          updateState((current) => {
            const restored = [...current.requests[tabName]];
            restored.splice(Math.max(0, originalIndex), 0, request);
            return {
              ...current,
              requests: { ...current.requests, [tabName]: restored },
            };
          });
        },
      },
    });
  }

  return (
    <main className="min-h-[calc(100vh-56px)] px-4 py-6 lg:px-8 lg:py-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Bookings</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Manage 1:1 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            className="min-h-10 rounded-lg border border-border px-4 text-sm"
            onClick={() => navigate("/dashboard/availability")}
            type="button"
          >
            Manage availability &amp; Pricing
          </button>
          <button
            className="min-h-10 rounded-lg bg-ink-strong px-4 text-sm text-surface"
            onClick={() => navigate("/dashboard/scheduling-posts")}
            type="button"
          >
            Schedule a brand call
          </button>
        </div>
      </header>

      <div className="mt-6">
        <StatCards />
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex rounded-lg bg-panel p-1">
          {["Brands", "Fans"].map((label) => (
            <button
              aria-pressed={(tab === "brands") === (label === "Brands")}
              className={`min-h-9 rounded-md px-4 text-sm ${
                (tab === "brands") === (label === "Brands")
                  ? "bg-ink-strong text-surface"
                  : "text-ink-muted"
              }`}
              key={label}
              onClick={() => setTab(label.toLowerCase())}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
        <button
          className="min-h-10 text-sm"
          onClick={() => navigate("/dashboard/past-calls")}
          type="button"
        >
          Past calls ›
        </button>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <section>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xs font-semibold">
                NEEDS YOUR RESPONSE <span className="ml-1 rounded-full bg-panel px-2 py-1">{requests.length}</span>
              </h2>
              <p className="hidden text-[11px] text-ink-muted sm:block">
                Unanswered requests expire after 48h, or 2h before the call
              </p>
            </div>
            <div className="mt-3 grid gap-3">
              {requests.length ? (
                requests.map((request) => (
                  <RequestCard
                    brand={brand}
                    key={request.id}
                    now={now}
                    onAccept={acceptRequest}
                    onDecline={setDeclining}
                    onOpen={setSelected}
                    request={request}
                    selected={selected?.id === request.id}
                    shared={
                      !brand &&
                      requests.some(
                        (other) =>
                          other.id !== request.id &&
                          other.slotStart === request.slotStart,
                      )
                    }
                  />
                ))
              ) : (
                <p className="rounded-xl border border-card-border p-4 text-sm text-ink-muted">
                  No requests right now.
                </p>
              )}
            </div>
          </section>
          <UpcomingList
            onJoin={(call) => navigate(`/call/${call.id}`)}
            upcoming={upcoming}
          />
        </div>
        <RightRail upcoming={upcoming} username={username} />
      </div>

      {selected ? (
        <RequestDrawer
          onAccept={acceptRequest}
          onClose={() => setSelected(null)}
          onDecline={setDeclining}
          request={selected}
          shared={
            !brand &&
            requests.some(
              (other) =>
                other.id !== selected.id &&
                other.slotStart === selected.slotStart,
            )
          }
        />
      ) : null}
      {declining ? (
        <DeclineModal
          onCancel={() => setDeclining(null)}
          onConfirm={confirmDecline}
          request={declining}
        />
      ) : null}
    </main>
  );
}
