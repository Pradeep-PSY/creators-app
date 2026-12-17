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
- Routing: use `react-router-dom` **only if already installed**; otherwise ask. Routes: `/` (landing, auth modals open over it), `/website-preview`, `/dashboard` (empty placeholder only).
- Suggested structure (keep it, do not reorganise):

```
src/
  components/
    ui/            Button, TextInput, PasswordInput, InlineError, Modal, BackButton, EmailChip, OtpInput, Avatar
    auth/          AuthModal, EmailStep, MobileStep, LoginStep, CreateAccountStep, ForgotPasswordStep, ForgotSentStep, OtpStep
    profile/       ProfileModal, PhotoCropModal, UploadFailedModal
    website/       WebsitePreviewPage, SitePreview, ThemePanel
  pages/           LandingPage
  context/         AuthFlowContext
  data/            users.json, constants.js
  lib/             validators.js, mockApi.js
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
website-preview ── Complete Building the Website / Skip to Dashboard ──► /dashboard (empty placeholder)
```

Back arrow = previous step (email chip `Edit` = back to `email` with value kept). "Use Email" on the mobile step returns to `email`.
Every successful sign-in method (email login, create account, OTP, Google, Apple) ends at the **profile** step.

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
- Buttons: `Complete Building the Website` (accent) and `Skip to Dashboard` (soft). Both go to `/dashboard` (empty placeholder).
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
- Do not store real passwords anywhere except the dummy JSON. Do not persist to localStorage unless a phase says so.

---

## 8. Screenshot index (file → what it is)

Auth part 1 (`resources/`): `Landing_page`, `Signup_modal`, `singup_modal_with_email`, `signup_modal_with_incorrect_email`, `enter_password_for_already_exist_account`, `enter_password_to_enable_Login_button`, `enter_password_is_incorrect_at_login_button`, `enter_password_for_new_account`, `entered_password_for_new_account_enable_create_account_button`, `entered_password_for_create_account_is_weak_password`, `use_mobile_number_modal`, `mobile_number_added_to_enable_send_code_button`, `enter_verification_code`, `code_entered_enable_verify_button`, `incorrect_verification_code`, `forgot_password_clicked_send_the_reset_password_link`, `didn't_get_link_clicked_to_send_the_link`.

Profile part 2 (`New folder/`): `profile_completion_modal`, `entered_detail_enable_the_continue_button`, `username_is_taken_error`, `upload_profile_picture_warnig`, `profile_image_is_to_large_error`, `uploaded_image_modal`, `upload_failed_image_error`, `after_uploaded_image_profile_modal`, `after_clicking_continue_from_profile_section`.

(Note: some file names are misspelled — `singup`, `warnig`. Use them as they are.)
