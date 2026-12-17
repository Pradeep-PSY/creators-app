import Button from "../ui/Button.jsx";
import Modal from "../ui/Modal.jsx";

function WarningIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 3 22 21H2L12 3Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
      <path
        d="M12 9v5M12 17v.1"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export default function UploadFailedModal({
  isRetrying,
  onCancel,
  onRetry,
}) {
  return (
    <Modal
      active
      dismissible={false}
      labelledBy="upload-failed-title"
      size="profile"
      stacked
    >
      <div className="px-6 pb-6 pt-7 font-inter">
        <h1
          className="text-center text-2xl font-semibold leading-8 text-ink"
          id="upload-failed-title"
        >
          Upload failed
        </h1>
        <p className="mt-2 text-center text-[15px] leading-5 text-ink-muted">
          Check your connection and try again.
        </p>

        <div className="mt-6 flex aspect-square flex-col items-center justify-center rounded-2xl bg-surface-sunken">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-ink-strong">
            <WarningIcon />
          </div>
          <p className="mt-3 text-base font-medium text-ink">Upload failed</p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button
            className="h-10 !font-medium"
            disabled={isRetrying}
            onClick={onCancel}
            variant="ghost"
          >
            Cancel
          </Button>
          <Button
            className="h-10 !font-medium"
            disabled={isRetrying}
            onClick={onRetry}
          >
            Try Again
          </Button>
        </div>
      </div>
    </Modal>
  );
}
