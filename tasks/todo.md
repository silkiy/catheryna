# Todo: Catheryna Birthday Website

## Completed Setup + Cleanup
- [x] Confirm source repo cloned into empty `D:\project\ucapan\catheryna`.
- [x] Remove cloned `.git`.
- [x] Remove original `public/img` photo archive.
- [x] Remove original OG/icon image assets.
- [x] Confirm npm install completed.
- [x] Save `docs/spec.md`, `tasks/plan.md`, `tasks/todo.md`.

## Content Data
- [x] Replace `BIRTHDAY_CONFIG` with Catheryna + `targetDate="2026-12-13T00:00:00"` + `displayDate="13 Desember 2026"`; year inferred pending confirmation.
- [x] Replace `EDITORIAL_LETTER` with Catheryna birthday letter; no invented private history.
- [x] Add `FRIEND_MESSAGE` rendered verbatim from user-provided friend message.
- [x] Replace `LOVE_REASONS` with Catheryna-specific but non-fabricated reasons.
- [x] Replace `EDITORIAL_COUPONS` with six generic vouchers for Catheryna.
- [x] Set `EDITORIAL_PHOTOS` to six user-provided `public/img/photo-1.jpeg` … `photo-6.jpeg`; no original template photos; neutral captions.
- [x] Keep `LoveCoupon`, `EditorialPhoto`, `LoveReason` types compatible.
- [x] Replace template README/package/metadata names for Catheryna.

## Component Sweep
- [x] `OpeningPage`: Elegant Floral Invitation; pink roses; `Selamat Ulang Tahun`; `Catheryna Rachma Cloudiya`; `13 Desember 2026`; **Buka Undangan**.
- [x] `BirthdayClosedPage` + `birthday-access.ts`: render `OpeningPage` + `Home` only on hari H; `before` / `after` / `unavailable` / invalid + `checking` locked; local calendar day matching `targetDate`; recheck every second; recheck before music; stop music when not `open`.
- [x] `page.tsx`: `isOpened` gate renders `OpeningPage` first; button starts `Cinderella` + opens home; `EmbossedVouchers` retained.
- [x] `page.tsx`: footer + comments + photo section copy updated.
- [x] `layout.tsx`: Catheryna metadata; remove old URLs/images/date/location/private description.
- [x] `EditorialHero`: recipient Catheryna; dynamic date; no stale hardcoded dates/location; countdown conditional.
- [x] `ArtisanalCandle`: no stale hardcoded date; Catheryna copy.
- [x] `OrigamiStarJar`: updated heading/button + count text; 15 notes.
- [x] `EditorialLetter`: rendered Catheryna letter + signature + friend message.
- [x] `EditorialLookbook`: render six photos; empty state exists when no photos; no runtime errors; `Filter Pills` (`Semua Foto`, `Potret Manis`, `Momen Kita`, `Detail & Cerita`) rendered + `setActiveFilter`.
- [x] `EmbossedVouchers`: six Catheryna vouchers; updated heading; rendered in `page.tsx`; `Special Tokens`, `6 Voucher Hadiah Khusus Buat Catheryna`, `Semua voucher ini berlaku khusus untukmu. Kamu bisa mengklaimnya kapan pun langsung ke WhatsApp.` verified.
- [x] `MinimalistReplyForm`: Catheryna placeholder; stale date removed; WhatsApp still opens.
- [x] `BirthdayConfetti`: checked stale strings.
- [x] `AudioController`: checked stale strings.
- [x] `birthday-sound`: checked stale references; removed `no-explicit-any`.
- [x] `whatsapp.ts`: remove original phone; optional `NEXT_PUBLIC_WA_PHONE_NUMBER`; `BIRTHDAY_CONFIG.partnerWhatsApp`; fallback `https://wa.me/?text=...`.
- [x] `birthday-sound.ts`: `PLAYLIST` replaced with **Cinderella — Mac Miller**; `src="/audio/cinderella.mp3"`; `durationText="05:29"`; user-provided `Mac Miller - Cinderella (Lyrics).mp3` renamed to `public/audio/cinderella.mp3`.
- [x] `globals.css`: `pink-roses #F3D7D9`, `rose-paper #FFF9F6`, `rose-ink #2D2628`, `rose-wine #A45C68`, `rose-line #E9C8CC`, `rose-muted #756A6D`; `.linen-bg` + body + accents; no `pink-roses.svg`.

## Date + Countdown
- [x] `targetDate` set to `2026-12-13T00:00:00`; fallback `Tanggal menyusul` when empty/invalid.
- [x] `displayDate` set to `13 Desember 2026`.
- [x] `editionTag` set to `CATHERYNA • 13 DESEMBER 2026`.
- [x] `targetDate` documented as `YYYY-MM-DDTHH:mm:ss`.
- [x] `displayDate`, `editionTag`, `location`, `recipientName`, `partnerWhatsApp` remain editable.
- [x] Empty/invalid `targetDate` renders `Tanggal menyusul`; no `Invalid Date`, `NaN`, stale countdown.
- [x] Non-empty valid `targetDate` countdown logic preserved.
- [x] No hardcoded `08 September 2026`, `08.09.2026`, `080926`, `2026-09-08`, `08 SEPTEMBER 2026`, or `08 • 09 • 2026`.
- [x] No stale anniversary `anniversaryDate`, `Since 16.01.2026`, `TOGETHER SINCE`, `Hari Jadi Kita`.

## Verification
- [x] `npm run lint` — 0 errors, 7 non-blocking warnings (cloned `.github` + existing image/performance/hook warnings).
- [x] `npx tsc --noEmit`
- [x] `npm run build`
- [x] Source scan for `Sayangku`, `Sayang Kamu Selalu`, `Sayang Kamu`, `Sayang!`, `Sayang,`, old date/location/phone, `ultah-sayang`, original `photo-*`, original metadata URLs in `src`, `public`, `README`, package files.
- [x] Confirm no `public/img` original template photos; six user-provided photos remain.
- [x] Confirm Catheryna appears in hero, letter, vouchers, metadata, reply form, footer.
- [x] Confirm empty photo state renders without runtime errors when `EDITORIAL_PHOTOS=[]`.
- [x] Confirm countdown placeholder renders with `targetDate=""` in generated HTML.
- [x] Confirm setting `targetDate` + `displayDate` makes countdown render; currently rendered in generated HTML for `2026-12-13T00:00:00` / `13 Desember 2026`.
- [x] Confirm six `public/img/photo-1.jpeg` … `photo-6.jpeg` references render.
- [x] Confirm generated HTML contains `13 Desember 2026`, `13 DESEMBER 2026`, `FRIEND_MESSAGE` rendered verbatim, no `NaN`, no `Invalid Date`, no `Tanggal menyusul`.
- [ ] Browser smoke check not run; no Chrome DevTools / Playwright available.

## Pending Confirmation + Optional Input
- [ ] Confirm `targetDate` year. Current `2026-12-13T00:00:00` uses year inferred from current environment; user said only **13 Desember**.
- [ ] Confirm `targetDate` time if not midnight local time. Current value uses `00:00:00`.
- [ ] Confirm `displayDate`, `editionTag`, `location`; `displayDate` currently `13 Desember 2026`, `editionTag` currently `CATHERYNA • 13 DESEMBER 2026`, `location` empty.
- [ ] Optional `partnerWhatsApp` / `NEXT_PUBLIC_WA_PHONE_NUMBER` / `.env.local`; original phone not used.
- [ ] Optional personalization of `EDITORIAL_LETTER`, `LOVE_REASONS`, `EDITORIAL_COUPONS`, sender name, personal memories. `FRIEND_MESSAGE` already contains user-provided message verbatim.
- [ ] Optional better captions/categories for six photos; current captions are neutral because image contents cannot be inspected.
