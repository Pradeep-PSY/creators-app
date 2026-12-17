import { useId, useRef } from "react";
import { OTP_LENGTH } from "../../data/constants.js";
import InlineError from "./InlineError.jsx";

export default function OtpInput({ value, onChange, error }) {
  const generatedId = useId();
  const inputRefs = useRef([]);
  const errorId = `${generatedId}-error`;
  const digits = Array.from(
    { length: OTP_LENGTH },
    (_, index) => value[index] || "",
  );
  const inputClasses = error
    ? "border-danger text-danger focus-visible:ring-danger/20"
    : "border-border text-ink-strong focus-visible:ring-ink-strong/20";

  function updateFrom(index, enteredDigits) {
    const nextDigits = [...digits];
    const remainingDigits = enteredDigits.slice(0, OTP_LENGTH - index);

    remainingDigits.split("").forEach((digit, offset) => {
      nextDigits[index + offset] = digit;
    });
    onChange(nextDigits.join(""));

    const nextIndex = Math.min(index + remainingDigits.length, OTP_LENGTH - 1);
    inputRefs.current[nextIndex]?.focus();
  }

  function handleChange(index, event) {
    const enteredDigits = event.target.value.replace(/\D/g, "");
    if (enteredDigits.length === 0) {
      const nextDigits = [...digits];
      nextDigits[index] = "";
      onChange(nextDigits.join(""));
      return;
    }

    updateFrom(index, enteredDigits);
  }

  function handlePaste(index, event) {
    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "");
    if (pastedDigits.length === 0) {
      onChange(value);
      return;
    }

    event.preventDefault();
    updateFrom(index, pastedDigits);
  }

  function handleKeyDown(index, event) {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  return (
    <div>
      <fieldset className="min-w-0">
        <legend className="sr-only">Verification code</legend>
        <div className="grid grid-cols-6 gap-2 sm:gap-4">
          {digits.map((digit, index) => {
            const inputId = `${generatedId}-${index + 1}`;

            return (
              <div className="relative" key={inputId}>
                <label className="sr-only" htmlFor={inputId}>
                  Verification code digit {index + 1}
                </label>
                <input
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  autoFocus={index === 0}
                  aria-describedby={error ? errorId : undefined}
                  aria-invalid={Boolean(error)}
                  className={`aspect-square h-8 w-full max-w-8 justify-self-center rounded-xl border bg-surface text-center text-2xl font-medium outline-none focus-visible:ring-2 sm:h-12 sm:max-w-12 ${inputClasses}`}
                  id={inputId}
                  inputMode="numeric"
                  maxLength={OTP_LENGTH}
                  onChange={(event) => handleChange(index, event)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  onPaste={(event) => handlePaste(index, event)}
                  ref={(element) => {
                    inputRefs.current[index] = element;
                  }}
                  type="text"
                  value={digit}
                />
              </div>
            );
          })}
        </div>
      </fieldset>
      {error ? <InlineError id={errorId}>{error}</InlineError> : null}
    </div>
  );
}
