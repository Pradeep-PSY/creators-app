import { useState } from "react";
import { sendReset } from "../../lib/mockApi.js";
import BackButton from "../ui/BackButton.jsx";
import Button from "../ui/Button.jsx";
import EmailChip from "../ui/EmailChip.jsx";

export default function ForgotResetStep({
  email,
  onBack,
  onEditEmail,
  onSent,
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      await sendReset(email);
      onSent();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="px-6 pb-8 pt-5 font-geist sm:px-10 sm:pb-10">
      <BackButton onClick={onBack} />
      <div className="mt-2">
        <EmailChip email={email} onEdit={onEditEmail} />
      </div>

      <h1
        className="mt-5 text-2xl font-semibold leading-8 text-ink"
        id="forgot-reset-title"
      >
        Reset your password
      </h1>
      <p className="mt-2 text-[15px] leading-5 text-ink-muted">
        We'll send a reset link to the email above.
      </p>

      <Button
        className="mt-6 h-10"
        disabled={isSubmitting}
        onClick={handleSubmit}
      >
        Send Reset Link
      </Button>
    </div>
  );
}
