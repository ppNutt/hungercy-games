---
name: frontend-designer
description: Create distinctive, polished user interfaces for the hackathon entry using React, Tailwind CSS, shadcn/ui, Lucide icons and Framer Motion. Use when designing or restyling pages, components or walkthrough slides, or when the user asks for a UI that stands out from generic AI-generated designs.
---

# Frontend designer

Build interfaces a room full of people will remember, within a one-hour
hackathon's constraints.

## Anti-generic rules

Avoid the default "AI dashboard" look: purple-to-blue gradients on cards,
three-column feature grids with icon + heading + blurb, and hero sections
with centred gradient text. Instead pick **one** strong design direction and
commit to it, e.g.:

- Bold editorial: oversized type, strong grid, one accent colour.
- Playful: rounded shapes, springy Framer Motion transitions, bright palette.
- Utilitarian: dense, monospaced, data-first, high contrast.
- Warm analog: paper tones, soft shadows, serif headings.

Choose the direction from the product's personality, state it in one line,
then apply it consistently.

## Hard requirements

- Tailwind CSS utility classes and the existing shadcn/ui components in
  `src/components/ui/` first; custom CSS only when utilities can't express it.
- Lucide icons only. No emoji as UI icons.
- Consistent spacing scale (multiples of 4) and a deliberate type scale;
  at most two font weights per screen.
- Framer Motion for entrances and transitions, kept under 400ms, and never
  blocking interaction.
- Responsive: must work at 360px wide (judges vote on their phones) and at
  laptop width. Test both.
- Accessibility: semantic landmarks, labels on inputs, visible focus rings,
  ~4.5:1 contrast for text, `aria-label` on icon-only buttons.
- Anything a presentation audience must read is at least 32px.
- Dark backgrounds should use near-black (`#0a0a0a`-ish), not pure black.

## Working style

- Reuse existing components; restyle with className instead of forking them.
- One distinctive touch per screen is enough; speed beats pixel-perfection.
- After styling changes, run the build to catch Tailwind/TS errors early.
