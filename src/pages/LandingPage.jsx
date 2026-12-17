import { useCallback, useState } from "react";
import AuthModal from "../components/auth/AuthModal.jsx";
import { useAuthFlow } from "../context/AuthFlowContext.jsx";

const navigationItems = ["Nav 1", "Nav 2", "Nav 3", "Nav 4"];

export default function LandingPage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { reset } = useAuthFlow();
  const openAuth = () => {
    reset();
    setIsAuthOpen(true);
  };
  const closeAuth = useCallback(() => setIsAuthOpen(false), []);

  return (
    <div className="min-h-screen bg-wire-page font-inter">
      <header className="relative h-14 bg-wire-nav px-4 sm:px-8">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between">
          <div
            aria-label="Logo placeholder"
            className="h-4 w-[76px] bg-wire-logo"
            role="img"
          />

          <nav
            aria-label="Primary navigation"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 md:flex"
          >
            {navigationItems.map((item) => (
              <span className="text-base text-wire-body" key={item}>
                {item}
              </span>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-4 sm:gap-6">
            <button
              className="min-h-10 rounded-md px-1 text-sm text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2 sm:px-2 sm:text-base"
              onClick={openAuth}
              type="button"
            >
              Sign In
            </button>
            <button
              className="min-h-10 rounded-md bg-wire-btn-dark px-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2 sm:px-4 sm:text-base"
              onClick={openAuth}
              type="button"
            >
              Join as a Creator
            </button>
          </div>
        </div>
      </header>

      <main className="flex flex-col items-center px-4 pb-20 pt-14 sm:pt-16">
        <p className="text-center text-sm font-medium uppercase tracking-[0.12em] text-wire-eyebrow">
          PLACEHOLDER EYEBROW TEXT
        </p>
        <h1 className="mt-5 max-w-[700px] text-center text-[32px] font-bold leading-[1.1] text-wire-ink sm:text-5xl">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="mt-5 max-w-[640px] text-center text-base leading-[1.4] text-wire-body sm:text-lg">
          Placeholder supporting copy for the dummy landing page. This text
          stands in for real messaging until content is finalized.
        </p>

        <div className="mt-6 flex items-center justify-center gap-2">
          <button
            className="min-h-10 rounded-md bg-wire-btn-mid px-5 text-base text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
            type="button"
          >
            Get Started
          </button>
          <button
            className="min-h-10 rounded-md border border-wire-body/60 bg-white px-5 text-base text-wire-body focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-strong focus-visible:ring-offset-2"
            type="button"
          >
            Learn More
          </button>
        </div>

        <div className="mt-4 flex aspect-[2.17] w-full items-center justify-center bg-wire-img sm:w-[70%] sm:max-w-[856px]">
          <span className="text-sm font-medium text-wire-body">
            IMAGE PLACEHOLDER
          </span>
        </div>
      </main>

      {isAuthOpen ? <AuthModal onClose={closeAuth} /> : null}
    </div>
  );
}
