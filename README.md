# The Voter's Receipt — Perth AI Builders Micro-Hackathon

A static civic demo comparing a small, source-linked sample of records for five
Australian political parties. The score counts completed outcomes in two
curated records per party. Users drag or tap records into an issue chest; the
podium compares topic coverage plus delivery progress. It is not an exhaustive
or objective rating of party performance.

## Stack

React 19 · Vite 8 · TypeScript · Tailwind CSS 4 · shadcn/ui · Lucide ·
Framer Motion · Playwright · GitHub Actions → GitHub Pages

## Quick start

```powershell
npm install
npm run dev        # dev server
npm run build      # typecheck + production build
npm test           # build + Playwright smoke tests
```

## What's inside

| Path | Purpose |
|---|---|
| `src/` | React app, party record data, and evidence-based ranking |
| `src/components/ui/` | shadcn/ui: button, card, dialog, input, select, tabs, badge, sonner (toast), spinner, progress, tooltip, skeleton, label |
| `public/walkthrough/page1..5/` | Five static presentation pages wired to the official `walkthrough.js` |
| `public/walkthrough.js` | Official navigation script (do not modify) |
| `.github/skills/` | Official `micro-hackathon` skill + custom skills: planner, designer, developer, pitch, QA |
| `.github/workflows/deploy.yml` | Auto build + deploy to GitHub Pages |
| `.github/copilot-instructions.md` | Persistent Copilot instructions |
| `tests/smoke.spec.ts` | Playwright smoke suite for the demo and walkthrough |
| `docs/` | Official rules copy, deployment guide, competition prompt, checklist |

## Deployment

Push to `main` → GitHub Actions builds and deploys to
`https://<user>.github.io/<repo>/`. The Vite base path is derived from the
repository name automatically. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
for one-time Pages setup.

The URL to register on the night:
`https://<user>.github.io/<repo>/walkthrough/page1/`

## On the night

Open [docs/COMPETITION_PROMPT.md](docs/COMPETITION_PROMPT.md), paste the
challenges into the prompt, and follow
[docs/CHECKLIST.md](docs/CHECKLIST.md). Official rules:
[docs/HACKATHON_RULES.md](docs/HACKATHON_RULES.md).
