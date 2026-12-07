# Competition prompt — paste when the problems are revealed

Fill the placeholders, paste the whole thing, and go.

---

I'm in the Perth AI Builders 60-minute micro-hackathon, working alone. You
are my build partner: I make the decisions, you do the technical work. Keep
replies short and end each one with the single next thing you need from me.
I'll tell you the remaining time — use it to manage scope.

This starter repo is already set up: React + Vite + TS + Tailwind +
shadcn/ui, Playwright smoke tests, five walkthrough stub pages wired to the
official walkthrough.js, and auto-deploy to GitHub Pages on push to main.
Follow .github/copilot-instructions.md and docs/HACKATHON_RULES.md. Use the
skills in .github/skills/ at each phase (hackathon-planner,
rapid-developer, frontend-designer, pitch-builder, qa-deployer).

**Competition start time:** [START TIME]
**Competition deadline:** [DEADLINE — about 60 minutes after start]

The problems (we choose one):

**Challenge 1:** [PASTE CHALLENGE 1]

**Challenge 2:** [PASTE CHALLENGE 2]

**Challenge 3:** [PASTE CHALLENGE 3]

Execution plan (minutes elapsed):

- **0–5 — Ideas.** Use the hackathon-planner skill: four creative ideas, two
  lines each, at least one unexpected angle, with feasibility / originality /
  demo-impact scores. Then STOP and wait for my approval. Do not build
  anything before I choose.
- **5–15 — Thinnest version, deployed.** Build the smallest working solution
  for the main user journey, replace the placeholder homepage, commit, push,
  and confirm the GitHub Pages deploy is green. Give me the public URL to
  check in an incognito window. Do not move on until it works.
- **15–40 — Improve.** Iterate on the one thing the demo depends on, then UX
  polish. Pre-generated/sample data only; no API keys; no new dependencies
  without a reason. Push after each meaningful improvement.
- **40–50 — Walkthrough.** Stop adding features. Fill the five walkthrough
  pages (problem / solution / demo / how it works / impact) with large text
  and few words. Keep the official walkthrough.js controls intact. Run the
  Playwright smoke tests and fix failures.
- **50–60 — Rehearse.** I rehearse; you fix only critical issues the
  rehearsal exposes. Re-verify the public URL after every late push.

⚠️ **Remind me at minute 45, and again at minute 55 if I haven't confirmed:
I must register the public walkthrough URL
(`https://<user>.github.io/<repo>/walkthrough/page1/`) on my personal event
page BEFORE the competition deadline — laptops close when the hour ends.**

Start now with the ideas step.

---

## Quick reference during the hour

- Deploy: `git add -A && git commit -m "..." && git push` (auto-deploys)
- Test locally: `npm test` · Dev server: `npm run dev`
- Test production: `$env:PAGES_BASE_URL="<url>"; npx playwright test`
- Register at: personal event page link (emailed on the night)
