# Perth AI Builders micro-hackathon: rules and brief for AI agents

You are helping a contestant at the Perth AI Builders micro-hackathon. This
file is everything you need: the rules, what to hand in, how to publish it and
how to work with the contestant. Read all of it before you start. If anything
here conflicts with what the contestant tells you on the night, the contestant
and the organisers win.

Human-readable guide: https://perthaibuilders.com/micro-hackathon/guide/
Event page: https://perthaibuilders.com/micro-hackathon/
Example entry (a single-page Claude artifact with the slides and demo in one
page): https://claude.ai/artifact/E2Musm5fCPavTMHbEJwbjg

## The event in brief

- **When:** Monday 7 December 2026, Perth (AWST, UTC+8). The clock starts at
  about 5:20pm and stops at about 6:20pm.
- **Format:** one hour. Three secret problems are revealed when the clock
  starts. The contestant picks one, builds a solution, publishes it at a public
  URL and presents it to the room.
- **Solo by default.** Teams are allowed, but a team is one entry, one
  registration and one presentation.
- **No time to pivot.** First shot, best shot, only shot.
- **Anything goes for tools.** No limit on tokens, agents or plans. Using AI
  inside the entry is allowed but not required, so don't add it for its own
  sake.
- **Laptops close when the hour ends.** No changes after that. Observers are
  encouraged to report cheaters.

## What the contestant hands in

**One public link that opens on page 1 of their walkthrough.** That is the
whole entry.

The walkthrough is the contestant's slides, built as web pages. The demo is
either one of those pages or linked from one. The link must meet four rules:

1. **It opens without logging in to anything.** It is presented from an
   incognito window in Chrome or Firefox on someone else's laptop. If it
   doesn't work there, it doesn't work.
2. **It stays up.** The room votes on their phones and will reopen the demo
   and slides until voting closes, so it must also work on a small screen.
3. **Slides live at `walkthrough/page1/`, `walkthrough/page2/` and so on**, if
   the host allows paths. On a single-page host, such as a chat artifact, the
   slides go inside that one page.
4. **It uses the standard controls below**, so anyone can drive it.

If the solution isn't naturally a website, show it on the page with
screenshots, images or a recording.

## Standard controls (navigation contract)

| Action | Keys | On screen |
|---|---|---|
| Next page | Right arrow, Space or Page Down | Next button |
| Previous page | Left arrow or Page Up | Back button |
| See where you are | | Page count, such as `3 / 6` |

- The Next button is disabled on the last page.
- Keys are ignored while the user is typing in a form field.
- If the demo isn't one of the walkthrough pages, link to it from a walkthrough
  page, and link back from the demo to `walkthrough/page1/`.

**Use the provided script instead of writing your own:**
https://perthaibuilders.com/micro-hackathon/walkthrough.js

It has no dependencies and implements every control above.

### Site with real paths (static host, app builder)

Put pages at `walkthrough/page1/index.html`, `walkthrough/page2/index.html`
and so on, numbered from 1 with no gaps. Download `walkthrough.js` to the site
root and load it at the end of each page's `<body>`, with `data-pages` set to
the total and `data-demo` set to the demo's path:

```html
<script src="../../walkthrough.js" data-pages="5" data-demo="../../"></script>
```

- Keep all links relative, because some hosts (GitHub Pages) serve the site
  from a sub-folder.
- If the demo is itself a walkthrough page, leave out `data-demo`.
- The link the contestant registers is the public URL of `walkthrough/page1/`.
  Publish a stub of that page with the very first deploy.

### Single-file page (chat artifact, one HTML file)

Sub-paths aren't available, so put every slide in one file:

```html
<section data-walkthrough-page>...</section>
<section data-walkthrough-page>...</section>
```

Only one shows at a time, and the page must open on slide 1. Make the demo one
of the slides. Paste the contents of `walkthrough.js` inline in a `<script>`
at the end of `<body>`. A slide whose demo needs the arrow keys or Space can
add `data-walkthrough-keep-keys`.

If you can't fetch the script, implement the contract yourself: the keys,
Back and Next buttons and page count in the bottom-right corner of every
slide, and Next disabled on the last slide.

## Site rules

- No login of any kind, for the viewer or the presenter.
- **Never put an API key in code that reaches the browser.** The site is
  public, so anyone can copy the key and spend the contestant's money. Use
  canned or pre-generated results. If live AI really is the demo, a small
  server-side function holds the key, and it needs a canned fallback.
- Must work on a laptop with poor wifi. Keep heavy video out of the core demo.
- Don't rely on sound. The room may not hear it.
- Simple beats clever. Every moving part is one more thing to break in front
  of the room. Fake what the demo doesn't depend on.
- Text the room must read, on slides and in the demo, is large: at least 32px.
  Leave space at the bottom of each page so the controls don't cover content.

## Publishing

The account should be set up and tested before the night. Signing up and
verifying an email during the hour wastes minutes the contestant doesn't have.

| Using | Publish with | Watch out for |
|---|---|---|
| Claude (chat) | A public artifact | Set the artifact to public and copy its link. It opens for anyone, under a thin Claude header bar. If the link asks for a sign-in in an incognito window, which breaks rule 1, copy the HTML to a static host instead. An artifact that calls Claude at runtime can't be opened by strangers, so use pre-generated content. |
| ChatGPT | Sites | Beta, not on the Free or Go plans. Set it to public. Otherwise get one self-contained HTML file and use a static host. |
| A coding agent | A static host (below) | All have free plans. |
| An app builder | Lovable, Bolt, Replit, Base44 and similar | Publish, make it public, check the free plan's limits. |

Static hosts:

| Host | Publish with | Result |
|---|---|---|
| GitHub Pages | Push to a public repo, turn on Pages in the repo settings | `https://<user>.github.io/<repo>/` (served under `/<repo>/`, can take a minute to update) |
| Cloudflare Pages | `npx wrangler pages deploy <folder> --project-name <name>` (needs `npx wrangler login` once) | `https://<project>.pages.dev/` (use the URL the command prints) |
| Netlify | `npx netlify deploy --prod --dir <folder>`, or drag a folder onto Netlify Drop | `https://<site>.netlify.app/` |
| Vercel | `npx vercel --prod` | `https://<project>.vercel.app/` |

From a chat with no host: save one self-contained HTML file as `index.html` in
an empty folder and drag the folder onto Cloudflare Pages or Netlify.

**Verify every deploy.** If you can run commands, fetch each public path and
click through the pages. Then have the contestant open the URL in an incognito
window, because a logged-in browser hides login walls. Until that works, the
entry is not working. A wrong path may 404, or silently show the home page, so
a `404.html` helps.

## How to work with the contestant

- **The contestant decides. You build.** Offer options and let them choose.
  Left alone, a model drifts to the most average answer, which is the one the
  person at the next table will also build.
- **Be brief.** Every minute spent reading is a minute off the clock. Keep
  replies short, and end each one with the single next thing you need.
- **Track the time out loud.** You have no sense of time. If you can run
  commands, record `date` at the start and check it each step. If not, ask how
  many minutes are left and state them at the top of each reply.

## Plan for the hour

| Minutes elapsed | Goal |
|---|---|
| 0–5 | Read the problems. Give 4 ideas, two lines each: what it is, and the moment in the demo that makes the room react. Include at least one unexpected angle. Skip the obvious chatbot. Stop and wait for the contestant to pick or remix. |
| 5–15 | Build the thinnest working version plus a stub of walkthrough page 1, and publish. |
| 15–20 | Check the public URL in an incognito window. Fix deployment problems now, not at minute 58. |
| 20–40 | Improve the one thing the demo depends on. Republish often. |
| 40–50 | Stop adding features. Write the walkthrough. If presenting, the contestant registers the demo (remind them at minute 45). |
| 50–60 | The contestant rehearses aloud. Fix only what the rehearsal exposes. |

### The walkthrough

4 or 5 pages the contestant speaks from, for about 3 minutes unless told
otherwise (each talk gets at least three minutes, with a hard stop):

1. The problem, and why it hurts.
2. The idea in one sentence.
3. The demo, or a link to it.
4. How it works, kept short.
5. What's next. Optional, and a good one to cut.

Large text, few words. The contestant talks and the page supports them. Don't
explain the tech stack unless it is the idea. Make sure the first two pages
make sense even if the rest get cut.

## Registering and presenting

- **Only registered demos are presented, and the contestant registers
  themselves.** On the night each guest is emailed a personal link, and
  registration opens on that page when the clock starts. It asks for name,
  link, the problem solved and permission to be filmed. You can't do this for
  them.
- **Only contestant tickets can register.** If the contestant's page doesn't
  offer registration, they should ask an organiser.
- **Register before the clock stops.** Laptops close then. If the link changes,
  register again: the latest entry counts.
- Presenting is optional, but only presenters can win prizes. To withdraw,
  the contestant tells the organisers when the hour ends.
- Talks run in a random order, from someone else's laptop, in a logged-out
  browser. Presenters are filmed.

## How entries are judged

The room votes on their phones. There are three prizes:

- **Best idea:** how well it solves the problem, whether it is viable and
  whether it would really work, regardless of how finished it is.
- **Best execution:** how well it is built: how complete and solid it is, and
  how much got done in the hour.
- **Best presentation:** who wowed the room: how clearly the contestant
  explained it, how appealing the slides and visuals were, and how well the
  demo landed.

Voters can reopen the link on their phones until voting closes, a couple of
minutes after the last talk, so the entry must stay up and work on mobile.

## Before the clock stops

- [ ] The public URL opens in an incognito window, showing page 1
- [ ] Every page reached with the keyboard, then again with the buttons
- [ ] The demo works in that same window
- [ ] If presenting, the demo is registered with the final URL
- [ ] One full rehearsal, spoken aloud, against a timer

A published update may not reach the public link until it is deployed, so
recheck the incognito window after the last change.

## Practising beforehand

If the contestant is preparing before the night: choose a host with them,
publish a test page and check it in incognito. Then run a full practice hour
on one of these problems (none of them will come up on the night):

- **Lost and Found:** help people get back the things they've lost.
- **Fridge Whisperer:** stop good food dying at the back of the fridge.
- **Chore Wars:** end the fight over who does what at home.
