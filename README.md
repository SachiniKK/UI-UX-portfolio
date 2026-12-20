# Sachini Kapurubandara — UI/UX Portfolio

A hand-drawn, notebook-style portfolio with live, interactive prototypes of six projects:
Coffee in Cafe, PetCare, Trailmark, OneWork, RAC-MAC Information System (RMIS) and SkillBridge.

The whole site is a single self-contained `index.html` (no build step).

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

## Making changes

1. Create a branch and edit `index.html`.
2. Open a pull request — CI runs and Vercel posts a preview link.
3. Merge to `main` — Vercel deploys to production.
