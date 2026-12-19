import { useEffect, useId, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_BYTES } from "../../data/constants.js";
import { isUsernameTaken, setSession, uploadPhoto } from "../../lib/mockApi.js";
import { usernameSuggestions } from "../../lib/validators.js";
import { useAuthFlow } from "../../context/AuthFlowContext.jsx";
import Button from "../ui/Button.jsx";
import InlineError from "../ui/InlineError.jsx";
import Modal from "../ui/Modal.jsx";
import PhotoCropModal from "./PhotoCropModal.jsx";
import UploadFailedModal from "./UploadFailedModal.jsx";

function normalizeUsername(value) {
  return value.toLowerCase().replace(/\s+/g, "");
}

function getPhotoErrorMessage(error) {
  if (error === "required") {
    return "A profile photo is required";
  }
  if (error === "file") {
    return "This file is too large. Please use a PNG or JPG under 5MB.";
  }
  return "";
}

function useProfilePhoto() {
  const fileInputRef = useRef(null);
  const objectUrlsRef = useRef(new Set());
  const photoUrlRef = useRef(null);
  const photoBlobRef = useRef(null);
  const photoErrorRef = useRef("");
  const [photoUrl, setPhotoUrl] = useState(null);
  const [photoBlob, setPhotoBlob] = useState(null);
  const [photoError, setPhotoError] = useState("");
  const [cropSession, setCropSession] = useState(null);
  const [pendingUpload, setPendingUpload] = useState(null);
  const [isUploadFailed, setIsUploadFailed] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);

  useEffect(
    () => () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrlsRef.current.clear();
    },
    [],
  );

  function createManagedUrl(fileOrBlob) {
    const url = URL.createObjectURL(fileOrBlob);
    objectUrlsRef.current.add(url);
    return url;
  }

  function revokeManagedUrl(url) {
    if (url && objectUrlsRef.current.delete(url)) {
      URL.revokeObjectURL(url);
    }
  }

  function updatePhotoError(error) {
    photoErrorRef.current = error;
    setPhotoError(error);
  }

  function clearSavedPhoto() {
    revokeManagedUrl(photoUrlRef.current);
    photoUrlRef.current = null;
    photoBlobRef.current = null;
    setPhotoUrl(null);
    setPhotoBlob(null);
  }

  function commitPhoto(upload) {
    if (photoUrlRef.current !== upload.previewUrl) {
      revokeManagedUrl(photoUrlRef.current);
    }

    photoUrlRef.current = upload.previewUrl;
    photoBlobRef.current = upload.blob;
    setPhotoUrl(upload.previewUrl);
    setPhotoBlob(upload.blob);
    setPendingUpload(null);
    setIsUploadFailed(false);
    updatePhotoError("");
  }

  function handleFileSelection(event) {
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

    updatePhotoError("");
    setCropSession({ file, sourceUrl: createManagedUrl(file) });
  }

  function cancelCrop() {
    if (cropSession) {
      revokeManagedUrl(cropSession.sourceUrl);
    }
    setCropSession(null);
  }

  async function saveCrop(blob) {
    if (!cropSession || isSaving) {
      return;
    }

    const upload = {
      file: cropSession.file,
      blob,
      previewUrl: createManagedUrl(blob),
    };
    setIsSaving(true);
    try {
      try {
        await uploadPhoto(upload.file);
      } catch {
        setPendingUpload(upload);
        setIsUploadFailed(true);
        cancelCrop();
        return;
      }

      commitPhoto(upload);
      cancelCrop();
    } finally {
      setIsSaving(false);
    }
  }

  async function retryUpload() {
    if (!pendingUpload || isRetrying) {
      return;
    }

    setIsRetrying(true);
    try {
      await uploadPhoto(pendingUpload.file);
      commitPhoto(pendingUpload);
    } catch {
      setIsUploadFailed(true);
    } finally {
      setIsRetrying(false);
    }
  }

  function cancelFailedUpload() {
    if (pendingUpload) {
      revokeManagedUrl(pendingUpload.previewUrl);
    }
    setPendingUpload(null);
    setIsUploadFailed(false);
    clearSavedPhoto();
    updatePhotoError("");
  }

  return {
    cancelCrop,
    cancelFailedUpload,
    cropSession,
    fileInputRef,
    handleFileSelection,
    isRetrying,
    isSaving,
    isUploadFailed,
    pendingUpload,
    photoBlob,
    photoBlobRef,
    photoError,
    photoErrorRef,
    photoUrl,
    retryUpload,
    saveCrop,
    updatePhotoError,
  };
}

function ProfileAvatar({ hasError, onPickPhoto, photoUrl }) {
  if (photoUrl) {
    return (
      <div className="flex flex-col items-center">
        <img
          alt="Profile photo"
          className={`h-20 w-20 rounded-full object-cover ${
            hasError ? "ring-2 ring-danger-ring" : ""
          }`}
          src={photoUrl}
        />
        <button
          className="mt-2 min-h-10 rounded-md px-2 text-sm font-medium text-ink-muted underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
          onClick={onPickPhoto}
          type="button"
        >
          Replace Photo
        </button>
      </div>
    );
  }

  return (
    <button
      aria-label="Choose a profile photo"
      className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
      onClick={onPickPhoto}
      type="button"
    >
      <div
        aria-hidden="true"
        className={`flex h-full w-full items-center justify-center rounded-full bg-avatar-bg text-avatar-icon ${
          hasError ? "ring-2 ring-danger-ring" : ""
        }`}
      >
        <svg
          aria-hidden="true"
          className="h-10 w-10"
          fill="none"
          viewBox="0 0 24 24"
        >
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
        <svg
          aria-hidden="true"
          className="h-3 w-3"
          fill="none"
          viewBox="0 0 12 12"
        >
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
  hasPhoto,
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
  const buttonVariant = photoError ? "attention" : hasPhoto ? "accent" : "primary";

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
        variant={buttonVariant}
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
  const navigate = useNavigate();
  const { email, setProfileDraft } = useAuthFlow();
  const photo = useProfilePhoto();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const canContinue =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    username.trim().length > 0;
  const errorId = `${fieldId}-username-error`;
  const photoErrorMessage = getPhotoErrorMessage(photo.photoError);
  const suggestions = usernameSuggestions(firstName, lastName).map(
    normalizeUsername,
  );

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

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
      if (photo.photoErrorRef.current) {
        return;
      }
      if (!photo.photoBlobRef.current) {
        photo.updatePhotoError("required");
        return;
      }

      const photoDataUrl = await blobToDataUrl(photo.photoBlobRef.current);
      const profileDraft = {
        email,
        firstName,
        lastName,
        username: submittedUsername,
        photo: photo.photoBlobRef.current,
        photoDataUrl,
      };
      setProfileDraft(profileDraft);
      await setSession({
        email,
        profileComplete: true,
        name: `${firstName} ${lastName}`,
        username: submittedUsername,
        photoDataUrl,
      });
      navigate("/website-preview");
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

  function openFilePicker() {
    photo.fileInputRef.current?.click();
  }

  if (photo.cropSession) {
    return (
      <PhotoCropModal
        imageSrc={photo.cropSession.sourceUrl}
        isSaving={photo.isSaving}
        onCancel={photo.cancelCrop}
        onSave={photo.saveCrop}
      />
    );
  }

  return (
    <>
      <Modal
        active={!photo.isUploadFailed}
        dismissible={false}
        labelledBy="profile-modal-title"
        size="profile"
      >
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
            <ProfileAvatar
              hasError={Boolean(photo.photoError)}
              onPickPhoto={openFilePicker}
              photoUrl={photo.photoUrl}
            />
            <input
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={photo.handleFileSelection}
              ref={photo.fileInputRef}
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
            hasPhoto={Boolean(photo.photoBlob)}
            isChecking={isChecking}
            lastName={lastName}
            onFirstNameChange={(event) => setFirstName(event.target.value)}
            onLastNameChange={(event) => setLastName(event.target.value)}
            onSubmit={handleSubmit}
            onUsernameChange={updateUsername}
            photoError={photo.photoError}
            suggestions={suggestions}
            username={username}
            usernameError={usernameError}
          />
        </div>
      </Modal>

      {photo.isUploadFailed && photo.pendingUpload ? (
        <UploadFailedModal
          isRetrying={photo.isRetrying}
          onCancel={photo.cancelFailedUpload}
          onRetry={photo.retryUpload}
        />
      ) : null}
    </>
  );
}
