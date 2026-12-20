# Sachini Kapurubandara — UI/UX Portfolio

A hand-drawn, notebook-style portfolio with live, interactive prototypes of six projects:
Coffee in Cafe, PetCare, Trailmark, OneWork, RAC-MAC Information System (RMIS) and SkillBridge.

The whole site is a single self-contained `index.html` (no build step).

**Live site:** https://<your-project>.vercel.app

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## CI/CD

| Stage | Tool | When |
|---|---|---|
| **CI** | GitHub Actions (`.github/workflows/ci.yml`) | Every push to `main` and every pull request |
| **Preview deploy** | Vercel | Every pull request gets its own preview URL |
| **Production deploy** | Vercel | Every push to `main` |

The CI job opens the page in headless Chromium at phone, tablet and desktop sizes and checks that:

- every section and project is present
- nothing scrolls sideways
- every case study opens
- the contact details are real (no placeholders)
- there are no JavaScript errors

Run the same check locally:

```bash
npm install --no-save playwright@1
npx playwright install chromium
node scripts/smoke-test.mjs
```

## Project structure

```
index.html                  the whole site
vercel.json                 Vercel settings (clean URLs, security headers, no stale cache)
scripts/smoke-test.mjs      browser smoke test used by CI
.github/workflows/ci.yml    GitHub Actions workflow
```

## Making changes

1. Edit `index.html`.
2. Commit and push to `main`:
   ```bash
   git add index.html
   git commit -m "Describe your change"
   git push
   ```
3. CI runs on GitHub (see the **Actions** tab) and Vercel deploys the new version automatically.

For bigger changes, work on a branch and open a pull request instead: CI runs on it and Vercel posts a preview link before anything goes live.
