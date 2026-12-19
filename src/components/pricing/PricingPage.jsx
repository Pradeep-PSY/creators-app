import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSession } from "../../lib/mockApi.js";
import { useDashboardData } from "../../context/DashboardDataContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import AvailabilityHeader from "../availability/AvailabilityHeader.jsx";
import UnsavedChangesModal from "../availability/UnsavedChangesModal.jsx";
import PriceMatrix from "./PriceMatrix.jsx";
import PricingCards from "./PricingCards.jsx";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export default function PricingPage() {
  const navigate = useNavigate();
  const { state, updateState } = useDashboardData();
  const { pushToast } = useToast();
  const [draft, setDraft] = useState(null);
  const [saved, setSaved] = useState(null);
  const [saving, setSaving] = useState(false);
  const [guard, setGuard] = useState(null);
  const [session, setSessionState] = useState(null);

  useEffect(() => {
    getSession().then(setSessionState);
  }, []);

  useEffect(() => {
    if (state?.pricing) {
      setDraft(clone(state.pricing));
      setSaved(clone(state.pricing));
    }
  }, [state]);

  const errors = useMemo(() => {
    if (!draft) return {};
    const noType = !draft.types.video.enabled && !draft.types.voice.enabled;
    const invalidAmount = ["video", "voice"].some((type) =>
      draft.types[type].enabled &&
      ["15", "30", "60"].some((duration) => {
        const value = Number(draft.types[type].prices[duration]);
        return value < 100 || value > 50000;
      }),
    );
    return { noType, invalidAmount };
  }, [draft]);

  const dirty = Boolean(draft && saved && JSON.stringify(draft) !== JSON.stringify(saved));
  const invalid = errors.noType || errors.invalidAmount;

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

  async function savePricing(afterSave) {
    setSaving(true);
    await new Promise((resolve) => window.setTimeout(resolve, 800));
    await updateState((current) => ({
      ...current,
      pricing: clone(draft),
      setup: { ...current.setup, pricingSaved: true },
    }));
    setSaved(clone(draft));
    setSaving(false);
    pushToast({
      title: "Pricing saved",
      subtitle: "Your booked calls stay as they are",
      tone: "ok",
    });
    if (afterSave) afterSave();
  }

  function switchTab(tab) {
    if (tab === "pricing") return;
    if (dirty) setGuard({ leaving: false, path: "/dashboard/availability" });
    else navigate("/dashboard/availability");
  }

  function navigateAway(path) {
    if (dirty) setGuard({ leaving: true, path });
    else navigate(path);
  }

  function discard() {
    setDraft(clone(saved));
    setGuard(null);
    navigate(guard.path);
  }

  return (
    <main className="min-h-[calc(100vh-56px)] px-5 py-7 lg:px-8 lg:py-8">
      <AvailabilityHeader
        active="pricing"
        dirty={dirty}
        isSaving={saving}
        onBack={() => navigateAway("/dashboard")}
        onSave={() => !invalid && savePricing()}
        onTab={switchTab}
        saved={state?.setup?.pricingSaved}
        invalidSave={invalid}
        username={session?.username}
      />
      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <PriceMatrix draft={draft} errors={errors} setDraft={setDraft} />
        <PricingCards draft={draft} setDraft={setDraft} />
      </div>
      {guard ? (
        <UnsavedChangesModal
          kind="pricing"
          leaving={guard.leaving}
          onDiscard={discard}
          onKeep={() => setGuard(null)}
          onSave={() => {
            if (!invalid) savePricing(() => navigate(guard.path));
            setGuard(null);
          }}
        />
      ) : null}
    </main>
  );
}
