# rules.md — Creators.app frontend (read this before every task)

You are building a **frontend-only** React + Vite + Tailwind app called **Creators.app**.
There is **no backend**. Every "API" is a local function reading dummy JSON.
These rules apply to every phase. If a phase prompt conflicts with this file, the phase prompt wins for that phase only.

---

## 0. Working rules (anti-hallucination)

1. **The screenshots are the source of truth.** Match them exactly: copy, spacing, colors, states. Do not "improve" the design.
2. **Never invent UI.** No extra buttons, icons, links, animations, close (X) buttons, toasts or text that are not in the screenshots. If something is needed but not shown, **ask**, do not guess.
3. **Copy text verbatim** from the screenshots (including punctuation, e.g. `That code didn't match. Try again.`).
4. **Only build the current phase.** Do not touch, restyle or refactor code of other phases unless the prompt says so. Do not build future screens "to save time".
5. **Before coding**, reply with (a) a 5-line plan, (b) the list of files you will create/edit, (c) any doubts. Then code.
6. **No new dependencies** without asking first (state the package, why, and the bundle cost). Check `package.json` before assuming anything is installed (router, icons, etc.).
7. **Check the Tailwind version** in `package.json` (v3 vs v4) and register tokens the right way for that version (`tailwind.config.js` `theme.extend` for v3, `@theme` in CSS for v4). Never hardcode hex values in components. Always use the tokens below.
8. The black bars at the very top and bottom of the modal screenshots, and the blurred page behind the modal, are **screenshot artifacts / backdrop**. Do not build the black bars.
9. Screenshots appear captured at **2x** (2464px wide, i.e. ~1232px viewport). Pixel sizes in this file are already divided by 2 and are approximate (±2px). Prefer Tailwind scale values that land closest.
10. Finish every phase with a short "Done / Not done / Assumptions" list.

---

## 1. Stack and structure

- React + Vite + Tailwind. Functional components, hooks, plain JS or TS (follow whatever the project already uses).
- Routing: use `react-router-dom` **only if already installed**; otherwise ask. Routes: `/` (landing, auth modals open over it), `/website-preview`, `/dashboard` (= Bookings, see §9), `/dashboard/availability`, `/dashboard/pricing`, `/dashboard/past-calls`, `/call/:id` (placeholder), plus empty placeholder pages for the other sidebar items (§9.1).
- Suggested structure (keep it, do not reorganise):

```
src/
  components/
    ui/            Button, TextInput, PasswordInput, InlineError, Modal, BackButton, EmailChip, OtpInput, Avatar
    auth/          AuthModal, EmailStep, MobileStep, LoginStep, CreateAccountStep, ForgotPasswordStep, ForgotSentStep, OtpStep
    profile/       ProfileModal, PhotoCropModal, UploadFailedModal
    website/       WebsitePreviewPage, SitePreview, ThemePanel
    dashboard/     DashboardLayout, Sidebar, UserMenu, Toast(+Provider), ToastNotification, TimeTravelPanel
    bookings/      BookingsPage, IntroHero, SetupChecklist, StatCards, RequestCard, UpcomingRow, NextCallCard, AiAgentCard, BookingLinkCard, RequestDrawer, DeclineModal
    availability/  AvailabilityPage, PageTabs, WeeklyHours, TimeRangeChip, TimeDropdown, CopyHoursPopover, UnavailableDays, AddUnavailableModal, BookingRules, BarterCard, UnsavedChangesModal, BookingPagePill
    pricing/       PricingPage, PriceMatrix, BrandCallsCard, FanPreviewCard
  pages/           LandingPage
  context/         AuthFlowContext
  data/            users.json, constants.js
  lib/             validators.js, mockApi.js, time.js (IST helpers), storage.js (localStorage wrapper), seed.js (relative-to-now seed)
  hooks/           useNow (IST clock), useBookings, useAvailability, usePricing
```

- **Mock API rule:** all fake backend logic lives in `lib/mockApi.js` as async functions with a small artificial delay (300-600 ms) and returns plain objects. Components never read the JSON directly.

---

## 2. Design tokens (measured from the screenshots)

Register all of these as Tailwind tokens. Names below are the token names to use.

### 2.1 Colors — product UI (auth modals, profile modals, website preview page)

| Token | Hex | Used for |
|---|---|---|
| `ink` | `#353241` | Titles, labels, typed input text, body text on white |
| `ink-strong` | `#18171D` | **Primary button background**, "Forgot password?", "Edit", OTP digits, chip text |
| `ink-muted` | `#5F5F69` | Subtitles, field labels, "Use Mobile Number", Cancel, helper text |
| `ink-subtle` | `#6C6C77` | Placeholders, hint text under inputs (`Use 8+ characters…`, `creators.app/username`) |
| `ink-faint` | `#73737A` | "Try:" label next to username suggestions |
| `surface` | `#FFFFFF` | Modal card, inputs |
| `surface-soft` | `#FAFAF8` | Social buttons (Google/Apple) background, "Skip to Dashboard" button |
| `surface-sunken` | `#F1F0EC` | Email chip background, upload-failed panel, website browser chrome, font option cards |
| `chip` | `#F2F2F5` | Username suggestion chips |
| `border` | `#E2E0E6` | Input border, card border, social button border (1px) |
| `border-soft` | `#E9E8EC` | Slider track |
| `disabled-bg` | `#E6E6E8` | Disabled button background |
| `disabled-fg` | `#A6A6AD` | Disabled button label |
| `btn-attention` | `#8A8A94` | Continue button after a failed submit (photo missing / photo error) — see §6 |
| `danger` | `#DB332E` | Error borders and error text (email, password, OTP, username) |
| `danger-ring` | `#E5484D` | Red ring around the avatar when photo is missing / too large |
| `danger-text-dark` | `#9C2226` | Photo error text (`A profile photo is required`, `This file is too large…`) |
| `avatar-bg` | `#D9D9D9` | Empty avatar circle |
| `avatar-icon` | `#808080` | Person icon inside empty avatar |
| `badge` | `#353241` | The small round "+" badge on the avatar |
| `accent` | `#592EFF` | Brand purple: Continue button once photo is uploaded, "Complete Building the Website", preview-site buttons |

**Backdrop behind modals:** the landing page, blurred, with a light white tint. Use `backdrop-blur` (≈ `backdrop-blur-md`) + `bg-white/40`. Card shadow: soft, large, low opacity (≈ `shadow-xl shadow-black/10`).

### 2.2 Colors — landing page (lo-fi wireframe, intentionally grey)

The landing page is a placeholder wireframe. Build it exactly as the greys below and keep these tokens **separate** from the product tokens so it can be replaced later.

| Token | Hex | Used for |
|---|---|---|
| `wire-nav` | `#F5F5F5` | Navbar background |
| `wire-page` | `#FAFAFA` | Page background |
| `wire-logo` | `#BFBFBF` | Logo placeholder block |
| `wire-img` | `#D9D9D9` | Hero image placeholder |
| `wire-ink` | `#333333` | Headline |
| `wire-body` | `#737373` | Nav links, supporting copy |
| `wire-eyebrow` | `#8C8C8C` | Eyebrow text |
| `wire-btn-dark` | `#1E1E1E` | "Join as a Creator" button |
| `wire-btn-mid` | `#4D4D4D` | "Get Started" button |

### 2.3 Website-preview theme options (screen: "Here's your website")

| Option | Hex |
|---|---|
| Purple (default, selected) | `#592EFF` |
| Charcoal | `#000000` |
| Orange | `#FF4D00` |
| Red | `#E9281F` |

Font options: **Geist** (default, selected), **Figtree**, **DM Sans**, **Urbanist**.
Theme choice changes **only the preview site inside the browser mock** (its accent buttons, links, and font). The surrounding page UI stays as is.

### 2.4 Typography

Load from Google Fonts via `<link>` in `index.html`: Inter, Geist, Figtree, DM Sans, Urbanist (weights 400, 500, 600, 700).

| Area | Font | Notes |
|---|---|---|
| Landing page, profile modals (Complete your profile, Crop, Upload failed), "Here's your website" page chrome | **Inter** | Observed in screenshots |
| Auth modals (Signup/Email, Mobile, Password, Create password, OTP, Forgot/Check inbox) | **Geist** | Best visual match from pixels. Side-by-side compare with the screenshot and report if it looks off |
| Preview site inside the browser mock | Selected font from §2.3 | Default Geist |

Type scale (approximate, CSS px):

| Role | Size / weight / color |
|---|---|
| Auth modal title ("Welcome to Creators.app") | 24 / 600 / `ink` |
| Profile modal title ("Complete your profile") | 28 / 700 / `ink` |
| Subtitle | 15 / 400 / `ink-muted` |
| Field label ("Email", "First Name", "Username") | 14 / 600 for auth modals, 14 / 500 for profile modal / `ink` or `ink-muted` |
| Input text and placeholder | 16 / 400 / `ink` and `ink-subtle` |
| Button label | 16 / 600 (auth) or 16 / 500 (profile) |
| Error text | 13 / 400 / `danger` (photo errors use `danger-text-dark`) |
| Hint / helper text | 13 / 400 / `ink-subtle` |
| Landing headline | 48 / 700, line-height 1.1, `wire-ink` |
| Website page title ("Here's your website") | 36 / 700 / `ink` |

### 2.5 Shape, size, spacing

| Thing | Value |
|---|---|
| Auth modal card | width ≈ 480px (`max-w-[480px]`, `w-full`), radius ≈ 24px, padding ≈ 40px, 1px `border` |
| Profile modal card | width ≈ 376px, radius ≈ 24px, padding ≈ 32px |
| Input | height ≈ 48px, radius ≈ 12px, 1px `border`, horizontal padding 16px |
| Primary button | full width, height ≈ 40px, radius ≈ 10px |
| Social button | full width, height ≈ 32-36px, radius ≈ 10px, `surface-soft`, 1px `border`, icon + label centered |
| OTP box | 48 x 48px, radius ≈ 12px, 6 boxes spread to full row width |
| Avatar | 80px circle, `+` badge ≈ 18px at bottom-right |
| Username suggestion chip | pill, `chip` background, 13px text |
| Landing navbar height | ≈ 56px |
| Error state | 1px `danger` border (2px ring feel), warning-triangle icon + error text below the field |

Stack of vertical rhythm: label → 8px → input → 8px → helper/error → 16-20px → button.

---

## 3. Components contract (build once, reuse everywhere)

- **Button** — variants: `primary` (ink-strong), `accent` (purple), `ghost` (text only, e.g. Cancel), `soft` (surface-soft + border). States: default, disabled (`disabled-bg` + `disabled-fg`, `cursor-not-allowed`), `attention` (`btn-attention`, still clickable). Always `w-full` unless inside a 2-button row.
- **TextInput / PasswordInput** — error prop turns the border `danger` and renders `InlineError` below. PasswordInput has the eye icon toggle on the right (show/hide).
- **InlineError** — warning-triangle outline icon + text, `danger` color.
- **EmailChip** — `surface-sunken` rounded row: email on the left, bold `Edit` on the right. Clicking Edit goes back to the email step with the email prefilled.
- **BackButton** — small left-arrow icon, top-left of the card.
- **OtpInput** — 6 single-digit boxes, auto-advance, backspace goes to previous, paste fills all six, numeric only. Error state: all boxes red border and red digits.
- **Modal** — fixed overlay with blurred backdrop, centered card, focus trap, `aria-modal`, Esc closes the **auth** modals only (never the profile modal, it is a required step). No close (X) button anywhere.
- Icons: use inline SVG or the icon library already installed. Icons seen in designs: phone, envelope, warning triangle, eye, left arrow, plus, person, image (small/large for slider ends), link, card, Google "G" (multicolor), Apple logo.

---

## 4. Responsive rules

- Mobile first. Breakpoints: default (≤ 639px), `sm` 640, `md` 768, `lg` 1024.
- Modals: on screens < 640px the card becomes `w-[calc(100%-32px)]`, padding 24px, vertically centered, scrollable if taller than the viewport (`max-h-[calc(100dvh-32px)] overflow-y-auto`).
- Landing: nav links (Nav 1-4) collapse on mobile; keep **Sign In** and **Join as a Creator** visible (Join may shrink). Hero text scales: headline 32px on mobile, 48px on desktop. Hero image placeholder keeps aspect ratio, full width with page gutters.
- "Here's your website" page: two columns on `lg` (preview left, theme panel right); stacked on smaller screens (panel below preview). Browser mock scales down, its inner site may scroll.
- No horizontal page scroll at 320px width.
- Touch targets ≥ 40px.

---

## 5. Dummy data and constants

`src/data/users.json` (exact shape):

```json
{
  "users": [
    { "id": "u_1", "email": "aanya@example.com", "password": "Test@1234",
      "firstName": "Aanya", "lastName": "Kapoor", "username": "aanya" }
  ],
  "takenUsernames": ["aanya", "maya", "admin", "creator", "creators"]
}
```

`src/data/constants.js`:

| Constant | Value |
|---|---|
| `DUMMY_OTP` | `"482916"` |
| `OTP_LENGTH` | `6` |
| `RESEND_SECONDS` | `30` |
| `COUNTRY_PREFIX` | `"+91"` |
| `MAX_IMAGE_BYTES` | `5 * 1024 * 1024` |
| `ALLOWED_IMAGE_TYPES` | `["image/png", "image/jpeg"]` |
| `FAIL_UPLOAD_KEYWORD` | `"fail"` (a file whose name contains this simulates an upload failure) |

Mock API behaviour:

- `checkEmail(email)` → `{ exists: boolean }`. Exists only if it matches a user in `users.json` (case-insensitive). Any other valid email is a **new account**.
- `login(email, password)` → success only on exact match with the stored password, else `{ ok:false }`.
- `createAccount(email, password)` → ok.
- `sendReset(email)` → ok.
- `sendOtp(mobile)` → ok for **any** number. `verifyOtp(code)` → ok only if `code === DUMMY_OTP`.
- `isUsernameTaken(username)` → checks `takenUsernames` and `users[].username`, case-insensitive.
- `uploadPhoto(file)` → rejects if `file.name` contains `FAIL_UPLOAD_KEYWORD`, otherwise resolves.
- Google/Apple buttons: no popup. They call `completeAuth("google" | "apple")` which behaves like any successful sign-in.

---

## 6. Flow and state rules

Single source of truth: `AuthFlowContext` holds `{ step, email, mobile, isExistingUser, authMethod, profileDraft }`.

**Steps (enum):** `email`, `mobile`, `login`, `signup`, `forgot-sent`, `forgot-reset`, `otp`, `profile`.
Profile overlays: `crop`, `upload-failed` (shown on top of `profile`).

```
Landing ── Sign In / Join as a Creator ──► AuthModal(step=email)
email  ── Use Mobile Number ──► mobile
email  ── Continue (valid) ──► checkEmail ──► exists ? login : signup
email  ── Google / Apple ──► completeAuth ──► profile
login  ── Log In (ok) ──► profile
login  ── Forgot password? ──► forgot-sent
forgot-sent  ── Didn't get it? Resend link ──► forgot-reset
forgot-reset ── Send Reset Link ──► forgot-sent
forgot-sent  ── Back to Log In ──► login
signup ── Create Account ──► profile
mobile ── Send Code ──► otp ── Verify (code 482916) ──► profile
profile ── Continue (all checks pass) ──► /website-preview
website-preview ── Complete Building the Website / Skip to Dashboard ──► /dashboard (Bookings, first-time intro if setup incomplete)
login (returning user, profile complete) ── Log In ──► /dashboard directly
```

Back arrow = previous step (email chip `Edit` = back to `email` with value kept). "Use Email" on the mobile step returns to `email`.
Every successful sign-in method (create account, OTP, Google, Apple, and email login of a **new/incomplete** user) ends at the **profile** step. **Exception (updated in §9.2):** a returning user whose profile is already complete (e.g. seeded `aanya@example.com`) skips profile and website-preview and goes straight to `/dashboard`.

### Per-screen behaviour

**Email step**
- `Continue with Email` is disabled while the input is empty, enabled as soon as there is any text.
- On click, validate with a standard email regex. Invalid → red border + `Please enter a valid email address.` The button stays enabled. Error clears on next keystroke.

**Login step** (existing email)
- Back arrow, EmailChip, `Enter your password`, `Welcome back! Enter your password to continue.`, password field with eye toggle, `Forgot password?` right-aligned, `Log In`.
- `Log In` disabled while empty, enabled on any text.
- Wrong password → red border + `Incorrect password. Try again or reset it.`; button stays enabled; error clears on next keystroke.

**Signup step** (new email)
- `Create a password`, `You're creating a new Creators.app account.`, helper `Use 8+ characters with a mix of letters, numbers & symbols.`
- **Live validation**: rule = length ≥ 8 AND has a letter AND has a number AND has a symbol.
- Empty → `Create Account` disabled, helper shown.
- Typed but weak → red border, helper replaced by `Password must be 8+ characters and include a letter, a number, and a symbol.`, button **disabled**.
- Strong → no error, helper shown, button enabled.

**Forgot password** (order is deliberate, follows the README)
- `Forgot password?` → shows **forgot-sent** (`Check your inbox`, `We've sent a password reset link to {email}.`, `Back to Log In`, small grey link `Didn't get it? Resend link`).
- Clicking `Didn't get it? Resend link` → shows **forgot-reset** (`Reset your password`, `We'll send a reset link to the email above.`, `Send Reset Link`).
- `Send Reset Link` → back to forgot-sent.

**Mobile step**
- Label `Mobile number`, toggle `Use Email`, field with fixed prefix `+91`, placeholder `+91 00000 00000`, formatted as `+91 98765 43210` while typing, digits only, max 10 digits after prefix.
- `Send Code` enabled only when 10 digits entered. Any number is accepted.

**OTP step**
- Back arrow, `Enter verification code`, `We sent a 6-digit code to +91 98765 43210.`, 6 boxes, `Didn't get a code? Resend in 00:30` (live countdown mm:ss), `Verify`.
- `Verify` disabled until 6 digits. Wrong code → all boxes red + `That code didn't match. Try again.`; Verify stays enabled; error clears on edit.
- When the timer hits 00:00 the text becomes `Didn't get a code? Resend` (clickable, restarts the 30s timer and clears boxes).

**Profile step** (`Complete your profile`, `This is how fans will see you.`)
- Avatar (empty circle + person icon + dark `+` badge) → click opens the system file picker.
- Fields: First Name, Last Name (side by side), Username. Live URL hint below username: `creators.app/{username}` (shows `creators.app/username` when empty).
- `Continue` is disabled until First, Last and Username are all non-empty. It does **not** require the photo to become enabled.
- On `Continue` click, run checks **in this order**:
  1. Username taken → red border + `This username is already taken.` + `Try:` row with 3 chips: `{first}.{last}`, `{first}_{lastInitial}`, `its{first}` (lowercase). Clicking a chip fills the username and clears the error. Stop here.
  2. No photo → red ring on avatar + `A profile photo is required` below avatar; `Continue` turns `btn-attention` (#8A8A94). Stop here.
  3. All good → go to `/website-preview`.
- Photo selected:
  - Not PNG/JPG or > 5MB → no crop modal; avatar red ring + `This file is too large. Please use a PNG or JPG under 5MB.`; Continue is `btn-attention`.
  - Valid → **Crop your photo** modal (`For best results, use a PNG or JPG image at least 300 × 300px.` — this is a hint, do not enforce), circular crop overlay, zoom slider with small-image icon on left and large-image icon on right, `Cancel` (ghost) and `Save Photo` (primary).
  - `Save Photo` → `uploadPhoto`. Failure → **Upload failed** modal on top of the profile modal (`Upload failed`, `Check your connection and try again.`, grey panel with warning icon and `Upload failed`, `Cancel`, `Try Again`). `Try Again` retries the upload; `Cancel` closes it and leaves the avatar empty.
  - Success → avatar shows the cropped photo (circular), the `+` badge is replaced by an underlined text link `Replace Photo` under the avatar, errors clear, and **Continue becomes `accent` purple** (`#592EFF`).
- Note: Continue is black when it is enabled without a photo, purple once a photo exists. This is intentional, follow the screenshots.

**Website preview page** (`Here's your website`, `Preview and customize the look — you can always change this later.`)
- Left: browser-window mock (3 grey dots, URL pill `creators.app/{username}`) containing a sample creator site (Maya Chen persona: profile card, highlights, feed with image grids, upcoming-event card, subscriptions). Static dummy content.
- Right: `Make it yours` card with `Color` swatches (selected swatch has a dark ring) and `Font` list (selected option has a dark 2px border); below it a card with 3 feature lines (image icon, card icon, link icon).
- Buttons: `Complete Building the Website` (accent) and `Skip to Dashboard` (soft). Both go to `/dashboard` (Bookings page, §9).
- Changing color/font updates the preview **live**.

---

## 7. Accessibility and quality bar

- Every input has a `<label>`; errors use `role="alert"` or `aria-live="polite"` and `aria-invalid`.
- Visible focus ring on every interactive element (use `ink-strong` ring).
- Enter submits the active step.
- Autofocus the first field of each step.
- Disabled buttons use the `disabled` attribute (except `attention` state, which stays clickable).
- Keep components small. No component over ~150 lines. No duplicated styles; extract to `ui/`.
- No `console.log`, no dead code, no TODO left behind. Keep ESLint clean.
- Do not store real passwords anywhere except the dummy JSON. localStorage is used **only** for the dummy data described in §9.2 (never for real passwords beyond the dummy JSON; the seeded dummy password stays in `users.json`).

---

## 8. Screenshot index (file → what it is)

Auth part 1 (`resources/`): `Landing_page`, `Signup_modal`, `singup_modal_with_email`, `signup_modal_with_incorrect_email`, `enter_password_for_already_exist_account`, `enter_password_to_enable_Login_button`, `enter_password_is_incorrect_at_login_button`, `enter_password_for_new_account`, `entered_password_for_new_account_enable_create_account_button`, `entered_password_for_create_account_is_weak_password`, `use_mobile_number_modal`, `mobile_number_added_to_enable_send_code_button`, `enter_verification_code`, `code_entered_enable_verify_button`, `incorrect_verification_code`, `forgot_password_clicked_send_the_reset_password_link`, `didn't_get_link_clicked_to_send_the_link`.

Profile part 2 (`New folder/`): `profile_completion_modal`, `entered_detail_enable_the_continue_button`, `username_is_taken_error`, `upload_profile_picture_warnig`, `profile_image_is_to_large_error`, `uploaded_image_modal`, `upload_failed_image_error`, `after_uploaded_image_profile_modal`, `after_clicking_continue_from_profile_section`.

(Note: some file names are misspelled — `singup`, `warnig`. Use them as they are.)

---

# PART 2 — DASHBOARD (Bookings, Availability, Pricing)

Everything below extends the rules above. §0 (anti-hallucination) still applies in full. Reference images for this part are in §12.

## 9. Dashboard scope, shell and flow

### 9.1 Shell (`DashboardLayout`, shown on every `/dashboard*` route)
- **Sidebar** (fixed left, ≈ 240px, bg `panel` `#F5F6F9`): logo "Creators.app"; card **YOUR WEBSITE** (avatar with initials + `creators.app/{username}` + chevron); sections **OVERVIEW**: Home, **Bookings** (active = white bg `surface`), Messages, Analytics; **MAIN**: Brands & Work (red count badge `3`), DM Automation, Scheduling Posts; **MORE**: Wallet & Earnings, Learn & Earn; bottom **user card**: avatar, name, email (truncated), up/down chevrons.
- User card shows the **logged-in user's** first+last name, email, and avatar (uploaded cropped photo if present, else initials). Clicking it opens a small menu with **Log out** and **Reset demo data** (only these two; dev convenience, keep it minimal and unobtrusive).
- Only **Bookings** is built. Home, Messages, Analytics, Brands & Work, DM Automation, Scheduling Posts, Wallet & Earnings, Learn & Earn, Past calls and `/call/:id` are **simple placeholder pages** (page title + "Coming soon" line). Do not design anything for them.
- On mobile (< 1024px) the sidebar becomes an off-canvas drawer opened by a hamburger in a slim top bar.

### 9.2 State, persistence, setup logic
- Persist to **localStorage** (wrap in try/catch, namespace `creators.`): `users` (profile-complete flag, photo data URL), `availability`, `pricing`, `unavailableDays`, `bookingRules`, `requests`, `upcoming`, `pastCalls`, `setup` (`{ hoursSaved, pricingSaved }`), `session`.
- A user is **returning** when profile-complete flag = true. Seeded `aanya@example.com` is returning **with setup complete**. Any other email completes profile → website-preview → "Skip to Dashboard".
- **Setup complete = hours saved AND pricing saved.** While incomplete, `/dashboard` renders the **first-time intro page**. Once complete it renders the **main Bookings page** (also on every later login). The AI-agent step is **"Coming soon"** (disabled, not counted in the "of 2 done" progress — see §10.1).
- New (non-seeded) accounts start with an **empty** bookings list (no requests, no upcoming) once setup completes; show a simple empty-state line only if a section is empty (e.g. "No requests right now."). Seeded Aanya has the full dummy data of §11.
- "Reset demo data" clears all `creators.*` keys and reloads the seed.

### 9.3 Time (IST everywhere)
- All schedules, countdowns, "Starts in…", "Respond in…", join gating and notifications use **Asia/Kolkata (UTC+5:30)**.
- `lib/time.js`: `nowIST()` derived from the device clock using `Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', … })`; store instants as UTC ms and format via Intl. `useNow()` ticks **every second** and is the only clock source (never call `Date.now()` in components).
- **Time-travel panel** (dev only, `import.meta.env.DEV`): tiny floating panel bottom-left with offset buttons (`+5 min`, `+30 min`, `+1 h`, `+1 day`, `Reset`). Adds an offset to `useNow()`. Not in screenshots, never shown in production build.
- **Seed dates are relative to now (IST)**, not hard-coded to Oct 2026 (screenshots are from Oct 2026; today is later). Keep the **times of day, durations, prices and ordering** from screenshots and shift the **dates**: e.g. next call = now + 2h15m (rounded to :00/:30), others on the following days.

## 10. Screen-by-screen behaviour

### 10.1 First-time intro (`first_time_intro_page`)
Header "Bookings" / "Get booked for 1:1 calls by fans and brands."
- **Dark hero** (`ink-strong`, radius ≈ 20px): eyebrow `BOOKINGS · 1:1 CALLS` (`hero-eyebrow`), headline `Get paid for your time, and let brands come to you`, copy `Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.` (`hero-sub`), white button `Set up bookings ↗`, note `Takes about 3 minutes. Nothing goes live until you share your link.` Right side: tilted white card (Priya Sharma · `Video · 30 min · Thu 4:00 PM` · `₹1,500` · Decline / Accept) and a pill `Nike wants a collab call` with concentric circles. This art is **static, decorative** (non-interactive).
- **Checklist card:** label `GET STARTED · 1 STEP + 1 OPTIONAL` (screenshot says "2 STEPS + 2 s OPTIONAL" — that is a design typo, use ours), progress bars + `{n} of 1 done`. Step 1 `Set your hours & prices` / `Pick when people can book you and what each call costs — all on one page.` / dark button `Set hours & prices`. Step 2 `Let AI take brand calls` + `Optional` pill / `Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.` — button shows **Coming soon** (disabled).
- Both `Set up bookings` and `Set hours & prices` → `/dashboard/availability`.
- Step 1 becomes done only when §9.2 "setup complete".

### 10.2 Availability & pricing page (shared header for both tabs)
- Top: `← Bookings` link, title **`Availability & pricing`**, subtitle `Set when people can book you, and what your calls cost.`
- **Tabs `Availability | Pricing`** (pill tabs, active = dark `ink-strong` with white text). **Must appear on every availability and pricing screen** (design bug fix: some screenshots omit it).
- Header right: timezone select `Asia/Kolkata (IST)` (single option, display only) + save button: Availability tab → `Save availability`; Pricing tab → `Save pricing`.
- Floating bottom-right pill: `Your booking page  creator.link/{username}  [Copy]  [↗ Open]`. Copy copies the string (no toast beyond a transient "Copied" label swap). Open goes to a placeholder.
- **Save button states:** disabled (`save-disabled` bg + `disabled-fg`) when there are no unsaved changes **and setup for that tab already saved**; **enabled from the start in first-time setup** (defaults prefilled, user can just save). Click → label `Saving…` (bg `ink`, disabled) ~800 ms → disabled again + bottom-center green toast `Availability saved` / `Your booked calls stay as they are` (for pricing: `Pricing saved` / same subline).
- After the **first successful save of both tabs**, setup is complete. If user saves Availability first, nothing redirects; they can switch to Pricing. After saving the second one, stay on the page (do not auto-redirect); the intro disappears next time they open `/dashboard`.

**Availability tab**
- Left **Weekly hours** card: desc `Set when you're free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent's hours while it's on.` Rows Mon–Sun: checkbox (`ink-strong`), day name, time-range chips (e.g. `10:00 AM – 1:00 PM`), `+` to add another range, `Copy` text link. Unchecked day shows `Unavailable` (`ink-faint`-ish `muted-label` color) and no chips. Defaults: Mon–Fri `10:00 AM – 1:00 PM` and `2:00 PM – 6:00 PM`, Sat `10:00 AM – 2:00 PM`, Sun off. Info note box (`panel`): `Changes to your hours only apply to new bookings — calls already booked won't change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.`
- **Time editor:** clicking a chip turns it into an inline editor: `start ▾ – end ▾`, dark ✓ button and ✕. Dropdown lists 30-minute steps; selected item has a ✓; times already used by other ranges of that day are greyed with `In use`; footer `Times already in your hours are greyed out.` **Anchor the dropdown directly under the trigger it belongs to** (screenshot shows it under the wrong row — design bug). Validate end > start; ranges must not overlap.
- **Copy popover:** `Copy {Day}'s hours to` + summary of that day's hours, checkbox list of the other 6 days, Sunday (if off) labelled `Turns it on`, note `Replaces the hours on the days you pick.`, buttons `Cancel` / `Copy to N days` (N dynamic, singular `Copy to Saturday` when the only choice). **Default pre-checked: every day that is enabled AND whose hours differ** from the source day. Days with identical hours are disabled, labelled `Same hours`, and a banner appears: `Mon, Wed, Thu and Fri already have these hours — nothing to copy there.` (list is dynamic). While the popover is open the `Copy` link of that day is bold `ink-strong`. If nothing can be copied, `Copy to…` button is disabled.
- **Right column:** 
  - **Unavailable days** card: desc `No one can book you on these days. If your AI agent is on, it still takes brand calls.` Items like `OCT 15–18` / `Travelling` / `Unavailable all day` with ✕ remove; button `Add unavailable days`.
  - **Booking rules** card: `Recommended settings — most creators keep these.` rows `Break between calls` (15 min), `Notice before a booking` (24 hours), `Book up to` (30 days ahead) as simple selects; link `Reset to recommended`. (Option lists: your reasonable choice, e.g. 0/15/30 min, 1/12/24/48 hours, 7/14/30/60 days — state your choice in your plan.)
  - **Barter collaborations** card: description from screenshot; status line `Available to you — under 10,000 Instagram followers` (**must wrap**, never clip); note `AI never takes a barter call, even if your AI agent is on. You'll handle those yourself.` Toggle behaviour only if the screenshot shows one; otherwise static.
- **Add unavailable days modal:** title `Add unavailable days`, sub `Pick the days you're not available. No one can book you on these days.`, ✕. Range-select calendar (`October 2026` style header with month nav, Mo–Su, past days greyed and unclickable, existing unavailable days shown disabled with note `Oct 15–18 is already unavailable (Travelling)`); selected range ends `ink-strong` circles, middle `border`. Summary bar (`range-bar` bg): `Tue, Oct 20 – Thu, Oct 22 · 3 days unavailable`. Input `Note for yourself (optional)` (placeholder `Goa shoot`). **Amber warning box** (bg `warn-bg`, text `warn-text`) appears only if booked calls fall in the range: `{n} booked calls fall on these days`, list each (`Ananya Rao  Wed, Oct 21 · 6:00 PM · Voice`), then `These calls stay booked. If you can't make one, cancel it from Upcoming — they'll get your booking link to pick another time.` Buttons `Cancel` / `Add unavailable days` (disabled until a range is picked). Calendar and dates are **dynamic from now (IST)**; the screenshot's October is only an example.
- **Unsaved-changes guards** (compare current state vs last-saved snapshot; apply to weekly hours changes):
  - Leaving to Bookings / any sidebar link / `← Bookings`: modal title `Save changes to availability?`, text `You changed your weekly hours. If you leave now, these changes won't be saved.`, buttons `Discard` (ghost) · `Save and leave` (primary) · `Keep editing` (soft).
  - Switching to the Pricing tab: same title, text `You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost.`, buttons `Discard` · `Save availability` · `Stay on Availability`.
  - Pricing mirror (our design): title `Save changes to pricing?`, texts analogous (`…If you leave now, these changes won't be saved.` / `…Save them before you switch to Availability, or they'll be lost.`), buttons `Discard` · `Save and leave` / `Save pricing` · `Keep editing` / `Stay on Pricing`.
  - Also block browser refresh/close with `beforeunload` when dirty.
  - `Discard` reverts to last saved and continues the navigation.

**Pricing tab** (not in screenshots — approved design, built from the same components)
- Same header, tabs and floating booking pill as Availability.
- Left card **Call prices**: desc `Set what each call costs. Turn a call type off if you don't offer it.` Matrix: rows `Video call`, `Voice call` (each with an on/off checkbox) × columns `15 min`, `30 min`, `60 min`; each cell a `₹` input (digits only). Defaults Video ₹1,000 / ₹1,500 / ₹2,800; Voice ₹800 / ₹1,200 / ₹2,200. Validation ₹100–₹50,000, inline `InlineError` `Enter an amount between ₹100 and ₹50,000.` Save disabled while invalid. At least one call type must stay on (else error `Keep at least one call type on.`). No platform-fee display.
- Right cards: **Brand calls** (`Minimum budget` ₹ input, default ₹10,000, helper `Brands below this budget can't request a call.`) and **How fans see it** (small preview listing enabled durations with prices, formatted `₹1,500`, updating live).
- Same typography, borders, radius and spacing as the Availability cards. Do not add any icon/illustration not already used elsewhere.

### 10.3 Bookings main page (`main_landing_page`) — final layout = union of all screenshots
- Title `Bookings`, sub `Manage 1:1 call requests from fans and brands, and your upcoming calls.` Header buttons (right): `Manage availability & Pricing` (outline → `/dashboard/availability`) and `Schedule a brand call` (dark; opens a simple placeholder modal/page "Coming soon" — nothing designed for it).
- **4 stat cards**: `Total live streams`, `Total video calls`, `Total audio calls`, `Total bookings`, each with value and green `+N from last week`. Use **varied** numbers (screenshot shows 1,000 everywhere — placeholder): e.g. 42 / 128 / 76 / 246 with `+3`, `+12`, `+5`, `+20`. Static (not computed).
- Below: **Brands | Fans** segmented tab (default **Fans**) on the left and `Past calls ›` link on the right. **This tab must appear on every Bookings screen** (including with the drawer open and during live-meeting state). 
- Two-column area: left = lists, right (≈ 340px) = Next-call card + AI card + Booking-link card. On < 1024px the right column stacks below.
- **NEEDS YOUR RESPONSE `{count chip}`** + `Unanswered requests expire after 48h, or 2h before the call`. **Request card:** avatar initial, name, `Video · 30 min` / `Voice · 15 min`, `@handle · First-time booking` or `Booked 2 calls before`, price on the right (Brands tab: budget like `₹25,000 budget` or `Barter`), amber pill `Respond in 22h` (live countdown to expiry = min(created+48h, slot start − 2h)), date row `Thu, Oct 8 · 4:00 – 4:30 PM`, optional line `1 other request for this time · the first one you accept gets the slot` (shown only when two pending requests share a slot), quoted message (card shows the short form, e.g. `"Excited to chat about my wellness routine — first time booking!"`; drawer shows the full text), `View details ›`, buttons `Decline` (outline) / `Accept` (dark). Selected (drawer-open) card gets a 1.5px `ink-strong` border. Expired requests disappear automatically.
- **UPCOMING `{count chip}`**: rows with date tile (`TODAY 5` — `ink-strong` bg when today, otherwise `panel` bg like `WED 7`), `4:00–4:30 PM`, name, `Video · 30 min · ₹1,500`, `Details` button and `⋯` menu (menu items only if you can justify them from screenshots; otherwise `⋯` opens nothing — ask in your plan). Right-side status per §10.4. Sorted by start time. Call that ends moves to **Past calls**.
- **Accept**: removes from Needs-response, inserts into Upcoming (sorted), shows green toast `Booked with Priya · Thu, Oct 8, 4:00 PM`. If another pending request has the **same slot**, it is removed (auto-declined silently) — keep it simple.
- **Decline**: opens the Decline modal (§10.5); the card's inline `Decline` and the drawer `Decline` both use it.
- **Brands tab**: same sections, data from §11.2; request-card layout identical to fan card, only the price slot differs. No other redesign.

### 10.4 Next-call card, live states and notifications
Next call = earliest upcoming call whose end is in the future. Let `t` = start − now (IST).
| State | Condition | Card | Upcoming row right side |
|---|---|---|---|
| Waiting | t > 10 min | dark card: `Next call · in 2h 15m`, disabled button `Opens at 3:50 PM`, `You can join 10 minutes before the call.` | `Starts in 2h 15m` |
| Join window | 0 < t ≤ 10 min | `Join call` enabled, green pill `Starts in 8 min` | green `Starts in 8 min` pill + `Join call` |
| Live | now ≥ start | `Live now · Started 2 min ago`, red `Join now`, line `{Name} is waiting for you.` | red `Live` pill (`live-bg`/`live-fg`) + red `Join now` |
- `Join call` / `Join now` / `Open lobby` → `/call/:id` (placeholder "Meeting room — coming soon").
- **Toasts (top-right), only when the user is NOT on a Bookings route** (e.g. on Availability or placeholder pages), each shown once per call:
  - At t ≤ 10 min: white card with eyebrow `STARTS IN 10 MIN`, title `Your call with Kabir is coming up`, sub `Kabir Singh · Video · 30 min`, actions `Remind me in 5 min` (re-shows after 5 min) and `Open lobby` (dark), ✕ close.
  - At start: white card eyebrow `LIVE NOW`, title `Kabir is waiting — your call has started`, actions `Dismiss` and `Join now` (red `danger-btn`).
  - Exact layout from `meeting_notification` and `meeting_started_notification` images.
- When the call has ended (start + duration passed) it moves to Past calls and the next one becomes Next call.

### 10.5 Request drawer and Decline flow
- `View details ›` or clicking a request card opens a **right drawer** (≈ 420px, white, rounded left corners, floating with a small margin; the rest of the page incl. sidebar is dimmed with `black/20`, click on it or the **✕ at top-right of the drawer** closes it; Esc closes too). Contents: avatar, name, `@handle · Fan since Aug 2026`, pills (`First-time booking`, `Respond in 22h`), rows **Call** (`Video call · 30 min`), **When** (`Thu, Oct 8 · 4:00 – 4:30 PM IST` + conflict line when applicable), **Payment** (`₹1,500 paid` / `Held safely until you accept. Refunded to Priya automatically if you decline.`), box `Message from Priya` with quote, bottom `Decline` (red outline) / `Accept` (dark).
- **Decline modal:** title `Decline Priya's request?`, sub `Thu, Oct 8 · 4:00 PM · Video · 30 min · ₹1,500`, ✕. `Reason` chips (single-select, default `I'm not available then`; others `Not something I offer`, `Fully booked this week`, `Other`). `Message for Priya (optional)` with helper `Priya will see this. A short note on why helps.`, textarea placeholder `e.g. "So sorry Priya, I'm travelling that day — would love to chat another time!"`, counter `0 / 300` (hard limit 300). Checked-by-default checkbox `Send my booking link so Priya can pick another time` + sub `They'll see your open times for the next 30 days.` Info row `Priya gets her ₹1,500 back automatically. The slot opens up for others.` Buttons `Cancel` / `Decline request` (`danger-btn`).
- After confirm: close modal and drawer, remove card, bottom-center green toast `Request declined · Priya is refunded ₹1,500` with **Undo** (≈ 6 s window; Undo restores the request exactly as before).

## 11. Dummy data (relative to now IST; times/prices from screenshots)

### 11.1 Seeded account `aanya@example.com` (setup complete, username `aanya`, name Aanya Kapoor)
Fan requests (Needs your response): 
1. Priya Sharma · `@priya.wellness` · Video 30 min · ₹1,500 · first-time · slot = tomorrow+1 4:00–4:30 PM · message `Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.` · expires in ~22h.
2. Rohan Mehta · `@rohan.lifts` · Voice 15 min · ₹800 · `Booked 2 calls before` · slot = day after Priya's, 11:00–11:15 AM · card quote `Quick fitness Q&A, following up on your last reel.` · expires ~40h.
3. Neha Verma · `@neha.reads` · Video 30 min · ₹1,500 · **same slot as Priya** (so Priya's card shows `1 other request for this time…`) · expires ~40h. The count chip therefore shows 3 (screenshots show 2; accepted deviation). Accepting either auto-removes the other (§10.3).
Upcoming: Kabir Singh (next call; start = now + 2h15m rounded to :30, Video 30 min ₹1,500), Ananya Rao (+2 days 6:00–6:15 PM, Voice 15 min ₹800), Meera Iyer (+5 days 12:00–12:30 PM, Video 30 min ₹1,500). Also seed **Mamaearth** (brand, Video, +3 days 2:00 PM) so the Add-unavailable warning example can appear for a range covering it.
Past calls: 2 dummy items (placeholder page lists them simply).

### 11.2 Brands tab
Requests: Zomato (`Video · 30 min`, `₹25,000 budget`, collab message), Lenskart (`Voice · 15 min`, `₹15,000 budget`), Nike (`Video · 30 min`, `Barter`). Each with `@brand-handle`, `Respond in Nh`, slot, short message. Upcoming (brands): Mamaearth. AI card text: `Your AI agent spoke with 2 brands — Zomato and Lenskart` + `View all ›` (→ placeholder).

### 11.3 Booking-link card
`Your booking link` / `One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and tell us who they are when booking.` / link `creator.link/{username}` / `Copy` / `Preview booking page` (placeholder).

## 12. Dashboard tokens (add to §2.1 set; sampled from zip 3 screenshots)

| Token | Hex | Used for |
|---|---|---|
| `panel` | `#F5F6F9` | Sidebar bg (active item: white + 1px `card-border`), soft panels, count chips, step chips, message boxes, note boxes, unavailable-day items, tab container |
| `card-border` | `#F0EFF2` | Dashboard card border (1px) |
| `track` | `#E2E0E6` | Progress bars, calendar range middle (same as `border`) |
| `range-bar` | `#F3F2F0` | Selected-range summary bar |
| `save-disabled` | `#ECEAE7` | Disabled Save button background |
| `saving` | `#353241` | `Saving…` button bg (= `ink`) |
| `danger-btn` | `#D94848` | Join now / Decline request / live-now toast button |
| `danger-btn-dark` | `#BE2828` | Pressed/hover shade of the above |
| `badge-red` | `#E85F63` | Sidebar red count badge |
| `live-bg` | `#EAFAF0` | Live / starts-soon pill background |
| `live-fg` | `#2E9260` | Live pill text, availability-saved toast bg |
| `toast-ok` | `#1A9E58` | Request-declined toast bg |
| `delta-up` | `#339933` | `+12 from last week` text |
| `warn-bg` | `#FFF4E5` | Amber warning box and `Respond in` pill background (screenshot pill bg could not be sampled cleanly; use this and compare) |
| `warn-text` | `#B06810` | Amber warning text, `Respond in 22h` pill text |
| `hero-bg` | `#18171D` | Dark hero / next-call card (= `ink-strong`) |
| `hero-btn-bg` | `#24232A` | Disabled `Opens at …` button on dark card |
| `hero-chip` | `#414047` | Pill on dark card |
| `hero-sub` | `#C8C7D0` | Hero supporting copy |
| `hero-eyebrow` | `#AAA8B4` | Hero eyebrow |
| `muted-label` | `#8A8A96` | `Copy` link, `Unavailable` label |

Backdrop for dashboard modals: solid `black/40` (no blur) — differs from auth modals.
Dashboard font: **Inter** (assume; compare with screenshots and report if it looks like Geist). Cards: radius ≈ 16px, 1px `card-border`. Buttons keep §3 variants plus `danger` (`danger-btn`) and `outline` (white, 1px `border`).
Toasts: bottom-center for action results (saved/declined/booked), top-right for meeting notifications. Auto-dismiss ≈ 4s (declined toast ≈ 6s for Undo).

## 13. Screenshot index — Dashboard part (`9316cc13-New_folder.zip` + `continuation_part.txt`)
`first_time_intro_page`, `main_landing_page`, `detail_right_side_panel_of_users`, `decline_modal`, `decline_success_msg`, `meeting_notification`, `meeting_started_notification`, `meeting_started_UI_Join_now`, `availability_setting_UI`, `availability_time_dropdown`, `copy_hours_to_others_day`, `copy_hours_matched_with_others_day`, `add_unavialable_days`, `saving_button`, `availability_saved_msg`, `availability_pricing_tabs`, `switch_tab_for_brands_and_fans`, `creator_try_to_move_main_dashboard_without_saving_weekly_hours`, `switching_to_pricing_without_saving_changes`.
(Misspellings `unavialable` and `availability_setting_UI` are real file names.) Known design bugs, fixed in code per §10: missing Availability|Pricing tabs, missing Brands|Fans tab, wrongly anchored time dropdown, clipped barter text, `2 s OPTIONAL` typo, `creator.link/aisha` hard-coded, all-1,000 stats, October dates.
