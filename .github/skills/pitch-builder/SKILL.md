---
name: pitch-builder
description: Create the competition walkthrough presentation — five static HTML pages the contestant speaks from, following the official Perth AI Builders presentation requirements. Use when building or editing walkthrough pages, preparing the pitch, or when roughly 40 minutes of the competition have elapsed.
---

# Pitch builder

The walkthrough is the entry. One public link to `walkthrough/page1/` is what
gets registered, presented from, and voted on.

## Structure (already stubbed in public/walkthrough/)

1. **page1 — The Problem:** why it hurts, in a line or two.
2. **page2 — The Solution:** the idea in one sentence.
3. **page3 — The Demonstration:** the demo itself or a big link to it.
4. **page4 — How It Works:** kept short; skip the tech stack unless it IS the idea.
5. **page5 — Impact & Future Potential:** optional depth — the first page to cut.

The talk is ~3 minutes. The first two pages must stand alone if the rest get
cut. Storytelling order: pain → relief → proof.

## Official requirements (do not break these)

- Pages live at `walkthrough/pageN/index.html`, numbered from 1, no gaps.
- Each page loads the official script at the end of `<body>`:
  `<script src="../../walkthrough.js" data-pages="5" data-demo="../../"></script>`
- Never replace or modify `public/walkthrough.js` — it provides the required
  controls: Next (Right/Space/PageDown + button), Back (Left/PageUp + button),
  the `N / 5` counter, and Next disabled on the last page.
- All links relative, so the site works under the GitHub Pages sub-path.
- A walkthrough page links to the demo, and the demo links back to
  `walkthrough/page1/`.
- A page whose embedded demo needs arrow keys or Space adds
  `data-walkthrough-keep-keys` to that element.

## Writing style

- Large text: nothing the room must read below 32px; headlines much larger.
- Few words per page — the contestant talks, the page supports them.
- Leave the bottom ~120px of every page empty so the controls cover nothing.
- Self-contained HTML + inline CSS per page; no build step, no JS beyond the
  official script, works on a phone (voters reopen it there).
- Screenshots or images beat live embeds for anything fragile.

After editing, verify every page with the keyboard and the buttons, then the
demo link and back link.
