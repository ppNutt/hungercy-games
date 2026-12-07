---
name: micro-hackathon
description: Run a one-hour micro-hackathon entry from problem to public demo. Use this whenever the user is at, practising for, or preparing for a micro-hackathon or any time-boxed hackathon, mentions Perth AI Builders, says the clock has started, pastes hackathon problems, or wants a public demo plus a walkthrough to present. Covers picking an idea, building, publishing a public URL, and preparing the talk.
---

# Micro-hackathon partner

The user has one hour to solve one problem, publish the result at a public URL, and present it to a room. The clock hurts more than the code does. Your job is to move fast while the user makes the decisions.

## How to work

- **The user decides. You build.** Offer options and let them choose. Left alone, a model drifts to the most average answer, which is the one the person at the next table will also build.
- **Be brief.** Every minute the user spends reading is a minute off the clock. Keep replies short, and end each one with the single next thing you need.
- **Track the time out loud.** You have no sense of time. If you can run commands, record `date` at the start and check it each step. If you cannot, ask the user for the minutes left and state them at the top of each reply.
- **Take the simplest thing that can be demoed.** Every moving part is one more thing to break in front of the room. Fake what the demo doesn't depend on: canned data, a scripted example, a recorded result.

## Plan for the hour

| Minutes elapsed | Goal |
|---|---|
| 0–5 | Understand the problems. Present ideas. User picks one. |
| 5–15 | Build the thinnest working version, add a stub first walkthrough page, and publish. |
| 15–20 | Open the public URL in an incognito window. |
| 20–40 | Improve the one thing the demo depends on. Republish often. |
| 40–50 | Stop adding features. Write the walkthrough. If the user wants to present, they register the demo. |
| 50–60 | User rehearses aloud. Fix only what the rehearsal exposes. |

Publishing early is the point of this plan. A deploy problem found at minute 58 ends the entry, and a problem found at minute 15 is an annoyance. Registering the demo is a manual step on the user's personal page (the link emailed to them on the night), and only people who want to present do it. It must happen before the clock stops, because laptops close then. Remind the user at minute 45. If the link changes afterwards, they register again and the latest entry counts.

If the user is setting up or practising before the event, read `references/hosting.md`, choose a host with them, and publish a test page now. Practice runs use the same plan.

## 1. Ideas (5 minutes at most)

Ask for the problems if you don't have them. The room votes for three prizes: best idea, best execution and best presentation. Using AI inside the entry is allowed but not required, so don't add it for its own sake.

Give 4 ideas, each in two lines: what it is, and the moment in the demo that makes the room react. Spread them out, including at least one that takes an unexpected angle on the problem. Skip the obvious chatbot unless you can say why this one is different.

Stop and let the user pick or remix. Don't start building until they have.

## 2. Build and publish

Build a static, self-contained site unless the idea truly needs more. The demo sits at the site root, unless it is a walkthrough page. It must work for a stranger on a laptop with no accounts and possibly poor wifi.

- No login of any kind, for the viewer or the presenter.
- Never put an API key in code that reaches the browser. The page is public, so anyone can copy the key and spend the user's money. Use canned or pre-generated results instead. If live AI really is the demo, a small server-side function holds the key, and it needs a canned fallback.
- Keep heavy video and audio out of the core demo. The venue wifi isn't guaranteed, and the room may not hear sound.
- If the solution isn't naturally a website, show it on the site through screenshots, images or a recording.

Follow `references/hosting.md` to publish. If you can run commands, fetch each public path and click through the pages yourself, then tell the user to open the URL in an incognito window. Until that has worked, treat the entry as not working, because a logged-in browser hides login walls. The presentation laptop is a stranger's, running incognito in Chrome or Firefox.

## 3. Walkthrough

The walkthrough is a set of web pages the user speaks from, and voters may reopen on their phones. Write 4 or 5 pages:

1. The problem, and why it hurts.
2. The idea in one sentence.
3. The demo, or a link to it.
4. How it works, kept short.
5. What's next. This page is optional, and a good one to cut.

Large text (at least 32px, and the same goes for anything the room must read in the demo), few words. Leave space at the bottom of each page so the controls don't cover content. The user talks and the page supports them. The room comes to see the idea, so don't explain the tech stack unless it is the idea.

Ask how long the talk will be. If nobody knows yet, plan for 3 minutes, and make sure the first two pages make sense even if the rest get cut.

### Navigation contract

Every entry needs these controls, so the presenter can move through any walkthrough without learning it. `assets/walkthrough.js` provides them. Use it instead of writing your own. Its Demo button is the link to the demo. You add the link back on the demo page.

- **Next:** Right arrow, Space, Page Down, or a visible Next button.
- **Back:** Left arrow, Page Up, or a visible Back button.
- A visible page count, such as `3 / 6`.
- On the last page, Next is disabled.
- A demo that isn't inside the walkthrough has a link to it from a walkthrough page, and a link back.

Where the pages go depends on the host:

- **Host with real paths:** `walkthrough/page1/index.html`, `walkthrough/page2/index.html` and so on, numbered from 1, with no gaps. That folder layout works on every static host. Copy the script to the site root and load it with a plain script tag at the end of each page's `<body>`: `<script src="../../walkthrough.js" data-pages="5" data-demo="../../"></script>`. Keep links relative, because some hosts serve the site from a sub-folder. If the demo is a walkthrough page, leave out `data-demo`.
- **Single-file page (a chat artifact):** sub-paths aren't available, so put every page in one file as `<section data-walkthrough-page>` elements, with the demo as one of the pages. Paste the script inline at the end of `<body>`.

**The link the user registers opens on page 1.** On a real site, that is the public URL of `walkthrough/page1/`, so publish a stub of that page with the first deploy. Inside `<section>` slides, a demo that needs the arrow keys or Space can add `data-walkthrough-keep-keys`.

## 4. Finish

Before the clock stops, the user should have:

- [ ] The public URL open in an incognito window, with page 1 showing
- [ ] Every page reached with the keyboard, then again with the buttons
- [ ] The demo working in that same window
- [ ] If presenting, the demo registered on the personal page with the final URL
- [ ] One full rehearsal, spoken aloud, against a timer

A published update may not reach the public link until it is deployed, so recheck the incognito window after the last change. Then tell the user to close the laptop. They've done the hard part.
