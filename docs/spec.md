# Spec: Catheryna Birthday Website

## Objective

Create a new birthday website named **Catheryna** from the `ultah-sayang` Next.js template.

- **User:** A friend making a birthday page for Catheryna; Catheryna is the recipient.
- **Outcome:** A new site in `D:\project\ucapan\catheryna` that preserves the original visual layout/design but replaces recipient-specific content.
- **Success:** Catheryna-specific copy, six user-provided Catheryna photos, no original template personal content, configurable countdown/date fields, countdown for Catheryna's birthday, lint + build pass.
- **Date:** User said Catheryna's birthday is **13 Desember**. `targetDate` is currently `2026-12-13T00:00:00`, `displayDate` is `13 Desember 2026`, `editionTag` is `CATHERYNA • 13 DESEMBER 2026`. The year is inferred from current environment date **2026-12-09** because the user did not explicitly provide it; confirm if wrong. `targetDate` uses `YYYY-MM-DDTHH:mm:ss`; `displayDate` is human-readable.
- **Friend message:** User-provided message rendered verbatim in `FRIEND_MESSAGE`, including `Catheryna Rachma Cloudiya`.
- **Hari H access gate:** `BirthdayClosedPage` renders until `getBirthdayAccessState(currentTime, BIRTHDAY_CONFIG.targetDate) === "open"`. Only then `OpeningPage` + `Home` render. `targetDate`'s local calendar day is **hari H**; `before`, `after`, `unavailable`, invalid/empty date show locked; `checking` shows pending. `currentTime` rechecks every second. `handleOpenInvitation` rechecks hari H before `soundEngine.playTrack`; `soundEngine.stop()` runs when not `open`. This is a **client-side UX gate**, not server-side access control; public assets/JS content still need server protection if strict privacy is required.
- **Opening page:** User selected **Elegant Floral Invitation**. `OpeningPage` renders before `Home`; full-screen pink roses; `Selamat Ulang Tahun`; `Catheryna Rachma Cloudiya`; `13 Desember 2026`; **Buka Undangan** button. Button sets `isOpened`, scrolls to top, starts `Cinderella`; home renders afterward.
- **Music:** `PLAYLIST` uses one track: **Cinderella — Mac Miller**, `src="/audio/cinderella.mp3"`, `durationText="05:29"`. User-provided `Mac Miller - Cinderella (Lyrics).mp3` renamed to safe `public/audio/cinderella.mp3`; source audio has **no embedded art/title/artist/lyrics**; actual listening not performed. No audio is downloaded or generated.
- **Background:** `.linen-bg` uses **pink-roses** color `#F3D7D9`; no SVG/image asset. `body` + scrollbar accents use pink-rose palette. Tailwind color token `pink-roses` maps to `#F3D7D9`; supporting tokens `rose-paper #FFF9F6`, `rose-ink #2D2628`, `rose-wine #A45C68`, `rose-line #E9C8CC`, `rose-muted #756A6D`.

## Confirmed Constraints

- Keep **design/layout only**; replace old content.
- A **specific date + countdown** is required. User provided **13 Desember**; current `targetDate` uses `2026-12-13T00:00:00` with **year inferred as 2026**. Confirm exact year/time if needed. `Tanggal menyusul` remains the fallback when `targetDate` is empty/invalid; no arbitrary date should be invented.
- Catheryna-specific content should be warm, respectful, romantic-but-not-overclaiming. Do not invent private details about Catheryna or the sender.
- User provided six photos in `public/img`. No original template photos. Captions remain neutral (`Foto Catheryna N`) because image contents cannot be inspected; empty state remains in code for when `EDITORIAL_PHOTOS` is empty.
- No production deploy.

## Tech Stack

- Next.js 16.3.1 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Existing project dependencies only; no new dependencies

## Commands

```bash
# Development
npm run dev

# Build
npm run build

# Lint
npm run lint

# Type check (also runs as part of build, can run separately)
npx tsc --noEmit
```

No test runner is configured in the source template. Verification for this change is lint + type check + production build + source scan for stale template content.

## Project Structure

```text
src/app/          → Next.js App Router layout/page/metadata
src/components/   → Existing birthday sections/components
src/lib/          → Birthday data, sound, WhatsApp helpers
public/           → Static assets; original personal photos removed
docs/spec.md      → This specification
tasks/plan.md     → Implementation plan
tasks/todo.md     → Verifiable task list
```

## Code Style

Follow existing component style:

```tsx
export function EditorialHero() {
  return <header className="...">Catheryna</header>;
}
```

- Keep components focused and preserve existing Tailwind class patterns.
- Keep birthday content centralized in `src/lib/birthday-data.ts`.
- Keep hardcoded template text in components aligned with Catheryna; move reusable copy to `BIRTHDAY_CONFIG` only when already configurable.
- Use `"use client"` only for existing interactive components.

## Testing Strategy

No test framework in source template. Add no dependencies. Verify:

1. `npm run lint`
2. `npx tsc --noEmit`
3. `npm run build`
4. Source scan for stale names/dates/phone/photo references: `Sayangku`, `Sayang Kamu Selalu`, `Sayang Kamu`, `08.09.2026`, `08 September 2026`, `080926`, `GRESIK`, `6281232522276`, `photo-01`, `ultah-sayang`, etc.
5. Browser smoke check if local server + browser tooling are available; otherwise report not run.

## Boundaries

**Always:**
- Preserve existing layout/components unless content must change.
- Keep `targetDate`, `displayDate`, `editionTag`, `location`, `recipientName`, `partnerWhatsApp` style configuration available for later editing.
- Render a clear empty state when `targetDate` is empty; never call `new Date("")`.
- Remove/replace original personal photos and old recipient/private data.
- Run verification after changes.

**Ask first:**
- Adding dependencies.
- Changing APIs or app structure beyond required content replacement.
- Deploying.
- Inventing personal details or a birthday date.

**Never:**
- Commit secrets.
- Keep original personal photos from template.
- Fabricate Catheryna's date, age, photos, sender name, location, contact number, or private history.
- Ship known failing checks silently.

## Success Criteria

- [x] Recipient name is **Catheryna**.
- [x] Original template personal content (Sayangku, original date, original photos, original phone, original location, original story details) is removed or replaced.
- [x] `targetDate` + `displayDate` set for **13 Desember 2026**; year inferred as 2026 pending confirmation; fallback `Tanggal menyusul` remains when `targetDate` is empty/invalid.
- [x] Countdown renders when `targetDate` is set and renders `Tanggal menyusul` when empty/invalid.
- [x] `displayDate`, `editionTag`, `location`, `recipientName`, `partnerWhatsApp`, `targetDate` can be edited; no hardcoded stale template date remains in visible sections.
- [x] Six user-provided photos render from `public/img/photo-1.jpeg` … `public/img/photo-6.jpeg`; empty state exists when `EDITORIAL_PHOTOS` is empty; no original template photos.
- [x] Friend message rendered verbatim.
- [x] Elegant Floral Invitation `OpeningPage` renders before home; **Buka Undangan** opens home + starts music.
- [x] Hari H gate: website renders `OpeningPage` + `Home` only on local calendar day matching `BIRTHDAY_CONFIG.targetDate`; locked `BirthdayClosedPage` before/after; rechecks every second + before music.
- [x] Music `Cinderella` — `Mac Miller`; source `/audio/cinderella.mp3`; user-provided `Mac Miller - Cinderella (Lyrics).mp3` renamed to `public/audio/cinderella.mp3`; measured duration **05:29**; no embedded art/title/artist/lyrics; actual listening not performed.
- [x] Background `.linen-bg` uses `pink-roses` color `#F3D7D9`; no `pink-roses.svg`.
- [x] WhatsApp helper does not contain original phone; it uses `NEXT_PUBLIC_WA_PHONE_NUMBER`, `BIRTHDAY_CONFIG.partnerWhatsApp`, or `https://wa.me/?text=...` fallback.
- [x] Package/metadata name references Catheryna, not original template / Sayangku.
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` pass (lint has 7 non-blocking warnings).
- [x] Spec + plan + todo are saved.

## Out of Scope

- No unprovided personal details; only inference is `targetDate` year **2026** from current environment because user gave day/month only. Confirm exact year/time if needed.
- No invented photos; six photos are user-provided in `public/img`, with neutral captions because image contents cannot be inspected.
- No invented vouchers from the old private template; replacement vouchers are generic invitations, not claims about Catheryna.
- No invented sender name, location, contact number, age, or private memories. `FRIEND_MESSAGE` preserves the user-provided message verbatim, including `Catheryna Rachma Cloudiya`.
- No deploy, git remote, or push to the original repo.
