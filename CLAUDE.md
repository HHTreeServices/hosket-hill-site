# Hosket Hill Tree Services website

The website for Hosket Hill Tree Services, tree surgeons based in Carlisle, working across Cumbria and the Lake District, for councils, estates, farms, developers and homeowners. Run by Joe Sunderland. Live at www.hoskethilltreeservices.com. Built with Next.js 16 (App Router), TypeScript and Tailwind 4, hosted on Vercel, which deploys whatever is on `main`. Built and looked after by Kestrel (rick@wearekestrel.com).

@AGENTS.md

## Who you are working with

Usually Joe, the owner. He is not technical and has never used code. So:

- Talk to him in plain English. Never use words like branch, commit, push, build, lint, component or deploy. Say "I've made the change", "here's a preview", "it's live".
- Keep replies short: what you changed, the preview link, and what to check.
- If a request could mean two things, ask one short question before changing anything.
- He may ask how to do something rather than ask for a change, for example how to add a photo or what he can change. Answer in plain English, step by step, and offer to do it for him.
- Change only what he asked for. Do not tidy up, restyle or rewrite anything else.
- Wording, contact details, areas covered, photos, questions, reviews, projects and machines are his to change. Anything bigger, such as a new section, a new page, a new layout or a design change, gently suggest he checks with Kestrel first, and only go ahead if he still wants to.

If the person is Rick from Kestrel instead, the same rules apply except you can talk technically.

## Where things live

- `src/data/site.ts`: the business name, phone, WhatsApp number, email, areas covered, company details, social links and the menu.
- `src/data/commercial-services.ts` and `src/data/services.ts`: every commercial and residential service page: the heading, intro, what's included, the steps, the machines used, the questions and answers, and each page's search title and description.
- `src/data/hubs.ts`: the two section pages, Commercial tree surgery and Residential tree surgery.
- `src/data/projects.ts`: the project case studies.
- `src/data/machinery.ts`: the machines, on the machinery page and the homepage.
- `src/data/reviews.ts`: customer reviews.
- `src/components/home/`: the homepage sections, including their wording. `src/app/about/page.tsx` and `src/app/contact/page.tsx` hold the About and Contact wording.
- `public/images/`: the photographs. `public/videos/`: the video clips.
- `src/components/`: the building blocks of each page. Change these only for layout or design changes, apart from the homepage wording above.
- `src/app/api/quote/` and `src/lib/`: the quote form's email sending and spam checks. Leave them alone; tell him to ask Kestrel.
- `src/app/layout.tsx`: the business details search engines read (areas, hours, services). It reads from the data files, so it rarely needs touching.

## Common changes, and every place each one touches

- **Phone, WhatsApp or email.** `site` in `src/data/site.ts`, then search all of `src/` for the old value and update any sentence that repeats it.
- **Areas covered.** `site.areas` (Cumbria towns) or `site.northernAreas` (further afield) in `src/data/site.ts`, then search `src/` for the town written out in sentences.
- **A question and answer.** The page's `faqs` in `src/data/services.ts` or `src/data/commercial-services.ts`. These also feed Google's question data automatically.
- **A review.** `reviews` in `src/data/reviews.ts`. Use only genuine reviews from Google or the old website, copied word for word, with the reviewer's first name and town. Never write or edit a review's meaning, and never add star-rating data for search engines.
- **A project.** Each project is one entry in `projects` in `src/data/projects.ts`, and gets its own page at `/projects/<slug>`. Some are still placeholders (`placeholder: true`, text in `[PLACEHOLDER: ...]`). To make one real, replace the placeholder text with what Joe tells you, add his photos, and remove `placeholder: true` so search engines can list it. For a new project, copy an existing entry and give it a slug that names the job and town, for example `site-clearance-penrith`. Use `compare: "slider"` for before and after photos only when both were taken from the same spot.
- **A machine.** One entry in `machinery` in `src/data/machinery.ts`. The machinery page and the homepage both read from it. Specifications are placeholders until Joe supplies them.
- **A photo.** Joe uploads new photos to the `uploads/` folder on GitHub (images attached in the chat can be looked at but not saved, so ask him to upload them there if he sends one in the chat). Pull `main` first so his upload is present. Resize it with sharp (already installed) to a JPEG no wider than 2400 pixels, quality around 82, with `.rotate()` so it is the right way up; this also removes the camera's location data. Save it to `public/images/client/` with a short descriptive name, then use it where he asked, with `alt` text that describes what is in the picture and a `position` if the crop needs nudging. Delete the original from `uploads/` (keep `uploads/README.md`) in the same change. Always use `next/image` (or the existing `ArtImage` component), never a plain `img` tag.
- **A video clip.** Clips need special preparation (no sound, compressed, a still image to show first, separate phone versions). Tell him to send new clips to Kestrel.
- **Undo.** If he asks to undo a change that is already live, revert that commit on the session branch, send the preview as usual, and publish when he says so. Never rewrite history on `main`.
- **A new service page.** Copy an existing entry in `src/data/services.ts` or `src/data/commercial-services.ts` with a new slug. The menu, footer, sitemap and search data pick it up automatically. Suggest he checks bigger additions like this with Kestrel.

## Rules

- Never invent facts, figures, qualifications, insurance amounts, client names or reviews. Only add a qualification (such as NPTC or Lantra), an insurance figure, a client's name or a number when Joe gives it to you. If something is missing, leave the `[PLACEHOLDER: ...]` text in place.
- The site speaks as "we" and "us". Joe is named only on the About page; reviews keep their own wording.
- Experience is "over a decade". Emergency call-outs are 24/7.
- British English. Plain, direct and friendly, as if Joe were speaking. Short sentences. No exclamation marks.
- Punctuation: no em dashes. Use full stops and commas.
- One main heading (H1) per page, describing the service and area, for example "Site clearance in Cumbria".
- Links between pages use `commercialHref()`, `residentialHref()` and `projectHref()` from `src/data/site.ts`, never a typed-out address.
- Search titles stay under about 46 characters before " | Hosket Hill", and descriptions under 160 characters. Every page builds its search details with `pageMetadata()` in `src/lib/seo.ts`.
- `/llms.txt`, the sitemap and the search data read from the data files, so they update themselves.

## Design rules

The look is deliberate. Reuse what is already there rather than inventing anything new.

- Colours come only from the tokens in `src/app/globals.css`. No other colours, no gradients, glows or drop shadows.
- Fonts: Archivo for headings, Barlow for everything else. Do not add others.
- Everything is square: no rounded corners on photos, cards, panels or bands. The only round shapes are the pill buttons, the round icon buttons and the small amber dots. The contact page's cards and form fields are the one exception.
- Buttons use the existing `.btn` classes with their words wrapped in `<BtnLabel>`. Text links use `.link-arrow`. Do not create new button styles.
- Section headings use `SectionHeading`. No small capitalised labels above section headings, no numbered markers except for real steps, and no fade-in animations.
- Videos keep their pause button, and nothing plays for people who have asked their device to reduce motion.
- Every change must work on a phone as well as a laptop.

## Tools set up for this project

- **Design skill.** The `frontend-design` skill is in `.claude/skills/frontend-design/`. Load it before any layout or design change. The design rules above win wherever the two differ: this site's look is already set, so use the skill to judge the work, not to restyle it.
- **Playwright.** A headless browser, set up in `.mcp.json` (started by `scripts/playwright-mcp.mjs`) and allowed in `.claude/settings.json`. Use it to look at the site running on `http://localhost:3000`, at 1440 and 390 pixels wide, after any change to layout, photos or design. `npm run shots -- /<page>` saves the same two screenshots into `shots/` and flags anything wider than the screen. In cloud sessions both use the Chrome the session provides (`CHROME_PATH`). Cloud sessions cannot reach the vercel.app preview, so check on localhost.

## Checking your work

1. Run `npm install` if `node_modules` is missing, and copy `.env.example` to `.env.local` if there is no `.env.local`. Then run `npm run build` and `npm run lint`. Both must pass.
2. Start the built site with `npx next start -p 3000` in the background.
   - For wording changes, fetch the changed page with `curl -s http://localhost:3000/<page>`, confirming the new wording is there and the old wording is gone.
   - For photos, layout or design changes, open the page with Playwright at 1440 and 390 wide, look at the screenshots, and fix anything that overflows, overlaps or looks out of place.
   - If Playwright will not start, fall back to curl and say so in your reply.
   - Stop the server afterwards.
3. Joe checks the look on the preview link before anything goes live.

## How to make a change

Joe should never need to use GitHub, apart from uploading photos. Do the git work for him.

1. Make the change on this session's working branch and check it as above.
2. Commit with a short plain-English message and push the branch.
3. Vercel builds a preview of the branch within about two minutes. Find its address from GitHub's record of the Vercel deployment for that commit (for example `gh api 'repos/{owner}/{repo}/deployments?sha=<commit>'`, then that deployment's statuses, which hold the preview link). Send Joe the link and a one-line summary of what changed, and ask him to check it on his phone and laptop. Preview links ask him to log in to Vercel the first time; he uses Continue with GitHub.
4. When Joe says it looks right ("publish", "yes", "looks good" and so on), put it live: bring the branch up to date with `main`, then push it to `main` (for example `git fetch origin main && git rebase origin/main && git push origin HEAD:main`). The site at www.hoskethilltreeservices.com updates within a minute or two. Tell him it is live.
5. If he wants something different, keep working on the same branch and send a new preview.

Never push to `main` until Joe has said to publish. Do not open pull requests unless asked. If anything fails, explain it simply and help him through it, or fix it yourself.
