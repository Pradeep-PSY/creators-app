import { useId } from "react";

function InlineError({ message }) {
  if (!message) {
    return null;
  }

  return (
    <p className="mt-2 flex items-center gap-2 text-[13px] leading-4 text-danger" role="alert">
      <svg
        aria-hidden="true"
        className="h-4 w-4 shrink-0"
        fill="none"
        viewBox="0 0 16 16"
      >
        <path
          d="M8 1.75 14.25 13H1.75L8 1.75Z"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="1.25"
        />
        <path
          d="M8 5.5v3.25M8 11.25v.1"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.25"
        />
      </svg>
      {message}
    </p>
  );
}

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
        className={`h-12 w-full rounded-xl border bg-surface px-4 text-base font-normal text-ink outline-none placeholder:text-ink-subtle focus-visible:border-ink-strong focus-visible:ring-2 focus-visible:ring-ink-strong/20 ${error ? "border-danger" : "border-border"}`}
      />
      {error ? (
        <div id={`${inputId}-error`}>
          <InlineError message={error} />
        </div>
      ) : null}
    </div>
  );
}
