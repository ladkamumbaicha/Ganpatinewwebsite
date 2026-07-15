# Ganpati Invitation Website — Render Ready

A responsive, original Ganpati invitation website with:

- Tap-to-open invitation screen
- Mobile-first premium festive design
- Generated ambient chime (no copyrighted audio file)
- Live countdown
- Daily schedule
- Local gallery artwork
- Directions, WhatsApp RSVP, native sharing
- Downloadable calendar event
- Express server and `render.yaml`

## Personalize

Open:

`public/js/config.js`

Edit the family name, dates, venue, map link, WhatsApp number, schedule and gallery captions. No other file needs to be changed for normal customization.

## Deploy to Render from ZIP/GitHub

1. Extract the ZIP and upload all files to a new GitHub repository.
2. In Render, choose **New → Web Service**.
3. Connect the repository.
4. Use:
   - Runtime: `Node`
   - Build command: `npm install` (there are no external packages)
   - Start command: `npm start`
5. Deploy.

Render also detects the included `render.yaml` when using Blueprint deployment.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Replace gallery artwork

Replace the four files in `public/assets/`:

- `gallery-1.svg`
- `gallery-2.svg`
- `gallery-3.svg`
- `gallery-4.svg`

You may use JPG, PNG or WebP instead; then update their paths in `public/index.html`.
