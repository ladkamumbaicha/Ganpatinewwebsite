# Ganpati Invitation

This is a static HTML website. It does not need a Node server or framework.

## Deploy on Vercel

The repository root should contain `index.html`, `package.json`, and `vercel.json`. Import the repository into Vercel and leave the Root Directory at the folder that contains those files. The included Vercel config runs `npm run build` and serves the generated `dist/` folder.

If Vercel has saved a different Framework Preset or Build Command in Project Settings, set Framework Preset to **Other**, clear any custom server entrypoint, and redeploy. The repository config should then build the static site without looking for `app.js` or another Node server file.

## Edit the invitation

Change copy, schedule, date, RSVP, portfolio, venue, and Google Maps fields in `details/site-details.js`. See `details/README.md` and `details/map-location.txt` for the map fields. The build copies the editable details and gallery images into `dist/`.
