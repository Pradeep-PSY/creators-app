import { useState } from "react";
import { useAuthFlow } from "../../context/AuthFlowContext.jsx";
import { createAccount } from "../../lib/mockApi.js";
import { isStrongPassword } from "../../lib/validators.js";
import BackButton from "../ui/BackButton.jsx";
import Button from "../ui/Button.jsx";
import EmailChip from "../ui/EmailChip.jsx";
import PasswordInput from "../ui/PasswordInput.jsx";

const passwordError =
  "Password must be 8+ characters and include a letter, a number, and a symbol.";

export default function CreateAccountStep({ email, onBack }) {
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { completeAuth } = useAuthFlow();
  const isStrong = isStrongPassword(password);
  const error = password.length > 0 && !isStrong ? passwordError : "";

  async function handleSubmit(event) {
    event.preventDefault();
    if (!isStrong || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      await createAccount(email, password);
      completeAuth("email");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="px-6 pb-8 pt-5 font-geist sm:px-10 sm:pb-10">
      <BackButton onClick={onBack} />
      <div className="mt-2">
        <EmailChip email={email} onEdit={onBack} />
      </div>

      <h1
        className="mt-5 text-2xl font-semibold leading-8 text-ink"
        id="create-account-step-title"
      >
        Create a password
      </h1>
      <p className="mt-2 text-[15px] leading-5 text-ink-muted">
        You're creating a new Creators.app account.
      </p>

      <form className="mt-6" onSubmit={handleSubmit}>
        <PasswordInput
          autoFocus
          error={error}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Create a password"
          value={password}
        />
        {!error ? (
          <p className="mt-2 text-[13px] leading-4 text-ink-subtle">
            Use 8+ characters with a mix of letters, numbers &amp; symbols.
          </p>
        ) : null}
        <Button
          className="mt-4 h-10"
          disabled={!isStrong || isSubmitting}
          type="submit"
        >
          Create Account
        </Button>
      </form>
    </div>
  );
}
