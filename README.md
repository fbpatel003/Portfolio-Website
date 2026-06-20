# Fenil Babariya — Resume Site

A single-page, dark-mode resume site. Plain HTML/CSS/JS, no build step, no
framework — ready to deploy straight to GitHub Pages.

## File structure

```
index.html              ← page skeleton (don't usually need to touch this)
css/style.css            ← all styling
js/data.js                ← ALL your content lives here — edit this file only
js/main.js                ← renders the page from data.js (no need to touch)
assets/images/profile.jpg              ← your photo (add it yourself)
assets/images/projects/<project-id>.jpg ← project screenshots (optional)
```

## Updating your content

Open `js/data.js`. Everything on the page — experience, projects, skills,
education, certifications, languages — is a plain array or object in that
one file. Add a new job by copying an existing entry in the `experience`
array and editing it; same for `projects`, `skills`, `education`, etc.
Save the file and refresh the page — nothing else needs to change.

## Adding photos

Photos are **lazy-loaded**: the page's text, layout and styling all load
first, and each photo is only fetched once it scrolls near the viewport.
If a photo file isn't there yet, a clean fallback (your initials, or a
"Confidential" / project-id tag for projects) is shown instead — so it's
safe to add image paths in `data.js` before the files exist.

- **Profile photo** — save a square-ish photo as:
  `assets/images/profile.jpg`
- **Project photo** — save a screenshot as:
  `assets/images/projects/<id>.jpg`
  where `<id>` matches the project's `id` field in `data.js`
  (e.g. `assets/images/projects/dynamic-transactions.jpg`).
  Confidential projects are marked as such automatically and skip this —
  only add real screenshots for projects you're allowed to show.

## Running it locally

No build tools needed. Either:
- Open `index.html` directly in a browser, or
- Run a tiny local server (recommended, avoids browser file:// quirks):
  ```
  python3 -m http.server 8000
  ```
  then visit `http://localhost:8000`.

## Deploying to GitHub Pages (free)

1. Create a new GitHub repository (e.g. `resume` or `<your-username>.github.io`
   if you want it at the root of your GitHub Pages domain).
2. Push these files to the repo's `main` branch:
   ```
   git init
   git add .
   git commit -m "Resume site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
6. After a minute, your site will be live at:
   - `https://<your-username>.github.io/<repo-name>/` (normal repo), or
   - `https://<your-username>.github.io/` (if the repo is named
     `<your-username>.github.io`)

Any time you push a change to `main`, GitHub Pages redeploys automatically.

## Notes

- Fonts (Space Grotesk / Inter / JetBrains Mono) load from Google Fonts via
  a CDN link in `index.html` — no install needed, works automatically once
  the site is live.
- The whole layout is responsive: a sticky sidebar on desktop, which
  collapses into a stacked header on tablet/mobile.
- A print stylesheet is included — the "Save / print resume" button in the
  sidebar produces a clean, light-background PDF via the browser's print
  dialog.
