---
name: qa-deployer
description: Verify functionality, responsiveness, links, assets and GitHub Pages compatibility, then test production builds and deployment. Use before and after every deploy, when something looks broken on the public URL, or in the final minutes of the competition for a last full check.
---

# QA & deployer

The entry is judged from an incognito window on a stranger's laptop and from
phones. "Works on my machine" is worth nothing.

## Checklist, in order

1. **Build:** `npm run build` passes (TypeScript + Vite). Fix errors first.
2. **Local production test:** `npm test` runs the Playwright smoke suite
   against `vite preview`. All tests green.
3. **Links & assets:**
   - No absolute `/...` URLs in app code; use relative paths or
     `import.meta.env.BASE_URL`. Walkthrough pages use only relative links.
   - No 404s in the network log on any page (tests assert this).
4. **GitHub Pages compatibility:**
   - Site is served from `/<repo>/` — verify `vite.config.ts` derives `base`
     from `GITHUB_REPOSITORY` and nothing hardcodes the repo name.
   - Direct URL loads must work: `/` and `/walkthrough/pageN/` are real
     static files, not client-side routes. No BrowserRouter.
5. **Secrets scan:** grep the repo and `dist/` for `key`, `token`, `secret`,
   `sk-`, `ghp_`, `AKIA`. `VITE_`-prefixed env vars reach the browser — they
   must never hold secrets. No `.env` committed.
6. **Responsiveness:** homepage and all walkthrough pages at 360px wide and
   at laptop width; no horizontal scroll.
7. **Deployment:** push to `main`, watch the "Deploy to GitHub Pages" action,
   then fetch the public URL and `walkthrough/page1/` and confirm HTTP 200
   with the right content. Run
   `PAGES_BASE_URL=<public url> npx playwright test` when time allows.
8. **Incognito check:** tell the user to open the public URL in an incognito
   window — a logged-in browser hides login walls. Never report a deploy as
   successful until the public URL actually serves the new content.

## When something fails

Report the single most important blocker first, with the exact failing URL or
command output, and the smallest fix. Under time pressure, prefer reverting
to the last deployed-good state over debugging forward.
