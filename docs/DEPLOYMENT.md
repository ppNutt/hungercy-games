# Deployment — GitHub Pages via GitHub Actions

## One-time setup (manual)

1. **Create a public GitHub repository** (public is required for free Pages):
   ```powershell
   git init -b main
   git add -A
   git commit -m "Hackathon starter environment"
   # With GitHub CLI:
   gh repo create <repo-name> --public --source . --push
   # Without GitHub CLI: create the repo on github.com, then
   git remote add origin https://github.com/<user>/<repo-name>.git
   git push -u origin main
   ```
2. **Enable GitHub Pages with GitHub Actions as the source:**
   - Repo → Settings → Pages → "Build and deployment" → Source: **GitHub Actions**.
   - Or with the CLI/API:
     ```powershell
     gh api repos/<user>/<repo>/pages -X POST -f build_type=workflow
     ```
3. Push to `main` (or run the workflow manually from the Actions tab).

## How it works

- [.github/workflows/deploy.yml](../.github/workflows/deploy.yml) runs on
  every push to `main` and on manual dispatch: `npm ci` → `tsc -b` →
  `vite build` → upload `dist/` → deploy with the official Pages actions.
- The deployment URL is printed in the workflow summary and on the
  `github-pages` environment.
- `vite.config.ts` reads `GITHUB_REPOSITORY` in CI and sets Vite's base to
  `/<repo>/` automatically — no hardcoded names anywhere.

## Resulting URLs

- Demo: `https://<user>.github.io/<repo>/`
- Walkthrough (the URL you register): `https://<user>.github.io/<repo>/walkthrough/page1/`

## Verifying a deploy

1. Wait for the "Deploy to GitHub Pages" workflow to go green.
2. `curl -I https://<user>.github.io/<repo>/` and
   `curl -I .../walkthrough/page1/` → expect `200`.
3. Run the smoke suite against production:
   ```powershell
   $env:PAGES_BASE_URL = "https://<user>.github.io/<repo>/"
   npx playwright test
   ```
4. Open the URL in an **incognito window** — a logged-in browser hides
   login walls. Pages can take a minute to update after the workflow ends.

## Notes

- GitHub Pages is static hosting: no server code, no secrets, everything in
  `dist/` is public.
- `public/404.html` makes wrong paths visible instead of silently failing.
- During the competition: push early, push often; the workflow redeploys
  automatically in ~1–2 minutes.
