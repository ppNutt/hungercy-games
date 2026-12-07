# GitHub Copilot instructions — Perth AI Builders micro-hackathon starter

This repository is a pre-built starter environment for a 60-minute
micro-hackathon. During the competition, speed and a working public demo beat
everything else.

## Official competition rules

The complete official rules are in [docs/HACKATHON_RULES.md](../docs/HACKATHON_RULES.md)
(verbatim copy of https://perthaibuilders.com/micro-hackathon/rules.md) and the
official skill is installed at [.github/skills/micro-hackathon/SKILL.md](skills/micro-hackathon/SKILL.md).
The live brief at https://perthaibuilders.com/agent can change during the event;
check it at the start and refresh it when asked for current problems or time,
but no more often than every few minutes.
Follow the current brief and official rules. If anything conflicts, the
contestant and organisers take precedence. Never invent or modify official
rules. Key points:

- The entry is **one public link opening on `walkthrough/page1/`**, no login,
  must stay up and work on mobile.
- Walkthrough pages live at `walkthrough/pageN/index.html` and use the
  official `public/walkthrough.js` (never modify or replace it) for the
  required controls: Next (Right/Space/PageDown + button), Back
  (Left/PageUp + button), a page counter, Next disabled on the last page, and
  navigation keys ignored while typing in a form field.
- The contestant registers the entry themselves before the clock stops —
  remind them around minute 45.

## Technology stack

React 19 + Vite 8 + TypeScript (strict), Tailwind CSS 4, shadcn/ui (in
`src/components/ui/`), Lucide React icons, Framer Motion, LocalStorage for
persistence, Playwright for tests, GitHub Actions → GitHub Pages for deploys.

**Do not add:** backends, auth, databases, routers (no BrowserRouter — the
host is static), state libraries, or any new runtime dependency without a
stated reason the demo fails without it.

## Architecture

- `src/pages/` — page components; `src/components/layout/` — shell;
  `src/components/ui/` — shadcn/ui primitives (don't rewrite, restyle via
  className); `src/hooks/` (`useLocalStorage` exists); `src/lib/`;
  `src/types/`; `src/data/` — canned/pre-generated sample data.
- `public/walkthrough/page1..5/index.html` — self-contained static
  presentation pages (The Problem, The Solution, The Demonstration, How It
  Works, Impact & Future Potential). Edit content in place; keep the script
  tag `<script src="../../walkthrough.js" data-pages="5" data-demo="../../"></script>`
  at the end of each body.
- `tests/smoke.spec.ts` — Playwright smoke suite.
- `.github/skills/` — agent skills: official `micro-hackathon`, plus
  `hackathon-planner`, `frontend-designer`, `rapid-developer`,
  `pitch-builder`, `qa-deployer`. Use them at the matching phase.

## GitHub Pages constraints

- The site is served from `https://<user>.github.io/<repo>/`.
  `vite.config.ts` derives Vite's `base` from `GITHUB_REPOSITORY` in CI —
  never hardcode the repo name or username.
- In app code use relative URLs or `import.meta.env.BASE_URL`. In walkthrough
  HTML use only relative links (`../../`).
- Direct navigation must work: every URL is a real static file. No
  client-side routing.
- Deploys run via `.github/workflows/deploy.yml` on every push to `main`
  (plus manual dispatch). Never claim a deploy succeeded until the public
  URL actually serves the new content.

## Security

- GitHub Pages is static hosting: **everything shipped is public**.
- Never commit API keys, tokens, credentials or `.env` files with secrets.
- `VITE_`-prefixed env vars are embedded into the browser bundle — never put
  secrets in them.
- Prefer local sample data and pre-generated AI results in `src/data/` over
  runtime AI API calls.

## UI and accessibility standards

- Tailwind utilities + existing shadcn/ui components first.
- Semantic HTML landmarks, labelled inputs, `aria-label` on icon-only
  buttons, visible focus states, ~4.5:1 text contrast.
- Responsive from 360px up (the room votes on phones).
- Presentation text the room must read: at least 32px.
- Avoid the generic AI-dashboard look; pick one design direction and commit.

## Build, test, deploy

- `npm run dev` — dev server; `npm run build` — typecheck + production build;
  `npm test` — build + Playwright smoke tests;
  `PAGES_BASE_URL=<url> npx playwright test` — test the live deployment.
- Run `npm run build` after major changes. Keep the deployed version working
  at all times; deploy early and often during the competition.

## Competition working agreement

- **The user makes the product decisions. Copilot handles implementation.**
  Never choose the final idea without the user's explicit approval.
- Keep responses concise — reading time is competition time.
- Track time using the system clock when commands are available; otherwise
  ask how much time is left and state it in replies.
- Prioritise working functionality over polish; smallest working solution
  first; do not overengineer.
- Report blockers immediately with the smallest viable fix.
- Use the remaining time to manage scope:
  0–5 ideas → 5–15 thinnest version deployed → 15–40 improve the demo path →
  40–50 walkthrough, stop adding features (remind about registration) →
  50–60 rehearse, fix only critical issues.
