import BackButton from "../ui/BackButton.jsx";
import Button from "../ui/Button.jsx";
import EmailChip from "../ui/EmailChip.jsx";

export default function ForgotSentStep({
  email,
  onBack,
  onEditEmail,
  onResend,
}) {
  return (
    <div className="px-6 pb-8 pt-5 font-geist sm:px-10 sm:pb-10">
      <BackButton onClick={onBack} />
      <div className="mt-2">
        <EmailChip email={email} onEdit={onEditEmail} />
      </div>

      <h1
        className="mt-5 text-2xl font-semibold leading-8 text-ink"
        id="forgot-sent-title"
      >
        Check your inbox
      </h1>
      <p className="mt-2 text-[15px] leading-5 text-ink-muted">
        We've sent a password reset link to {email}.
      </p>

      <Button className="mt-6 h-10" onClick={onBack}>
        Back to Log In
      </Button>
      <button
        className="mt-4 inline-flex min-h-10 items-center rounded-md text-sm text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
        onClick={onResend}
        type="button"
      >
        Didn't get it? Resend link
      </button>
    </div>
  );
}
