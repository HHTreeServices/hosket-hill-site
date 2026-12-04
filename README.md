# Hosket Hill Tree Services website

The website for [Hosket Hill Tree Services](https://www.hoskethilltreeservices.com), tree surgeons in Carlisle and across Cumbria.

## How it fits together

| Service | What it does | Who pays |
| --- | --- | --- |
| GitHub | Holds the website's files and every change ever made | Free |
| Vercel | Puts the site online and updates it when a change is approved | Hosket Hill, Pro plan |
| Wix | Holds the domain, hoskethilltreeservices.com | Hosket Hill, domain renewal |
| Google Workspace | The business email | Hosket Hill |

## Asking for a change with Claude

1. Open the Claude app and click **Code**, or go to [claude.ai/code](https://claude.ai/code). The first time, connect your GitHub account when asked.
2. Check the settings under the message box say **Cloud** and `hosket-hill-site`.
3. Type what you would like changed in plain English, for example: "Add Brampton to the towns we cover."
4. Claude makes the change and sends you a preview link. Open it and check the change on your phone and laptop. The first time, it asks you to log in to Vercel: choose Continue with GitHub.
5. If it looks right, reply **publish**. The live website updates within a minute or two. If not, tell Claude what to change and it sends a new preview.

You never need to open GitHub, apart from adding new photos to the `uploads` folder.

## Help

Kestrel built and looks after the site: [rick@wearekestrel.com](mailto:rick@wearekestrel.com).

## For developers

```bash
npm install
cp .env.example .env.local
npm run dev
```

Next.js 16 with the App Router, TypeScript and Tailwind 4. Read `CLAUDE.md` before making changes. The quote form's keys are listed in `.env.example`; the example file uses Cloudflare's test keys and sends no email, and the real values are set in Vercel.
