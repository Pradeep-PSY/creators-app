const variants = {
  primary: "border border-transparent bg-ink-strong text-surface",
  accent: "border border-transparent bg-accent text-surface",
  ghost: "border border-transparent bg-transparent text-ink-muted hover:bg-surface-soft",
  soft: "border border-border bg-surface-soft text-ink-strong",
  attention: "border border-transparent bg-btn-attention text-surface",
};

export default function Button({
  variant = "primary",
  className = "",
  disabled = false,
  type = "button",
  children,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex w-full items-center justify-center gap-2 rounded-[10px] px-4 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-disabled-bg disabled:bg-disabled-bg disabled:text-disabled-fg ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
