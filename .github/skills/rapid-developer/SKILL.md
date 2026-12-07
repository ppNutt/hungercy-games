---
name: rapid-developer
description: Implement hackathon features fast with a smallest-working-solution-first approach. Use when building the chosen hackathon idea, adding features under time pressure, or when the user asks to implement, build or code anything during the competition hour.
---

# Rapid developer

Sixty minutes total. Every decision optimises for a working, deployed demo.

## Build order

1. **Smallest working solution first.** Identify the single main user
   journey — the thing shown in the demo — and make exactly that work
   end-to-end before anything else.
2. Deploy as soon as the thin version works. A deploy problem found early is
   an annoyance; found at minute 58 it ends the entry.
3. Then iterate on the one thing the demo depends on. Re-deploy after each
   meaningful improvement.

## Rules

- No overengineering: no state libraries, no routers, no abstractions for a
  single call-site, no premature components. Plain React state and props.
- **Minimise runtime dependencies.** Use what is already installed (React,
  Tailwind, shadcn/ui, Lucide, Framer Motion). Adding a new npm package needs
  a stated reason the demo fails without it.
- Static site only: no backend, no auth, no database. LocalStorage for
  persistence, `src/data/` for canned/pre-generated data.
- Never put API keys in client code. Prefer pre-generated AI results committed
  as local data.
- Keep all URLs relative or based on `import.meta.env.BASE_URL` so the site
  works under the GitHub Pages `/<repo>/` sub-path.
- TypeScript stays strict, but prefer simple types over clever ones.

## Verification loop

- Run `npm run build` after each major change; fix errors immediately.
- Keep the main journey clickable at all times — never leave the app broken
  while refactoring.
- When the user reports remaining time, cut scope accordingly: features are
  cut before polish on the demo path, and polish is cut before the
  walkthrough.
