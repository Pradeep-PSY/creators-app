# Creators.app — Frontend (React + Vite + Tailwind)

A **frontend-only** prototype of Creators.app: sign-up / login, profile setup, website preview, and the creator dashboard (Bookings, Availability, Pricing).
There is **no backend**. Every API call is a mock function in `src/lib/mockApi.js` that reads dummy JSON and `localStorage`.

---

## 1. Quick start

```bash
npm install
npm run dev
```

## 2. Test accounts and dummy values

| What                                   | Value                                                                                                         |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Existing user (seeded, setup complete) | `aanya@example.com` / `Test@1234` (Aanya Kapoor, username `aanya`)                                            |
| New user                               | **Any other valid email** (e.g. `new@example.com`) with any password of 8+ chars incl. letter, number, symbol |
| Mobile OTP                             | any 10-digit number (+91 only), OTP `482916`                                                                  |
| Taken usernames                        | `aanya`, `maya`, `admin`, `creator`, `creators`                                                               |
| Upload failure test                    | upload an image whose file name contains `fail`                                                               |
| Image limits                           | PNG/JPG, max 5 MB                                                                                             |
| Resend timer                           | 30 seconds                                                                                                    |
| Google / Apple buttons                 | no popup; behave like a successful sign-in                                                                    |

Dummy data is stored in `localStorage` (keys start with `creators.`). Use **Reset demo data** in the sidebar user menu to restore the seed.

---

## 3. Flow A — NEW email (first-time creator)

```
Landing  ──(Sign In / Join as a Creator)──►  Auth modal
   │
   ├─ Enter new email ─► Continue ─► "Create a password" ─► Create Account
   │
   ▼
Complete your profile  (photo + first name + last name + username)
   │   Continue: username taken? → error + suggestions
   │             no photo?       → "A profile photo is required"
   ▼
Here's your website  (/website-preview: choose color + font, live preview)
   │
   ├─ Complete Building the Website ─┐
   └─ Skip to Dashboard ─────────────┤
                                     ▼
Bookings — FIRST-TIME INTRO  (/dashboard)
   │   "Set up bookings" / "Set hours & prices"
   ▼
Availability tab  (/dashboard/availability)   ── save hours ──┐
   ▼                                                           │ both saved =
Pricing tab       (/dashboard/pricing)        ── save prices ──┘ setup complete
   ▼
Bookings — MAIN page (empty states; no requests/calls for a new account)
```

- "Let AI take brand calls" on the intro page is **Coming soon** (optional step, not counted).
- On first-time setup the Save buttons are enabled from the start (defaults are pre-filled).
- Next logins of this same user go straight to the **Bookings main page**.

## 4. Flow B — SEEDED account (`aanya@example.com`)

```
Landing ─► Auth modal ─► email ─► Continue ─► "Enter your password" ─► Log In
   │            wrong password → "Incorrect password. Try again or reset it."
   ▼
Bookings — MAIN page  (/dashboard)      ← skips profile and website preview
```

The seeded account has setup complete and full dummy data: fan requests (Priya Sharma, Rohan Mehta, Neha Verma), upcoming calls (Kabir Singh, Ananya Rao, Meera Iyer), brands (Zomato, Lenskart, Nike, Mamaearth), past calls. **All dates are generated relative to "now" in IST**, so the demo never goes stale.

## 5. Other auth flows

| Flow                | Steps                                                                                                                                                                                              |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mobile**          | Email step → "Use Mobile Number" → enter 10 digits → Send Code → OTP screen (6 boxes, `482916`) → Verify → **Profile** step. Wrong code → "That code didn't match. Try again." Resend after 00:30. |
| **Google / Apple**  | Click → treated as success → **Profile** step (per the dummy rule; no popup).                                                                                                                      |
| **Forgot password** | Login screen → "Forgot password?" → "Check your inbox" → "Didn't get it? Resend link" → "Reset your password" → "Send Reset Link" → "Check your inbox" again → "Back to Log In".                   |
| **Validation**      | Invalid email → "Please enter a valid email address." Weak new password → red rule message, button disabled.                                                                                       |
| **Profile photo**   | Pick file → crop modal (zoom slider) → Save Photo. Not PNG/JPG or >5 MB → error. Upload failure → "Upload failed" modal with Try Again / Cancel. After upload the Continue button turns purple.    |

---

## 6. Dashboard features

**Shell:** left sidebar (Home, Bookings, Messages, Analytics, Brands & Work, DM Automation, Scheduling Posts, Wallet & Earnings, Learn & Earn), website card, user card (name, email, avatar from the logged-in user; menu: Log out, Reset demo data). Only **Bookings** is built; other items are "Coming soon" placeholders. Sidebar becomes a drawer on mobile.

**Bookings main page**

- Stats row, **Brands | Fans** tab (Fans default), `Past calls`, header buttons `Manage availability & Pricing` and `Schedule a brand call` (placeholder).
- **Needs your response:** request cards with live `Respond in Nh` countdown (expire after 48h or 2h before the call), **Accept** (toast + added to Upcoming in time order), **Decline** (modal with reason, message, booking link option → success toast with **Undo**), **View details** → right drawer.
- **Upcoming:** sorted by time; finished calls move to Past calls.
- **Right column:** Next-call card, AI agent card, booking-link card (`creator.link/{username}`).

**Live call states (IST)**
| When | What you see |
|---|---|
| More than 10 min before | `Opens at …`, join disabled |
| Within 10 min | `Join call` enabled, green "Starts in N min" |
| Started | red `Live` / `Join now` |
| Not on a Bookings page | top-right notification at 10 min (`STARTS IN 10 MIN`, Remind me in 5 min / Open lobby) and at start (`LIVE NOW`, Dismiss / Join now) |

Join / Open lobby go to a placeholder meeting page.

**Availability tab:** weekly hours per day (add/edit time ranges, 30-min steps, "In use" greying), **Copy hours** to other days (smart defaults, "Same hours" detection), **Unavailable days** (range calendar + warning if booked calls fall inside), **Booking rules**, **Barter collaborations**, timezone `Asia/Kolkata (IST)`, floating booking-page link pill. Save → `Saving…` → green toast `Availability saved`.

**Pricing tab:** Video/Voice × 15/30/60 min price matrix (₹100–₹50,000), minimum budget for brand calls, live "How fans see it" preview. Save works like Availability.

**Unsaved-changes guards:** leaving the page or switching Availability ↔ Pricing with unsaved changes opens a "Save changes…?" modal (Discard / Save / Keep editing).

## 7. Dev tools (development build only)

- **Time-travel panel** (bottom-left): `+5 min`, `+30 min`, `+1 h`, `+1 day`, `Reset` — to test the 10-minute and live states without waiting.
- **Reset demo data** in the sidebar user menu.

## 8. Not built yet (placeholders)

Home, Messages, Analytics, Brands & Work, DM Automation, Scheduling Posts, Wallet & Earnings, Learn & Earn, Past calls page, meeting room/lobby, "Schedule a brand call", AI-agent setup, "Preview booking page".
