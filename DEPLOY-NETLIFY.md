# Deploy via Netlify Drop (no public code repository, free)

This is the alternative to GitHub Pages for hosting the installable wrapper
in this folder. Use this if you'd rather not have the source files sitting
in a searchable public GitHub repository. The resulting page is still a
public URL (anyone with the link can open it, same as GitHub Pages) — the
difference is there's no separate public code repo for GitHub's search, or
anyone else's code-scanning tools, to index.

It takes about 5 minutes and needs no command line, no Git, and no GitHub
account at all.

## One-time setup

1. Go to **https://app.netlify.com/drop** in your browser.
2. Open this `webapp` folder in File Explorer, select everything inside it
   (`index.html`, `manifest.json`, `service-worker.js`, the `icons` folder —
   not the `README.md`/this file, those are just for you) and **drag the
   whole selection onto the drop zone** on that page.
3. Netlify deploys it immediately and gives you a live URL right away, like:
   `https://random-words-123abc.netlify.app`
4. **Claim the site now** — Netlify will prompt you to sign up (free account,
   email + password or sign in with Google) right after the drop. Do this
   promptly: an unclaimed drop is temporary and can expire. Signing up turns
   it into a permanent site under your account.
5. Once claimed, go to **Site configuration → Change site name** and pick
   something cleaner than the random name, e.g. `printery-job-tracker` —
   your URL becomes `https://printery-job-tracker.netlify.app`. This is the
   link you'll actually hand out to your team.

## Test and install it

Open your chosen URL on an iPhone and an Android phone to confirm the splash
screen appears and redirects correctly into the Apps Script app, then:

- **iPhone (Safari):** tap the Share icon → **Add to Home Screen** → confirm
  the name → **Add**.
- **Android (Chrome):** tap the **⋮** menu → **Install app** (or **Add to
  Home screen**) → **Install**.

Open the new home-screen icon — you should see the splash for under a
second, then land straight in Job Tracker, full-screen.

## Updating it later

If you ever change anything in this `webapp` folder (new icon, renamed app,
a new Apps Script `/exec` URL after recreating a deployment):

1. Go to your site's dashboard on **app.netlify.com**.
2. Open the **Deploys** tab — it has the same drag-and-drop zone.
3. Drag in the updated files again. Netlify republishes instantly; the URL
   your team already installed stays exactly the same.

## Notes / limitations

- Same as the GitHub Pages route: this does **not** make the underlying app
  work offline — every screen still needs a live connection to your Google
  Sheet. The wrapper only changes how the app *launches*.
- The page's rendered HTML (including the embedded Apps Script URL) is still
  visible to anyone who directly opens the link and views page source — that
  part is unavoidable regardless of hosting choice, since the redirect has to
  live somewhere. What this approach removes is the *separate, searchable
  source-code repository* that GitHub Pages requires.
- Real access control is still entirely in your Apps Script deployment's
  "Who has access" setting and your app's own `Users` sheet login — this
  wrapper doesn't change either of those.
