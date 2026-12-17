import { useState } from "react";
import Button from "../ui/Button.jsx";
import Modal from "../ui/Modal.jsx";
import TextInput from "../ui/TextInput.jsx";

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 16 16"
    >
      <rect
        height="12"
        rx="1.25"
        stroke="currentColor"
        strokeWidth="1.25"
        width="8.5"
        x="3.75"
        y="2"
      />
      <path
        d="M6.5 11.5h3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.25"
      />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 48 48">
      <path
        className="fill-blue-500"
        d="M43.6 20.1H42V20H24v8h11.3A12 12 0 0 1 24 36a12 12 0 1 1 8-20.9l5.7-5.7A20 20 0 1 0 44 24c0-1.3-.1-2.6-.4-3.9Z"
      />
      <path
        className="fill-green-600"
        d="M6.3 14.7 13 19.5A12 12 0 0 1 32 15.1l5.7-5.7A20 20 0 0 0 6.3 14.7Z"
      />
      <path
        className="fill-yellow-500"
        d="M24 44c5.2 0 9.9-2 13.4-5.3l-6.2-5.2A12 12 0 0 1 13 28.5l-6.6 5.1A20 20 0 0 0 24 44Z"
      />
      <path
        className="fill-red-500"
        d="M6.4 33.6 13 28.5A12 12 0 0 1 13 19.5l-6.7-4.8a20 20 0 0 0 .1 18.9Z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 fill-current"
      viewBox="0 0 24 24"
    >
      <path d="M16.37 1.43c0 1.14-.42 2.2-1.22 3.18-1.01 1.21-2.23 1.14-2.23 1.14-.2-1.3.41-2.42 1.13-3.19.75-.8 2.32-1.13 2.32-1.13ZM20.57 17.63c-.44 1-.64 1.44-1.2 2.33-.77 1.24-1.86 2.78-3.21 2.79-1.2.01-1.51-.78-3.14-.77-1.63.01-1.97.79-3.17.78-1.35-.02-2.38-1.41-3.15-2.64-2.17-3.45-2.39-7.51-1.06-9.66.95-1.53 2.45-2.42 3.86-2.42 1.44 0 2.34.79 3.53.79 1.15 0 1.85-.79 3.51-.79 1.25 0 2.58.68 3.53 1.86-3.1 1.7-2.6 6.13.5 7.73Z" />
    </svg>
  );
}

export default function AuthModal({ onClose }) {
  const [email, setEmail] = useState("");

  return (
    <Modal labelledBy="auth-modal-title" onClose={onClose}>
      <div className="px-6 pb-6 pt-8 sm:px-10 sm:pb-6 sm:pt-9">
        <div
          aria-hidden="true"
          className="auth-logo-checkerboard mx-auto h-14 w-14 rounded-full"
        />
        <h1
          className="mt-5 text-center font-geist text-2xl font-semibold leading-8 text-ink"
          id="auth-modal-title"
        >
          Welcome to Creators.app
        </h1>
        <p className="mt-2 text-center font-geist text-[15px] leading-5 text-ink-muted">
          Please sign in or sign up below.
        </p>

        <div className="mt-4">
          <TextInput
            autoComplete="email"
            autoFocus
            className="font-geist"
            label="Email"
            labelAction={
              <button
                className="inline-flex min-h-10 items-center gap-2 rounded-md font-geist text-sm font-semibold text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
                type="button"
              >
                <PhoneIcon />
                Use Mobile Number
              </button>
            }
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@email.com"
            type="email"
            value={email}
          />
          <Button className="mt-4 h-10 font-geist" disabled>
            Continue with Email
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-border-soft px-6 py-6 sm:px-10 sm:pb-9 sm:pt-7">
        <Button className="h-10 font-geist" variant="soft">
          <GoogleIcon />
          Sign in with Google
        </Button>
        <Button className="h-10 font-geist" variant="soft">
          <AppleIcon />
          Sign in with Apple
        </Button>
      </div>
    </Modal>
  );
}
