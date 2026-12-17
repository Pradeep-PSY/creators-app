const variants = {
  default: "mt-2 text-danger",
  photo: "mt-4 justify-center text-center text-danger-text-dark",
};

export default function InlineError({ children, id, variant = "default" }) {
  return (
    <p
      className={`flex items-center gap-2 text-[13px] leading-4 ${variants[variant]}`}
      id={id}
      role="alert"
    >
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
      {children}
    </p>
  );
}
