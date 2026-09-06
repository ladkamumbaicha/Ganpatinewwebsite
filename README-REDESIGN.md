# Ganpati Invitation — Redesigned

The fully redesigned site lives under `public/` and is served by `server.js`.

## Edit the invitation
Open `public/js/config.js` and edit the `home` / `mandal` blocks:
- `familyName`, `familyNameMarathi`, `title`, `titleMarathi`, `tagline`
- `displayDate`, `displayTime`
- `venueName`, `venueAddress`, `mapUrl`
- `whatsappNumber`
- invitation messages (English + Marathi)

## Music
Kept at `public/assets/ganpati-song.mp3` (also `public/ganpati-song.mp3`).

## Design
- Gilded welcome card with toran — opens the single default invitation from `config.js` (no Home/Mandal chooser)
- Hero Ganesha mandala with rotating rings, toran leaves and flickering diyas
- "गणपती बाप्पा मोरया" marquee ribbon
- Editorial numbered sections — Invitation, Countdown, Details, Schedule, Gallery, Maps, Closing
- Countdown, WhatsApp RSVP, native sharing, Google Maps location share, calendar download
- Background music with control, floating petals, scroll reveal animations
- Mobile-first responsive with reduced-motion support
