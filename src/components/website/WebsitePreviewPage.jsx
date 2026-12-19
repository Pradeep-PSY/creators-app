import { useNavigate } from "react-router-dom";
import { setSession } from "../../lib/mockApi.js";
import { useAuthFlow } from "../../context/AuthFlowContext.jsx";
import Button from "../ui/Button.jsx";
import PreviewFeatures from "./PreviewFeatures.jsx";
import SitePreview from "./SitePreview.jsx";
import ThemePanel from "./ThemePanel.jsx";

function BrowserFrame({ username }) {
  return (
    <section
      aria-label="Website preview"
      className="overflow-hidden rounded-[18px] border border-border shadow-xl shadow-black/10"
    >
      <div className="flex h-[30px] items-center gap-1.5 bg-surface-sunken px-3">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink-faint/30" />
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink-faint/30" />
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink-faint/30" />
        <span className="ml-1 rounded-full bg-surface px-3 py-1 text-[13px] leading-4 text-ink-muted">
          creators.app/{username || "aanya"}
        </span>
      </div>
      <div className="site-browser-viewport h-[440px] overflow-auto bg-surface sm:h-[520px]">
        <SitePreview />
      </div>
    </section>
  );
}

function ActionButtons({ profileDraft }) {
  const navigate = useNavigate();
  const onContinue = async () => {
    await setSession({
      email: profileDraft.email || "",
      profileComplete: true,
      name: `${profileDraft.firstName || ""} ${profileDraft.lastName || ""}`.trim(),
      username: profileDraft.username || "",
      photoDataUrl: profileDraft.photoDataUrl || "",
    });
    navigate("/dashboard");
  };

  return (
    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
      <Button
        className="h-11 !w-full !rounded-lg !px-6 text-base sm:!w-auto"
        onClick={onContinue}
        variant="accent"
      >
        Complete Building the Website
      </Button>
      <Button
        className="h-11 !w-full !rounded-lg !border !border-border !px-6 text-base sm:!w-auto"
        onClick={onContinue}
        variant="soft"
      >
        Skip to Dashboard
      </Button>
    </div>
  );
}

export default function WebsitePreviewPage() {
  const { profileDraft } = useAuthFlow();

  return (
    <main className="min-h-screen bg-surface px-4 pb-8 pt-8 font-inter sm:px-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold leading-[1.2] text-ink sm:text-4xl">
          Here's your website
        </h1>
        <p className="mt-1 text-base leading-6 text-ink-muted sm:text-lg">
          Preview and customize the look — you can always change this later.
        </p>
      </header>

      <div className="mx-auto mt-8 grid max-w-[1440px] gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(350px,1fr)]">
        <BrowserFrame username={profileDraft.username} />
        <div className="grid content-start gap-3">
          <ThemePanel />
          <PreviewFeatures />
        </div>
      </div>

      <div className="mx-auto max-w-[1440px]">
        <ActionButtons profileDraft={profileDraft} />
      </div>
    </main>
  );
}
