import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { getSession } from "../../lib/mockApi.js";
import { useDashboardData } from "../../context/DashboardDataContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import AvailabilityHeader from "./AvailabilityHeader.jsx";
import AvailabilityCards from "./AvailabilityCards.jsx";
import UnsavedChangesModal from "./UnsavedChangesModal.jsx";
import UnavailableModal from "./UnavailableModal.jsx";
import WeeklyHours from "./WeeklyHours.jsx";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export default function AvailabilityPage() {
  const navigate = useNavigate();
  const { registerNavigationGuard } = useOutletContext();
  const { state, updateState } = useDashboardData();
  const { pushToast } = useToast();
  const [draft, setDraft] = useState(null);
  const [saved, setSaved] = useState(null);
  const [saving, setSaving] = useState(false);
  const [guard, setGuard] = useState(null);
  const [addUnavailable, setAddUnavailable] = useState(false);
  const [session, setSessionState] = useState(null);

  useEffect(() => {
    getSession().then(setSessionState);
  }, []);

  useEffect(() => {
    if (state?.availability) {
      const next = clone(state.availability);
      setDraft(next);
      setSaved(clone(next));
    }
  }, [state]);

  const dirty = useMemo(
    () => Boolean(draft && saved && JSON.stringify(draft) !== JSON.stringify(saved)),
    [draft, saved],
  );

  const guardNavigation = useCallback((path) => {
    if (!dirty) return true;
    setGuard({ leaving: true, path });
    return false;
  }, [dirty]);

  useEffect(() => {
    registerNavigationGuard(guardNavigation);
    return () => registerNavigationGuard(null);
  }, [guardNavigation, registerNavigationGuard]);

  useEffect(() => {
    if (!dirty) return undefined;
    function beforeUnload(event) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [dirty]);

  if (!draft) return null;

  async function saveAvailability(afterSave) {
    setSaving(true);
    await new Promise((resolve) => window.setTimeout(resolve, 800));
    await updateState((current) => ({
      ...current,
      availability: clone(draft),
      setup: { ...current.setup, hoursSaved: true },
    }));
    setSaved(clone(draft));
    setSaving(false);
    pushToast({
      title: "Availability saved",
      subtitle: "Your booked calls stay as they are",
      tone: "ok",
    });
    if (afterSave) afterSave();
  }

  function navigateAway(path) {
    if (guardNavigation(path)) navigate(path);
  }

  function switchTab(tab) {
    if (tab === "availability") return;
    if (dirty) {
      setGuard({ leaving: false, path: "/dashboard/pricing" });
    } else {
      navigate("/dashboard/pricing");
    }
  }

  function discardAndContinue() {
    setDraft(clone(saved));
    setGuard(null);
    navigate(guard.path);
  }

  function addUnavailableDays(item) {
    setDraft((current) => ({
      ...current,
      unavailable: [
        ...current.unavailable,
        {
          id: `range-${item.start}-${item.end}`,
          start: item.start,
          end: item.end,
          note: item.note || "Unavailable",
          allDay: true,
        },
      ],
    }));
    setAddUnavailable(false);
  }

  return (
    <main className="min-h-[calc(100vh-56px)] px-5 py-7 lg:px-8 lg:py-8">
      <AvailabilityHeader
        active="availability"
        dirty={dirty}
        isSaving={saving}
        onBack={() => navigateAway("/dashboard")}
        onSave={() => saveAvailability()}
        onTab={switchTab}
        saved={saved && state?.setup?.hoursSaved}
        username={session?.username}
      />
      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <WeeklyHours draft={draft} setDraft={setDraft} />
        <AvailabilityCards
          draft={draft}
          setDraft={setDraft}
          upcoming={state?.upcoming || []}
          onAddUnavailable={() => setAddUnavailable(true)}
        />
      </div>
      {guard ? (
        <UnsavedChangesModal
          kind="availability"
          leaving={guard.leaving}
          onDiscard={discardAndContinue}
          onSave={() => {
            saveAvailability(() => navigate(guard.path));
            setGuard(null);
          }}
        />
      ) : null}
      {addUnavailable ? (
        <UnavailableModal
          onCancel={() => setAddUnavailable(false)}
          onSave={addUnavailableDays}
          upcoming={state?.upcoming || []}
        />
      ) : null}
    </main>
  );
}
