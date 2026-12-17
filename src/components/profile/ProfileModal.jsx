import { useId, useRef, useState } from "react";
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_BYTES } from "../../data/constants.js";
import { isUsernameTaken } from "../../lib/mockApi.js";
import { usernameSuggestions } from "../../lib/validators.js";
import Button from "../ui/Button.jsx";
import InlineError from "../ui/InlineError.jsx";
import Modal from "../ui/Modal.jsx";

function normalizeUsername(value) {
  return value.toLowerCase().replace(/\s+/g, "");
}

function AvatarPlaceholder({ hasError, hasPhoto, onClick }) {
  return (
    <button
      aria-label={
        hasPhoto ? "Choose a different profile photo" : "Choose a profile photo"
      }
      className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
      onClick={onClick}
      type="button"
    >
      <div
        aria-hidden="true"
        className={`flex h-full w-full items-center justify-center rounded-full bg-avatar-bg text-avatar-icon ${
          hasError ? "ring-2 ring-danger-ring" : ""
        }`}
      >
        <svg aria-hidden="true" className="h-10 w-10" fill="none" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M5 21c.45-4.1 3.2-6.5 7-6.5s6.55 2.4 7 6.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </svg>
      </div>
      <span
        aria-hidden="true"
        className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-badge text-surface"
      >
        <svg aria-hidden="true" className="h-3 w-3" fill="none" viewBox="0 0 12 12">
          <path
            d="M6 2v8M2 6h8"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </svg>
      </span>
    </button>
  );
}

function ProfileField({
  autoComplete,
  error = false,
  errorId,
  id,
  label,
  onChange,
  placeholder,
  value,
  ...inputProps
}) {
  return (
    <div className="min-w-0">
      <label
        className="mb-2 block text-sm font-medium leading-5 text-ink-muted"
        htmlFor={id}
      >
        {label}
      </label>
      <input
        {...inputProps}
        aria-describedby={error ? errorId : undefined}
        aria-invalid={error || undefined}
        autoComplete={autoComplete}
        className={`h-12 w-full rounded-[10px] border bg-surface px-4 text-base leading-6 text-ink outline-none placeholder:text-ink-subtle focus-visible:ring-2 focus-visible:ring-offset-2 ${
          error
            ? "border-danger focus-visible:ring-danger"
            : "border-border focus-visible:ring-ink-strong"
        }`}
        id={id}
        onChange={onChange}
        placeholder={placeholder}
        value={value}
      />
    </div>
  );
}

function ProfileForm({
  canContinue,
  errorId,
  fieldId,
  firstName,
  isChecking,
  lastName,
  onFirstNameChange,
  onLastNameChange,
  onSubmit,
  onUsernameChange,
  photoError,
  suggestions,
  username,
  usernameError,
}) {
  return (
    <form className="mt-6" noValidate onSubmit={onSubmit}>
      <div className="grid grid-cols-2 gap-3">
        <ProfileField
          autoComplete="given-name"
          id={`${fieldId}-first`}
          label="First Name"
          onChange={onFirstNameChange}
          placeholder="First name"
          value={firstName}
        />
        <ProfileField
          autoComplete="family-name"
          id={`${fieldId}-last`}
          label="Last Name"
          onChange={onLastNameChange}
          placeholder="Last name"
          value={lastName}
        />
      </div>

      <div className="mt-4">
        <ProfileField
          autoCapitalize="none"
          autoComplete="username"
          error={usernameError}
          errorId={errorId}
          id={`${fieldId}-username`}
          label="Username"
          onChange={(event) => onUsernameChange(event.target.value)}
          placeholder="Choose a username"
          spellCheck={false}
          value={username}
        />
        {usernameError ? (
          <>
            <InlineError id={errorId}>
              This username is already taken.
            </InlineError>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              <span className="text-sm leading-5 text-ink-muted">Try:</span>
              {suggestions.map((suggestion) => (
                <button
                  className="rounded-full bg-surface-soft px-3 py-1 text-[13px] leading-5 text-ink-muted transition-colors hover:bg-border-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
                  key={suggestion}
                  onClick={() => onUsernameChange(suggestion)}
                  type="button"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </>
        ) : null}
        <p className="mt-2 text-center text-[13px] leading-5 text-ink-muted">
          creators.app/{username || "username"}
        </p>
      </div>

      <Button
        className="mt-5 h-10 !font-medium"
        disabled={!canContinue || isChecking}
        variant={photoError ? "attention" : "primary"}
        type="submit"
      >
        Continue
      </Button>
    </form>
  );
}

export default function ProfileModal() {
  const fieldId = useId();
  const usernameRef = useRef("");
  const photoFileRef = useRef(null);
  const photoErrorRef = useRef("");
  const fileInputRef = useRef(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState(false);
  const [photoFile, setPhotoFile] = useState(null);
  const [photoError, setPhotoError] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const canContinue =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    username.trim().length > 0;
  const errorId = `${fieldId}-username-error`;
  const suggestions = usernameSuggestions(firstName, lastName).map(
    normalizeUsername,
  );

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canContinue || isChecking) {
      return;
    }

    const submittedUsername = username;
    setIsChecking(true);
    try {
      const { taken } = await isUsernameTaken(submittedUsername);
      if (usernameRef.current !== submittedUsername) {
        return;
      }
      if (taken) {
        setUsernameError(true);
        return;
      }
      if (photoErrorRef.current) {
        return;
      }
      if (!photoFileRef.current) {
        updatePhotoError("required");
      }
    } finally {
      setIsChecking(false);
    }
  }

  function updateUsername(value) {
    const normalizedUsername = normalizeUsername(value);
    usernameRef.current = normalizedUsername;
    setUsername(normalizedUsername);
    setUsernameError(false);
  }

  function updatePhotoError(error) {
    photoErrorRef.current = error;
    setPhotoError(error);
  }

  function handlePhotoSelection(event) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) {
      return;
    }

    if (
      !ALLOWED_IMAGE_TYPES.includes(file.type) ||
      file.size > MAX_IMAGE_BYTES
    ) {
      updatePhotoError("file");
      return;
    }

    photoFileRef.current = file;
    setPhotoFile(file);
    updatePhotoError("");
  }

  const photoErrorMessage =
    photoError === "required"
      ? "A profile photo is required"
      : photoError === "file"
        ? "This file is too large. Please use a PNG or JPG under 5MB."
        : "";

  return (
    <Modal dismissible={false} labelledBy="profile-modal-title" size="profile">
      <div className="px-6 pb-7 pt-7 font-inter">
        <h1
          className="text-center text-2xl font-semibold leading-8 text-ink"
          id="profile-modal-title"
        >
          Complete your profile
        </h1>
        <p className="mt-2 text-center text-sm leading-5 text-ink-muted">
          This is how fans will see you.
        </p>

        <div className="mt-6">
          <AvatarPlaceholder
            hasError={Boolean(photoError)}
            hasPhoto={Boolean(photoFile)}
            onClick={() => fileInputRef.current?.click()}
          />
          <input
            accept="image/png,image/jpeg"
            className="hidden"
            onChange={handlePhotoSelection}
            ref={fileInputRef}
            type="file"
          />
          {photoErrorMessage ? (
            <InlineError variant="photo">{photoErrorMessage}</InlineError>
          ) : null}
        </div>

        <ProfileForm
          canContinue={canContinue}
          errorId={errorId}
          fieldId={fieldId}
          firstName={firstName}
          isChecking={isChecking}
          lastName={lastName}
          onFirstNameChange={(event) => setFirstName(event.target.value)}
          onLastNameChange={(event) => setLastName(event.target.value)}
          onSubmit={handleSubmit}
          onUsernameChange={updateUsername}
          photoError={photoError}
          suggestions={suggestions}
          username={username}
          usernameError={usernameError}
        />
      </div>
    </Modal>
  );
}
