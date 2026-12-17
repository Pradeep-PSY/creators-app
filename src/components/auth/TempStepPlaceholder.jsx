const stepLabels = {
  login: "TEMP: login step (Phase 3)",
  signup: "TEMP: signup step (Phase 4)",
  mobile: "TEMP: mobile step (Phase 6)",
  profile: "TEMP: profile step (Phase 8)",
};

export default function TempStepPlaceholder({ step }) {
  return (
    <div
      aria-live="polite"
      className="px-8 py-16 text-center font-geist text-ink"
      role="status"
    >
      <h1 className="text-xl font-semibold" id="auth-temp-step-title">
        {stepLabels[step]}
      </h1>
    </div>
  );
}
