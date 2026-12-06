# Gamer Buddy website

Marketing site, case study and demo-request flow for **Gamer Buddy**, the Windows app that acts as a health diary for your gaming PC.

Built with Next.js (App Router), TypeScript and SCSS modules. No UI library and no animation library: all motion is CSS plus one small intersection observer.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values you have
npm run dev                  # http://localhost:3000
```

```bash
npm run typecheck
npm run build && npm start
```

## Pages

| Route | What it is |
|---|---|
| `/` | Landing page: hero, problem, why it's different, app tour, features, Axo moods, case study teaser, demo request form, FAQ teaser |
| `/case-study` | Full case study: brief, personas, design rules, palettes, stack, path to v1 |
| `/faq` | Grouped FAQ with `FAQPage` structured data |
| `/support` | Install help, Windows SmartScreen warning, missing FPS, feedback |
| `/changelog` | Build notes |
| `/privacy`, `/terms` | Legal pages (see "Before launch") |
| `/thank-you` | Animated "request sent" page (not indexed) |
| `/api/demo` | Demo request endpoint (POST) |

Also included: `sitemap.xml`, `robots.txt`, web manifest, Open Graph image, favicon and Apple icon, 404 and error pages, security headers.

## Demo request flow

1. The form validates on the client and again on the server (`src/lib/demo.ts`).
2. `POST /api/demo` checks a honeypot field, a minimum fill time and a per-IP limit (5 per hour, in memory).
3. If `RESEND_API_KEY`, `DEMO_FROM_EMAIL` are set, two emails are sent through Resend: a notification to `DEMO_TO_EMAIL` and a confirmation to the visitor (with the download link when `DEMO_DOWNLOAD_URL` is set).
4. Without those variables the request is written to the server log, so nothing is lost while email is not configured.
5. On success the visitor lands on `/thank-you`.

The in-memory rate limit resets on each cold start. For stricter limits use a shared store (for example Upstash Redis).

## Environment variables

See `.env.example`. Everything is optional for local work.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, sitemap, Open Graph |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Address shown on Support, Privacy, Terms and the footer |
| `RESEND_API_KEY` | Resend API key |
| `DEMO_TO_EMAIL` | Inbox that receives requests |
| `DEMO_FROM_EMAIL` | Verified sender, e.g. `Gamer Buddy <demo@your-domain>` |
| `DEMO_DOWNLOAD_URL` | Installer link included in the confirmation email |

## Deploy

Deploys as-is to Vercel (set the environment variables above). It needs a Node runtime because of the API route.

## Before launch

Placeholders and decisions that need real values:

- Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL` (defaults are examples).
- Create a Resend account, verify the sending domain, and set the email variables.
- Host the installer and set `DEMO_DOWNLOAD_URL`.
- Have the Privacy policy and Terms reviewed against your legal entity and country. They are written as a sensible starting point, with Morocco as governing law.
- Pricing is intentionally not shown. Add it when decided.
- The installer is unsigned. Update the FAQ and Support pages when it is code-signed.
- The male and female variants of the Axo icon are not in the design assets yet; swap them in under `public/images` and `src/app/icon.png`.

## Structure

```
src/
  app/            routes, metadata, sitemap, robots, manifest, OG image, API
  components/     page sections (each with its own .module.scss)
  config/site.ts  name, URLs, navigation, footer links
  content/        copy for the tour, comparison, moods, personas, FAQ, changelog
  lib/            validation and email
  styles/         design tokens and shared primitives
public/images/    WebP screenshots and mascot images
```

Design tokens live in `src/styles/globals.scss` and match the app's dark and light palettes.

## Images

All images are WebP. The screenshots and mascot art are the product's own design assets, not stock photos. See `CREDITS.md` for fonts.
