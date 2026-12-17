import { formatMobile, isValidIndianMobile } from "../../lib/validators.js";
import { COUNTRY_PREFIX } from "../../data/constants.js";
import Button from "../ui/Button.jsx";
import TextInput from "../ui/TextInput.jsx";

function EnvelopeIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 16 16"
    >
      <rect
        height="10"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.25"
        width="13"
        x="1.5"
        y="3"
      />
      <path
        d="m2 4 6 4.5L14 4"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export default function MobileStep({
  value,
  onChange,
  onSubmit,
  onUseEmail,
  isSubmitting,
}) {
  const formattedValue = value
    ? `${COUNTRY_PREFIX} ${formatMobile(value)}`
    : "";

  function handleChange(event) {
    const inputValue = event.target.value;
    const numberWithoutPrefix = inputValue.startsWith(COUNTRY_PREFIX)
      ? inputValue.slice(COUNTRY_PREFIX.length)
      : inputValue;

    onChange(numberWithoutPrefix.replace(/\D/g, "").slice(0, 10));
  }

  return (
    <form className="mt-4" onSubmit={onSubmit}>
      <TextInput
        autoComplete="tel"
        autoFocus
        className="font-geist"
        inputMode="numeric"
        label="Mobile number"
        labelAction={
          <button
            className="inline-flex min-h-10 items-center gap-2 rounded-md font-geist text-sm font-semibold text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
            onClick={onUseEmail}
            type="button"
          >
            <EnvelopeIcon />
            Use Email
          </button>
        }
        onChange={handleChange}
        placeholder={`${COUNTRY_PREFIX} 00000 00000`}
        type="tel"
        value={formattedValue}
      />
      <Button
        className="mt-4 h-10 font-geist"
        disabled={!isValidIndianMobile(value) || isSubmitting}
        type="submit"
      >
        Send Code
      </Button>
    </form>
  );
}
