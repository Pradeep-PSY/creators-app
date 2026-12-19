import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, setSession } from "../../lib/mockApi.js";
import { useAuthFlow } from "../../context/AuthFlowContext.jsx";
import BackButton from "../ui/BackButton.jsx";
import Button from "../ui/Button.jsx";
import EmailChip from "../ui/EmailChip.jsx";
import PasswordInput from "../ui/PasswordInput.jsx";

export default function LoginStep({ email, onBack, onForgot }) {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { completeAuth } = useAuthFlow();

  async function handleSubmit(event) {
    event.preventDefault();
    if (password.length === 0 || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      const { ok } = await login(email, password);
      if (ok) {
        if (email.toLowerCase() === "aanya@example.com") {
          await setSession({
            email,
            profileComplete: true,
            name: "Aanya Kapoor",
            username: "aanya",
            photoDataUrl: "",
          });
          navigate("/dashboard");
        } else {
          completeAuth("email");
        }
      } else {
        setError("Incorrect password. Try again or reset it.");
      }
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
        id="login-step-title"
      >
        Enter your password
      </h1>
      <p className="mt-2 text-[15px] leading-5 text-ink-muted">
        Welcome back! Enter your password to continue.
      </p>

      <form className="mt-6" onSubmit={handleSubmit}>
        <PasswordInput
          autoFocus
          error={error}
          onChange={(event) => {
            setPassword(event.target.value);
            setError("");
          }}
          placeholder="Enter your password"
          value={password}
        />
        <div className="mt-4 flex justify-end">
          <button
            className="min-h-10 rounded-md font-semibold text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
            onClick={onForgot}
            type="button"
          >
            Forgot password?
          </button>
        </div>
        <Button
          className="mt-4 h-10"
          disabled={password.length === 0 || isSubmitting}
          type="submit"
        >
          Log In
        </Button>
      </form>
    </div>
  );
}
