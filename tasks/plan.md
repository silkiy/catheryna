# Plan: Catheryna Birthday Website

## Dependency Order

1. **Project setup + asset cleanup**
   - Copy original template into `D:\project\ucapan\catheryna`.
   - Remove `.git`, original personal `public/img`, old OG/icon images if present.
   - Remove stale template metadata references.
   - Verify package install completed.

2. **Content model replacement**
   - Rewrite `src/lib/birthday-data.ts` for Catheryna.
   - Replace `BIRTHDAY_CONFIG`, `EDITORIAL_LETTER`, `LOVE_REASONS`, `EDITORIAL_COUPONS`, `EDITORIAL_PHOTOS`.
   - Keep `targetDate`, `displayDate`, `editionTag`, `location`, `recipientName`, `partnerWhatsApp`.
   - `targetDate` + `displayDate` currently set to `2026-12-13T00:00:00` + `13 Desember 2026`. User provided day/month **13 Desember**; year `2026` inferred from current environment. Confirm exact year/time; never invent details.
   - Replace old private/romantic-claim content with generic Catheryna birthday copy.

3. **Component content sweep**
   - `page.tsx`: update footer/comments/stale date; ensure empty photo section doesn't claim old photos.
   - `layout.tsx`: Catheryna metadata; remove old URLs/images/private details; package/site naming.
   - `EditorialHero`: Catheryna name; configurable date line; hardcoded `08 SEPTEMBER 2026`, `TOGETHER SINCE`, old quote; countdown conditional.
   - `ArtisanalCandle`: hardcoded date + Sayang; Catheryna-specific wish.
   - `OrigamiStarJar`: 15 reasons copy + button text; Catheryna.
   - `EditorialLetter`: generated Catheryna letter uses updated data; no hardcoded stale content.
   - `EditorialLookbook`: render six user-provided `public/img/photo-1.jpeg` … `photo-6.jpeg`; keep empty state safe when `EDITORIAL_PHOTOS=[]`.
   - `EmbossedVouchers`: six generic vouchers; Catheryna wording.
   - `MinimalistReplyForm`: Catheryna placeholder; stale date removed.
   - `AudioController`: no stale content.
   - `BirthdayConfetti`: check stale strings.
   - `birthday-sound`: check stale references; keep existing audio mechanics unless stale private references found.
   - `whatsapp.ts`: remove original number; optional `NEXT_PUBLIC_WA_PHONE_NUMBER`; `https://wa.me/?text=...` fallback.
   - `package.json`: rename package to `catheryna-birthday`; check scripts unchanged.
   - `README.md`: replace stale template readme with Catheryna instructions + date placeholders.
   - `CLAUDE.md` / `AGENTS.md`: leave injected Next.js instructions intact; do not remove without approval.

## Countdown Requirements

`BIRTHDAY_CONFIG.targetDate` type remains string. Empty string means unknown; currently `targetDate="2026-12-13T00:00:00"`.

```ts
const hasTargetDate = BIRTHDAY_CONFIG.targetDate.trim().length > 0;
```

When `hasTargetDate` is false:
- Show `Tanggal menyusul` in hero date line.
- Show `Tanggal menyusul` in countdown area.
- Do not schedule `NaN`, zero countdown, or past-event output.
- Keep interval only when `hasTargetDate` is true, or clear it safely.

When `hasTargetDate` is true:
- `targetDate` should be `YYYY-MM-DDTHH:mm:ss`.
- `displayDate` should be filled with human-readable date.
- Countdown calculates days/hours/minutes/seconds until target.
- Past target shows zeros or `Hari ini`, but never `NaN`. Keep existing zeros unless copy requires `Hari ini`.
- `editionTag`, `displayDate`, `location` are editable.

## Content Replacement

Recipient: **Catheryna**.  
Sender: intentionally unnamed; `FRIEND_MESSAGE` preserves user-provided friend message verbatim, including `Catheryna Rachma Cloudiya`.  
Tone: warm, respectful, romantic-but-generic.  
Date: **13 Desember 2026** currently; user provided day/month only; year inferred as 2026 pending confirmation.  
Location: intentionally empty unless provided; no invented location.  
Photos: six user-provided photos `public/img/photo-1.jpeg` … `photo-6.jpeg`; neutral captions; empty array + empty state still safe.  
Vouchers: six new vouchers inviting Catheryna to simple experiences; no claims that vouchers already exist or specific personal preferences.  
WhatsApp: contact number from `NEXT_PUBLIC_WA_PHONE_NUMBER` or `BIRTHDAY_CONFIG.partnerWhatsApp`; if unset, open `https://wa.me/?text=...`; no old number.

## Verification Checkpoints

After content data replacement:
- `npx tsc --noEmit`
- `npm run lint`

After component sweep:
- `npx tsc --noEmit`
- `npm run lint`

Final:
- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`
- Source scan for stale strings:
  `Sayangku`, `Sayang Kamu Selalu`, `Sayang Kamu`, `Sayang!`, `Sayang,`, `sayang`, `Sayang`, `08.09.2026`, `08 • 09 • 2026`, `08 September 2026`, `08 SEPTEMBER 2026`, `080926`, `2026-09-08`, `GRESIK`, `6281232522276`, `6281232522276`, `ultah-sayang`, `photo-`, `Hari Jadi Kita`, `Since 16.01.2026`, `TOGETHER SINCE`, `anniversaryDate`.
- Confirm no `public/img/photo-*` references.
- Confirm `public/img` old photos removed.
- Confirm no original OG image references.

## Notes

- No test framework; no dependencies added.
- No commits because this directory is not a git repo after removing cloned `.git`; user did not ask for commits.
- No production deploy.
- Date remains a single edit point in `src/lib/birthday-data.ts`; components should read from `BIRTHDAY_CONFIG`, not duplicate dates.
