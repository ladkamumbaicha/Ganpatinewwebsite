# Ganpati Invitation — Final Redesign
A single universal invitation design for both home Ganpati and mandal celebrations.

## Edit invitation details
Open `public/js/config.js`:
- `invitationType`: `"home"` or `"mandal"` — picks which invitation shows
- Inside `home:` / `mandal:` edit names, dates (`eventStart`, `eventEnd`),
  venue, `mapUrl` / `mapEmbedUrl`, and `whatsappNumber`

## 📷 Add your own photos (JPG)
1. Copy your photos into the folder:  `public/assets/photos/`
2. Name them `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` … — the number sets the order
3. Refresh the site — they replace the placeholder artwork automatically
   (works with `.jpg .jpeg .png .webp .gif`; file names become captions,
   e.g. `aarti.jpg` → caption "Aarti"; plain numbers → "Darshan 1, 2 …")

No code changes needed. Tip: keep each photo under ~1 MB so the page
loads fast on mobile data (resize with any photo app if needed).

## Music
The Ganpati song lives at:  `public/ganpati-song.mp3`

## Features
- No Home/Mandal selection screen (switch via `invitationType` in config)
- New editorial premium design
- Animated entry transition
- Auto-loading photo gallery from `public/assets/photos/`
- Google Maps embed + location sharing
- WhatsApp RSVP
- Web Share
- Countdown
- Responsive mobile design (phones, small phones, landscape, notches)
- Text selection disabled

## Run locally
```
npm start          (or: node server.js)  →  http://localhost:3000
```

## Deploy (Render)
Commit the repo **including the photos folder** and push — `render.yaml`
already starts `node server.js`.
