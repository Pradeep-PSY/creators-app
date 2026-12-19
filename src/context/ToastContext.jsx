import { createContext, useCallback, useContext, useRef, useState } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [bottomToasts, setBottomToasts] = useState([]);
  const [topToasts, setTopToasts] = useState([]);
  const toastSequence = useRef(0);

  const pushToast = useCallback((toast, position = "bottom") => {
    toastSequence.current += 1;
    const id = `toast-${toastSequence.current}`;
    const item = { id, duration: 4000, ...toast };
    const setter = position === "top" ? setTopToasts : setBottomToasts;
    setter((current) => [...current, item]);
    window.setTimeout(() => {
      setter((current) => current.filter((candidate) => candidate.id !== id));
    }, item.duration);
  }, []);

  const dismissToast = useCallback((id, position = "bottom") => {
    const setter = position === "top" ? setTopToasts : setBottomToasts;
    setter((current) => current.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ pushToast, dismissToast }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-5 left-1/2 z-[100] flex -translate-x-1/2 flex-col gap-2"
      >
        {bottomToasts.map((toast) => (
          <div
            className={`flex min-h-12 items-center gap-3 rounded-lg px-4 py-3 text-sm text-surface shadow-lg ${
              toast.tone === "decline" ? "bg-toast-ok" : "bg-live-fg"
            }`}
            key={toast.id}
            role="status"
          >
            <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full border border-surface/70">
              ✓
            </span>
            <span>
              <strong className="block">{toast.title}</strong>
              {toast.subtitle ? <span className="block text-xs text-surface/80">{toast.subtitle}</span> : null}
            </span>
            {toast.action ? (
              <button
                className="ml-auto font-semibold underline"
                onClick={() => {
                  toast.action.onClick();
                  dismissToast(toast.id);
                }}
                type="button"
              >
                {toast.action.label}
              </button>
            ) : null}
          </div>
        ))}
      </div>
      <div
        aria-live="polite"
        className="fixed right-4 top-4 z-[110] flex w-[calc(100%-32px)] max-w-[360px] flex-col gap-2"
      >
        {topToasts.map((toast) => (
          <div
            className="rounded-xl border border-card-border bg-surface p-4 text-ink shadow-xl"
            key={toast.id}
            role="status"
          >
            {toast.content}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (context === null) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
