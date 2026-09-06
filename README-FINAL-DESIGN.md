# Ganpati Invitation — Redesign 2026

A complete redesign of the live invitation (the version served by `server.js`).

## Where the site lives
- `public/index.html` — page structure
- `public/css/styles.css` — full design system
- `public/js/app.js` — all interactions
- `public/js/config.js` — **edit invitation details here** (family name, dates, venue, maps, WhatsApp, schedule)
- `public/assets/` — Ganesha line art, gallery artwork, favicon, music

## Edit the invitation
Open `public/js/config.js` and edit either the `home` or `mandal` block:
- `familyName` / `familyNameMarathi`
- `title` / `titleMarathi` / `tagline`
- `displayDate` / `displayTime`
- `venueName` / `venueAddress` / `mapUrl`
- `whatsappNumber`
- invitation messages (English + Marathi)

## Design
- Tap-to-open gilded welcome card with toran (single default invitation — no Home/Mandal chooser)
- Hero with glowing Ganesha mandala, rotating rings, swaying toran and flickering diyas
- "गणपती बाप्पा मोरया" marquee ribbon
- Editorial numbered sections (Invitation → Countdown → Details → Schedule → Gallery → Maps → Closing)
- Old-gold serif typography (Cormorant Garamond) + DM Sans + Noto Sans Devanagari
- Floating petals, background music control, scroll-reveal animations
- **Embedded Google Maps preview** with Open Maps / Share Location buttons
- Countdown, WhatsApp RSVP, native sharing, Google Maps + location share, downloadable calendar event
- Mobile-first responsive, `prefers-reduced-motion` support

## Music
Kept at `public/assets/ganpati-song.mp3` (also mirrored at `public/ganpati-song.mp3`).

> Note: the old experimental React version under `src/` is **not** used by the server and can be removed.
