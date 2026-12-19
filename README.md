# Job Tracker — installable app shell

> **Two deployment guides are available:** this file covers **GitHub
> Pages**. If you'd rather not have the source files sitting in a public,
> searchable GitHub repository, see **[DEPLOY-NETLIFY.md](DEPLOY-NETLIFY.md)**
> instead — same result, no public code repo involved.

This folder is a tiny, self-contained "wrapper" app. It has **no business
logic and no data** — it just shows a branded splash screen for a moment,
then redirects to your real Apps Script app:

```
https://script.google.com/a/macros/printerydubai.com/s/AKfycbws4b-pUksbXT3cmRdLtiP45pvUesJtN5PPMqoaVXQi1-8hjN5rDznn8EWV-CbRueZIFw/exec
```

Your actual `Code.gs` / `index.html` app is untouched. This wrapper exists
only so that iPhones and Android phones can install a real home-screen icon
that opens full-screen (no browser address bar), which a plain Apps Script
URL can't reliably do on its own.

Because it contains no sensitive data, it's safe to host it on a free public
host even though the real app is for internal/closed use — the actual access
control still lives entirely in your Apps Script deployment's "who has
access" setting. Double-check that setting is restricted the way you want
(e.g. "Anyone within [your org]" rather than "Anyone") since this wrapper
doesn't change it either way.

## Files
- `index.html` — splash screen + redirect. The Apps Script URL is set in one
  line near the bottom (`APP_URL`). Change it here if you ever create a
  brand-new deployment with a different `/exec` URL.
- `manifest.json` — app name, icons, colors, "standalone" display mode.
- `service-worker.js` — minimal service worker, required for Android's
  install prompt. It only caches this wrapper's own files; it never touches
  or caches anything from the real app.
- `icons/` — placeholder "JT" icons (192px, 512px, Apple touch icon,
  favicon). Swap these PNGs for your real logo any time — just keep the same
  filenames and sizes, or update the paths in `manifest.json`/`index.html`.

## Deploy it (GitHub Pages, free, ~10 minutes, no command line needed)

1. Go to https://github.com and sign in (create a free account if needed).
2. Click **New repository**. Name it e.g. `job-tracker-app`. Keep it
   **Public** (required for free GitHub Pages) — remember, this repo only
   ever holds the harmless wrapper files above, never your real data.
3. On the new repo's page, click **Add file → Upload files**, then drag in
   everything from this `webapp` folder (`index.html`, `manifest.json`,
   `service-worker.js`, and the whole `icons` folder with its 4 PNGs).
   Commit the upload.
4. Go to **Settings → Pages**. Under **Build and deployment → Source**,
   choose **Deploy from a branch**. Under **Branch**, choose `main` and
   folder `/ (root)`, then **Save**.
5. Wait about a minute, then refresh that Settings → Pages screen — it will
   show your live URL, something like:
   `https://<your-username>.github.io/job-tracker-app/`
6. Open that URL on an iPhone and an Android phone to test the redirect
   works, then install it:
   - **iPhone (Safari):** tap the Share icon → **Add to Home Screen** →
     confirm the name → **Add**.
   - **Android (Chrome):** tap the **⋮** menu → **Install app** (or
     **Add to Home screen**) → **Install**.
7. Open the new home-screen icon. You should see the splash for under a
   second, then land straight in Job Tracker, full-screen.

## Notes / limitations
- This does **not** make the underlying app work offline — every screen in
  Job Tracker still needs a live connection to read/write your Google Sheet,
  same as before. The wrapper only changes how the app *launches*.
- If you ever delete and recreate the Apps Script deployment (rather than
  editing the existing one), you'll get a new `/exec` URL — update `APP_URL`
  in `index.html` and re-upload that one file to GitHub.
