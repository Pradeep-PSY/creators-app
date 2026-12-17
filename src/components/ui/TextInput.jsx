import { useId } from "react";
import InlineError from "./InlineError.jsx";

export default function TextInput({
  id,
  label,
  labelAction,
  error,
  className = "",
  ...inputProps
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const focusClasses = error
    ? "focus-visible:border-danger focus-visible:ring-danger/20"
    : "focus-visible:border-ink-strong focus-visible:ring-ink-strong/20";

  return (
    <div className={className}>
      <div className="mb-2 flex min-h-5 items-center justify-between gap-3">
        <label
          className="text-sm font-semibold leading-5 text-ink"
          htmlFor={inputId}
        >
          {label}
        </label>
        {labelAction}
      </div>
      <input
        {...inputProps}
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`h-12 w-full rounded-xl border bg-surface px-4 text-base font-normal text-ink outline-none placeholder:text-ink-subtle focus-visible:ring-2 ${focusClasses} ${error ? "border-danger" : "border-border"}`}
      />
      {error ? (
        <InlineError id={`${inputId}-error`}>{error}</InlineError>
      ) : null}
    </div>
  );
}
