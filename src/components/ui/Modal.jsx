import { useEffect, useRef } from "react";

const focusableSelector =
  'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])';

export default function Modal({
  children,
  labelledBy,
  onClose,
  dismissible = true,
  size = "auth",
  active = true,
  stacked = false,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!active) {
      return undefined;
    }

    const previousFocus = document.activeElement;
    const dialog = dialogRef.current;
    const focusableElements = () =>
      Array.from(dialog.querySelectorAll(focusableSelector));

    const initialFocus =
      dialog.querySelector("input:not(:disabled)") || focusableElements()[0];
    (initialFocus || dialog).focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        if (dismissible) {
          event.preventDefault();
          onClose();
        }
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const elements = focusableElements();
      const firstElement = elements[0];
      const lastElement = elements[elements.length - 1];

      if (!firstElement) {
        event.preventDefault();
        dialog.focus();
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [active, dismissible, onClose]);

  return (
    <div
      className={`fixed inset-0 ${
        stacked ? "z-[60]" : "z-50"
      } flex items-center justify-center bg-white/40 p-4 backdrop-blur-md`}
      onClick={(event) => {
        if (dismissible && event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        ref={dialogRef}
        aria-labelledby={labelledBy}
        aria-modal={active ? "true" : undefined}
        aria-hidden={!active || undefined}
        className={`max-h-[calc(100dvh-32px)] w-full ${
          size === "profile" ? "max-w-[376px]" : "max-w-[480px]"
        } overflow-y-auto rounded-3xl border border-border bg-surface shadow-xl shadow-black/10 focus:outline-none`}
        inert={!active}
        role="dialog"
        tabIndex={-1}
      >
        {children}
      </section>
    </div>
  );
}
