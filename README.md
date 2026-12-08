# Catheryna Birthday Website

A Next.js birthday page for **Catheryna**, adapted from a reusable birthday-website template. The original template's personal content and photos are removed; this version keeps the layout/design, uses Catheryna-specific content, includes six Catheryna photos, and preserves a friend message verbatim.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
```

## Lint + type check

```bash
npm run lint
npx tsc --noEmit
```

## Opening page

The page starts with `OpeningPage`, an **Elegant Floral Invitation**. It shows pink roses, `Selamat Ulang Tahun`, `Catheryna Rachma Cloudiya`, the birthday date, and a **Buka Undangan** button. Opening the invitation renders `Home` and starts **Cinderella — Mac Miller**.

## Open only on hari H

The app renders `BirthdayClosedPage` unless today's local calendar day matches `BIRTHDAY_CONFIG.targetDate`. `targetDate` must contain a valid `YYYY-MM-DDTHH:mm:ss` value; the whole **local calendar day** of that value is hari H. Before/after, invalid/empty, `checking`, and `unavailable` states render locked. `currentTime` rechecks every second; **Buka Undangan** rechecks hari H before starting music; music stops when not `open`.

Current `targetDate`: `2026-12-13T00:00:00` → **13 Desember 2026**, local timezone. Confirm year/timezone for production. To test another day, temporarily set `targetDate`, or unit-test `getBirthdayAccessState(now, targetDate)`.

This is a **client-side gating** feature, not secure access control. Next.js may ship page JS + public assets, and direct public URLs can remain reachable; use server-side `middleware` / protected routes / protected assets if content must not leak.

## Music

The active `PLAYLIST` track is:

```ts
{
  id: "cinderella-mac-miller",
  title: "Cinderella",
  artist: "Mac Miller",
  src: "/audio/cinderella.mp3",
  durationText: "05:29",
}
```

The user-provided `Cinderella` audio file was renamed to safe `public/audio/cinderella.mp3`. No audio is downloaded. If the file is missing, the page still opens but no song will play. Music starts after the user clicks **Buka Undangan**.

## Background

`.linen-bg` uses the **pink-roses** color `#F3D7D9`. The page/body/scrollbar accents use a restrained pink-rose palette; no SVG/image background is used. `Card` sections remain white/light for readability. Custom Tailwind color tokens: `pink-roses #F3D7D9`, `rose-paper #FFF9F6`, `rose-ink #2D2628`, `rose-wine #A45C68`, `rose-line #E9C8CC`, `rose-muted #756A6D`.

## Configure the birthday date

Edit `src/lib/birthday-data.ts`:

```ts
export const BIRTHDAY_CONFIG = {
  targetDate: "2026-12-13T00:00:00",
  displayDate: "13 Desember 2026",
  recipientName: "Catheryna",
  partnerWhatsApp: "",
  editionTag: "CATHERYNA • 13 DESEMBER 2026",
  location: "",
};
```

Catheryna's birthday day/month was provided as **13 Desember**. The current year `2026` is inferred from the current environment because no year was explicitly provided; confirm if wrong. `targetDate` uses `YYYY-MM-DDTHH:mm:ss`; currently it is set to midnight local time (`00:00:00`). Change it if Catheryna's birthday starts at a different time. `targetDate`, `displayDate`, `editionTag`, `location`, `recipientName`, and `partnerWhatsApp` can all be edited.

When `targetDate` is empty or invalid, the page shows `Tanggal menyusul`.

`targetDate` must be a valid JavaScript date string. Use `YYYY-MM-DDTHH:mm:ss`. `displayDate` is only the human-readable label shown in the page. No birthday date has been invented in this project.

Also update `EDITORIAL_LETTER`, `FRIEND_MESSAGE`, `LOVE_REASONS`, and `EDITORIAL_COUPONS` in `src/lib/birthday-data.ts` when more personal details are available. `FRIEND_MESSAGE` currently preserves the user-provided friend message verbatim.

## Photos

Six user-provided photos are included:

- `public/img/photo-1.jpeg`
- `public/img/photo-2.jpeg`
- `public/img/photo-3.jpeg`
- `public/img/photo-4.jpeg`
- `public/img/photo-5.jpeg`
- `public/img/photo-6.jpeg`

`EDITORIAL_PHOTOS` points to those files. Captions are intentionally neutral (`Foto Catheryna 1` … `Foto Catheryna 6`) because image contents cannot be inspected; edit `title`, `annotation`, `category`, `date`, or `src` in `src/lib/birthday-data.ts` as desired. `category` can be `"moments"`, `"portraits"`, or `"details"`.

When no photos are available, `EDITORIAL_PHOTOS` can be set to `[]`; the section renders an empty state. The original template's personal photos are not shipped.

## WhatsApp

The reply form and vouchers open WhatsApp. If you want messages addressed to a specific number, set:

```bash
NEXT_PUBLIC_WA_PHONE_NUMBER=6281234567890
```

in `.env.local`, or set `partnerWhatsApp` in `BIRTHDAY_CONFIG`. With no number configured, WhatsApp opens a new chat with prefilled text; no original phone number is included.

Do not commit real personal photos, phone numbers, or private contact details unless intended for this public birthday page.
