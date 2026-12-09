# Gamer Buddy: the website

The landing page and demo request form for **Gamer Buddy**, a Windows app that acts as a health diary for your gaming PC.

> **Status: in progress.** Not launched yet.
>
> **This repository is the website only.** The desktop app is a separate project.

![Landing page](docs/screenshots/landing.webp)

## Screens

| App tour | Features |
|---|---|
| ![App tour](docs/screenshots/tour.webp) | ![Features](docs/screenshots/features.webp) |
| **Your buddy** | **Demo request** |
| ![Your buddy](docs/screenshots/buddy.webp) | ![Demo request](docs/screenshots/demo-request.webp) |
| **Case study** | **FAQ** |
| ![Case study](docs/screenshots/case-study.webp) | ![FAQ](docs/screenshots/faq.webp) |

<img src="docs/screenshots/mobile.webp" width="260" alt="The landing page on a phone">

The site matches app version 0.1.0: the new screens, the Volt and Nova buddies, and the real feature list. The app pictures use made-up games.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open http://localhost:3000.

```bash
npm run typecheck
npm run build
npm start
```

## Pages

| Route | What it is |
|---|---|
| `/` | Landing page with the app tour and the demo request form |
| `/case-study` | How the app was designed |
| `/faq` | Questions and answers |
| `/support` | Install help |
| `/changelog` | Build notes |
| `/privacy`, `/terms` | Legal pages, to be reviewed before launch |
| `/thank-you` | Shown after a request is sent |

## Settings

Everything is optional on your own computer. Put real values in `.env.local`, which is never committed.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The site's public address |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact address shown on the site |
| `RESEND_API_KEY` | Key for sending email through Resend |
| `DEMO_TO_EMAIL` | Inbox that receives demo requests |
| `DEMO_FROM_EMAIL` | Verified sender address |
| `DEMO_DOWNLOAD_URL` | Installer link sent to the visitor |

Without the email settings, requests are only written to the server log.

## Deploy

Works on Vercel or any host with a Node.js runtime. Add the settings above in the host's dashboard.

## Before launch

- Replace the demo request flow's sample data and check the text again when the app changes
- Set the real site address and contact email
- Set up email sending and the installer download link
- Review the privacy policy and terms

## Folders

| Folder | Contents |
|---|---|
| `src/app` | Pages and the demo request endpoint |
| `src/components` | Page sections |
| `src/content` | Text for the tour, FAQ and changelog |
| `public/images` | Images used by the site |
| `docs` | Pictures for this page |

**Built with:** Next.js, React, TypeScript, SCSS modules. Credits: [CREDITS.md](CREDITS.md).
