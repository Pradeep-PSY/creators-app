import { useId, useState } from "react";
import InlineError from "./InlineError.jsx";

function EyeIcon({ hidden }) {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        d="M2 10s2.9-5 8-5 8 5 8 5-2.9 5-8 5-8-5-8-5Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <circle
        cx="10"
        cy="10"
        r="2.25"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {hidden ? (
        <path
          d="m3 17 14-14"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.5"
        />
      ) : null}
    </svg>
  );
}

export default function PasswordInput({
  id,
  label = "Password",
  error,
  className = "",
  ...inputProps
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const [isVisible, setIsVisible] = useState(false);
  const focusClasses = error
    ? "focus-visible:border-danger focus-visible:ring-danger/20"
    : "focus-visible:border-ink-strong focus-visible:ring-ink-strong/20";

  return (
    <div className={className}>
      <label className="sr-only" htmlFor={inputId}>
        {label}
      </label>
      <div className="relative">
        <input
          {...inputProps}
          autoComplete={inputProps.autoComplete || "current-password"}
          aria-describedby={error ? `${inputId}-error` : undefined}
          aria-invalid={Boolean(error)}
          className={`h-12 w-full rounded-xl border bg-surface py-3 pl-4 pr-12 text-base font-normal text-ink outline-none placeholder:text-ink-subtle focus-visible:ring-2 ${focusClasses} ${error ? "border-danger" : "border-border"}`}
          id={inputId}
          type={isVisible ? "text" : "password"}
        />
        <button
          aria-label={isVisible ? "Hide password" : "Show password"}
          aria-pressed={isVisible}
          className="absolute inset-y-0 right-1 inline-flex min-h-10 w-10 items-center justify-center self-center rounded-md text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
          onClick={() => setIsVisible((visible) => !visible)}
          type="button"
        >
          <EyeIcon hidden={isVisible} />
        </button>
      </div>
      {error ? <InlineError id={`${inputId}-error`}>{error}</InlineError> : null}
    </div>
  );
}
