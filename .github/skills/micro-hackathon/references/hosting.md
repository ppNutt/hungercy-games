# Publishing an entry

The entry must open in an incognito window with no login. Check that yourself before relying on anything below, because plans and sharing rules change.

Set up the account before the event. Signing up and verifying an email in the middle of the hour wastes minutes the user doesn't have.

## Static hosts

Best choice for a coding agent, and all have free plans.

| Host | Publish with | Result |
|---|---|---|
| GitHub Pages | Push to a public repo, then turn on Pages in the repo settings | `https://<user>.github.io/<repo>/` |
| Cloudflare Pages | `npx wrangler pages deploy <folder>`, or drag a folder into the dashboard | `https://<project>.pages.dev/` |
| Netlify | `npx netlify deploy --prod --dir <folder>`, or drag a folder onto Netlify Drop | `https://<site>.netlify.app/` |
| Vercel | `npx vercel --prod` | `https://<project>.vercel.app/` |

GitHub Pages serves the site under `/<repo>/`, so use relative links or include the repo name in paths. Pages can also take a minute to update.

For every host, click through the deployed site. A wrong path can fail with a 404, and on some hosts it silently shows the home page instead. Adding a `404.html` makes those mistakes visible.

Cloudflare needs `npx wrangler login` once beforehand. Pass `--project-name` so the deploy doesn't stop to ask, and use the URL the command prints, because it may differ from the project name.

## App builders

Lovable, Bolt, Replit and Base44 produce a URL as their main output. Publish the app, make it public, then run the incognito check.

## Claude chat

Make the artifact public, then open the link in an incognito window.

- Set the artifact to public and copy its link. A public artifact opens for anyone without an account, under a thin Claude header bar.
- If the link asks for a sign-in in the incognito window, it fails the check. Copy the HTML into a file and publish it on a static host instead.
- An artifact that calls Claude while running can't be shared with anyone who has the link, so use pre-generated content.

An artifact is one page, so use the single-file walkthrough.

## ChatGPT Sites

Sites is in beta and is not available on the Free or Go plans. Publish, set it to public, then run the incognito check. If Sites isn't available, ask ChatGPT for one self-contained HTML file and use a static host.

## Copying HTML out of a chat

Ask for one self-contained HTML file with all the CSS and JavaScript inline. Save it as `index.html` in an empty folder and drag the folder onto Cloudflare Pages or Netlify. The single-file walkthrough works the same on a static host.
