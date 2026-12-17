import { useEffect, useState } from "react";
import { useAuthFlow } from "../../context/AuthFlowContext.jsx";
import { COUNTRY_PREFIX, OTP_LENGTH, RESEND_SECONDS } from "../../data/constants.js";
import { verifyOtp } from "../../lib/mockApi.js";
import { formatMobile } from "../../lib/validators.js";
import BackButton from "../ui/BackButton.jsx";
import Button from "../ui/Button.jsx";
import OtpInput from "../ui/OtpInput.jsx";

const invalidCodeMessage = "That code didn't match. Try again.";

export default function OtpStep({ mobile, onBack }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [remainingSeconds, setRemainingSeconds] = useState(RESEND_SECONDS);
  const [isVerifying, setIsVerifying] = useState(false);
  const { completeAuth } = useAuthFlow();
  const formattedTime = `${String(Math.floor(remainingSeconds / 60)).padStart(
    2,
    "0",
  )}:${String(remainingSeconds % 60).padStart(2, "0")}`;
  const formattedMobile = `${COUNTRY_PREFIX} ${formatMobile(mobile)}`;

  useEffect(() => {
    if (remainingSeconds === 0) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setRemainingSeconds((seconds) => Math.max(seconds - 1, 0));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [remainingSeconds]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (code.length !== OTP_LENGTH || isVerifying) {
      return;
    }

    setIsVerifying(true);
    try {
      const { ok } = await verifyOtp(code);
      if (ok) {
        completeAuth("mobile");
      } else {
        setError(invalidCodeMessage);
      }
    } finally {
      setIsVerifying(false);
    }
  }

  function handleResend() {
    setCode("");
    setError("");
    setRemainingSeconds(RESEND_SECONDS);
  }

  return (
    <div className="px-6 pb-8 pt-5 font-geist sm:px-10 sm:pb-10">
      <BackButton onClick={onBack} />
      <h1
        className="mt-2 text-2xl font-semibold leading-8 text-ink"
        id="otp-step-title"
      >
        Enter verification code
      </h1>
      <p className="mt-2 text-[15px] leading-5 text-ink-muted">
        We sent a 6-digit code to {formattedMobile}.
      </p>

      <form className="mt-6" onSubmit={handleSubmit}>
        <OtpInput
          error={error}
          onChange={(nextCode) => {
            setCode(nextCode);
            setError("");
          }}
          value={code}
        />
        <div className="mt-4 flex min-h-10 items-center justify-center">
          {remainingSeconds > 0 ? (
            <p className="text-center text-sm text-ink-muted">
              Didn't get a code? Resend in{" "}
              <span className="text-ink-strong">{formattedTime}</span>
            </p>
          ) : (
            <button
              className="min-h-10 rounded-md px-2 text-sm text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
              onClick={handleResend}
              type="button"
            >
              Didn't get a code? Resend
            </button>
          )}
        </div>
        <Button
          className="mt-4 h-10"
          disabled={code.length !== OTP_LENGTH || isVerifying}
          type="submit"
        >
          Verify
        </Button>
      </form>
    </div>
  );
}
