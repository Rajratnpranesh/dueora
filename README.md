# Dueora — marketing site

Landing site for Dueora, an early-stage company building AI-native financial recovery
infrastructure. Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Recharts ·
Lucide. The signature ribbon is a custom canvas renderer with no 3D dependency.

## Run it

Requires Node 18.17 or newer.

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

Production: `npm run build && npm start`. Type check: `npm run typecheck`.

## Hosting

- **GitHub Pages (current):** every push to `main` runs `.github/workflows/pages.yml`, which builds a
  static export (`GITHUB_PAGES=true`) and deploys it. Pages serves files only, so the inquiry API
  route is left out and the form shows a "not connected" notice. To make the form work there, set a
  repository variable `INQUIRY_ENDPOINT` to an external form endpoint that accepts JSON and answers
  `{"ok": true}`.
- **A Node host:** `npm run build && npm start` runs the full site, including the inquiry route.

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, Open Graph, sitemap and robots. |
| `RESEND_API_KEY`, `INQUIRY_TO_EMAIL` | If both are set, each inquiry is emailed through Resend. Checked first. |
| `INQUIRY_WEBHOOK_URL` | If set, each validated inquiry is POSTed there as JSON. |
| `INQUIRY_DIR` | If no webhook is set, inquiries are appended to `<dir>/inquiries.jsonl` (default `./data`). |

No secrets are stored in the repository.

## Brand system

- **Typeface:** Bricolage Grotesque (display, weight 800, slightly condensed), chosen after
  rendering the hero headline in six candidates; Instrument Sans for body and interface;
  IBM Plex Mono for technical labels. All loaded with `next/font` and self-hosted.
- **Tokens:** colours and font families in `tailwind.config.ts`; type scale (`.t-hero`,
  `.t-section`, `.t-sub`) in `src/app/globals.css`; motion in `src/lib/motion.ts`.
- **Logo:** two complementary arcs. Components in `src/components/site/DueoraWordmark.tsx`;
  outlined SVG files (light, dark, mono, symbol) in `public/brand/`; favicon in `src/app/icon.svg`.
- **Signature ribbon:** `src/lib/ribbon.ts` is a small 3D renderer (spline centre line, banked
  cross-section, two-sided lighting, depth sorting) that paints to a 2D canvas, so the brand's
  main asset needs no 3D library. `src/components/brand/SignatureRibbon.tsx` animates it:
  it draws in along its path, labels appear as it passes them, then it settles into a slow
  loop at 30 fps, paused off-screen. Reduced motion gets a single still frame; no-JavaScript
  gets `public/brand/ribbon-hero.png`.

## What is implemented, simulated and planned

**Implemented (works end to end)**

- All thirteen pages, responsive from 360px up, with sticky navigation, a Solutions dropdown and a
  mobile menu.
- Recovery calculator: sliders, numeric inputs, three scenarios, input validation, animated
  counters, chart and table view. The arithmetic lives in `src/lib/roi.ts` and is unit-tested.
- Partnership form: client and server validation, honeypot, basic rate limiting. The server route
  (`src/app/api/inquiry/route.ts`) only answers `recorded: true` after the webhook accepts the
  inquiry or the line is written to disk. The form shows its success message only on that answer.
- Accessibility: keyboard-operable tabs, steppers, switches and menus, visible focus, skip link,
  labelled form fields, table views for charts, pause controls on looping demos, and a
  non-animated representation of every simulation under `prefers-reduced-motion`.
- SEO: per-page metadata, Open Graph image, sitemap, robots, FAQ structured data.

**Simulated (scripted, deterministic, synthetic data only)**

| Section | Component | What it shows |
| --- | --- | --- |
| Hero | `brand/SignatureRibbon`, `brand/FinancialEvent` | One fictional invoice followed to payment along the ribbon |
| One platform | `experiences/AudienceNetwork` | Lenders, businesses and people converging, scroll-linked |
| Lenders | `experiences/PortfolioDemo` | Sample portfolio, live activity feed, exceptions queue |
| Small businesses | `experiences/BusinessFinanceDemo` | A sample week of invoices and bills changing state |
| Individuals | `experiences/ConsumerWalletDemo` | Fictional repayment options, calendar, preferences |
| One conversation | `experiences/OmnichannelStudio` | Three scripted situations across five channels |
| Architecture | `experiences/IntegrationExplorer` | 27 modules, three audiences, drawn pathways |
| Assistance | `experiences/AssistanceNetwork` | The planned, opt-in support pathways |
| Trust | `experiences/ComplianceJourney` | Actions passing or stopping at eight checkpoints |
| Integration | `experiences/IntegrationVisualizer` | One event end to end, API or batch; onboarding steps |
| Platform page | `experiences/ScrollStory`, `sections/Journey` | Scroll-driven story and three customer journeys |

Nothing is generated live: there is no AI call, no voice service and no payment processing. Each
experience says so on the page. Demo content lives in `src/content/`.

**Planned (described, not built)**

- The Dueora product itself: integrations, AI engagement, policy engine, payments, reconciliation.
- Dueora Business, Wallet and Connect.
- Every named integration target. No connectors exist yet.

## Testing and measured results

```bash
npm run typecheck
npm test                                   # calculation tests, 7,200 input combinations
NEXT_DIST_DIR=.next-prod npm run build     # production build that can run beside `npm run dev`
```

Lighthouse 11, production build on localhost (scores vary a few points run to run):

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Home, desktop | 97–98 | 100 | 100 | 100 |
| Home, mobile (applied throttling) | 88–89 | 100 | 100 | 100 |
| Home, mobile (default simulated throttling) | 78–80 | 100 | 100 | 100 |
| Inner pages, mobile (simulated) | 91–98 | 100 | 100 | 100 |

The mobile homepage is below the 90 target. Its cost is the amount of JavaScript the interactive
sections load plus the animated hero. With the hero on screen and idle, the ribbon uses roughly
80 ms of script time per second and the page holds 60 frames per second (headless Chrome,
software canvas). Deferring more of the lower sections is the way to raise the mobile score.

Browser tests (Puppeteer driving the installed Chrome, 127 checks) cover every interactive
section, the form's success and failure paths, navigation, and horizontal overflow on all
thirteen pages at 360, 390, 768, 1024, 1280 and 1440px. They are not checked into this repo.

## Before this goes public

- **Legal review.** `/privacy` and `/terms` are placeholder outlines marked as drafts and set to
  `noindex`. All regulatory wording on the site should be reviewed by counsel.
- **Name clearance.** "Dueora" has not been trademark-cleared or domain-verified.
- **Inquiry storage.** The file store needs a writable disk, so it suits a normal Node host. On
  serverless hosting, set `INQUIRY_WEBHOOK_URL`; without it the form will report that it could not
  send. `data/inquiries.jsonl` holds people's contact details — it is git-ignored; treat it
  accordingly. The rate limiter is in-memory and per-instance.
- **Founders.** The company page names nobody. Add founder details only once approved.
- **Contact details.** No email address or phone number is published; none was supplied.

## Editing content

- Navigation, footer and site copy: `src/lib/site.ts`
- Homepage section order: `src/app/page.tsx`
- Sections: `src/components/sections/` · product previews in `sections/products/`
- Colours and type: `tailwind.config.ts`, `src/app/globals.css`
- Chart colours (validated for colour-vision separation on the ivory surface): `src/components/ui/chart.tsx`
