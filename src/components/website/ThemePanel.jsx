import { useRef } from "react";
import { SITE_COLORS, SITE_FONTS, useSiteTheme } from "../../context/SiteThemeContext.jsx";

function handleRadioKeys(event, options, selected, onSelect, refs) {
  let nextIndex = options.findIndex((option) => option.id === selected);

  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    nextIndex = (nextIndex + 1) % options.length;
  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    nextIndex = (nextIndex - 1 + options.length) % options.length;
  } else if (event.key === "Home") {
    nextIndex = 0;
  } else if (event.key === "End") {
    nextIndex = options.length - 1;
  } else {
    return;
  }

  event.preventDefault();
  onSelect(options[nextIndex].id);
  refs.current[nextIndex]?.focus();
}

export default function ThemePanel() {
  const colorRefs = useRef([]);
  const fontRefs = useRef([]);
  const { color, font, setColor, setFont } = useSiteTheme();

  return (
    <section className="rounded-2xl border border-border bg-surface px-5 py-5 shadow-sm sm:px-6 sm:py-6">
      <h2 className="text-2xl font-semibold leading-8 text-ink">
        Make it yours
      </h2>
      <p className="mt-3 text-base leading-6 text-ink-muted">
        Pick a look for your site. You can change this anytime.
      </p>

      <fieldset className="mt-5 min-w-0 border-0 p-0">
        <legend className="text-base font-medium leading-6 text-ink-muted">
          Color
        </legend>
        <div
          aria-label="Site color"
          className="mt-4 flex flex-wrap gap-3"
          role="radiogroup"
        >
          {SITE_COLORS.map((option, index) => {
            const isSelected = color === option.id;
            return (
              <button
                aria-checked={isSelected}
                className="flex min-h-14 min-w-14 flex-col items-center justify-center gap-2 rounded-lg px-1 text-[13px] leading-4 text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
                key={option.id}
                onClick={() => setColor(option.id)}
                onKeyDown={(event) =>
                  handleRadioKeys(event, SITE_COLORS, color, setColor, colorRefs)
                }
                ref={(element) => {
                  colorRefs.current[index] = element;
                }}
                role="radio"
                style={{ "--swatch-color": `var(${option.variable})` }}
                tabIndex={isSelected ? 0 : -1}
                type="button"
              >
                <span
                  aria-hidden="true"
                  className={`h-8 w-8 rounded-full bg-[var(--swatch-color)] ${
                    isSelected
                      ? "ring-2 ring-ink-strong ring-offset-2 ring-offset-surface"
                      : ""
                  }`}
                />
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-5 min-w-0 border-0 p-0">
        <legend className="text-base font-medium leading-6 text-ink-muted">
          Font
        </legend>
        <div
          aria-label="Site font"
          className="mt-3 grid gap-2"
          role="radiogroup"
        >
          {SITE_FONTS.map((option, index) => {
            const isSelected = font === option.id;
            return (
              <button
                aria-checked={isSelected}
                className={`flex min-h-12 w-full items-center gap-3 rounded-xl bg-surface-sunken px-3 text-left text-base text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2 ${
                  isSelected
                    ? "border-2 border-ink-strong"
                    : "border border-border"
                }`}
                key={option.id}
                onClick={() => setFont(option.id)}
                onKeyDown={(event) =>
                  handleRadioKeys(event, SITE_FONTS, font, setFont, fontRefs)
                }
                ref={(element) => {
                  fontRefs.current[index] = element;
                }}
                role="radio"
                style={{ fontFamily: `var(${option.variable})` }}
                tabIndex={isSelected ? 0 : -1}
                type="button"
              >
                <span className="text-xl leading-6">Aa</span>
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>
    </section>
  );
}
