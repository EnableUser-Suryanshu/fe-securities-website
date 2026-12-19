# FE Securities website (draft)

A redesign of [fesecurities.in](https://www.fesecurities.in/) built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4,
Three.js / React Three Fiber and GSAP.

## Run locally

```bash
npm install
npm run dev -- -p 3100   # http://localhost:3100
npm run build && npm start
```

## Admin panel (Sanity)

FE Securities edits complaint reports, the documents library, portal links, contact numbers, the escalation matrix and
notices at [/studio](https://www.fesecurities.in/studio). Content is pulled from Sanity at build time, and publishing
triggers a rebuild. See [docs/ADMIN-GUIDE.md](docs/ADMIN-GUIDE.md) for the client guide and developer notes.

## Design direction (v2, October 2026)

Redesigned with [mastertrust.co.in](https://mastertrust.co.in/) as the layout reference, keeping FE Securities' own brand,
logo and verified content. Pages are deliberately short: long regulatory content sits in tabs and accordions instead of
long scrolling sections.

- **Look:** white pages with soft blue-tinted sections, Poppins throughout, light headings with one bold blue keyword
  ("Why **choose us?**"), rounded cards, pill buttons and pill tabs, FE blue `#1B78B3` and FE green `#239847`.
- **Global:** rotating investor-notice bar (pause and close buttons), header with Services and Investor Information dropdowns,
  "Log in" and "Open an account" pill buttons, compact light footer with all quick links and registrations.
- **Investor notices popup** (`src/components/layout/InvestorNotices.tsx`): the full "Attention investors" messages, the
  options-trading precautions and SEBI's "Samajh Se Investing Simple" open in an accessible dialog once per browser session,
  and again from the "Read investor notices" button in the footer.
- **3D:** brand-coloured voxel sculptures (FE logo in the hero orbit, candlesticks, shield, map pin), a milestone explorer on
  About whose blocks rebuild into each year, and a 3D phone that turns with the platform tabs on Home.

| Page | Sections |
| --- | --- |
| Home | Hero with rotating product word, trust badges and an orbit of the five ways to trade around the 3D logo; platform pill tabs with 3D phone; "Why choose us" bento with count-ups; 6 product cards; account-opening banner with charges; milestone strip; numbered FAQ |
| About | Hero; milestone explorer (3D); vision and mission; key managerial personnel; nine reasons and empanelments; registration details in tabs (broker & DP, memberships, IDs, KMP, APs) |
| Services | Hero; side-tab product explorer (all 6 services, options precautions, PMS explainer); platform cards; account opening tabs with charges; existing-client links |
| Investor information | Hero; quick-help cards; one tabbed hub: documents, complaint data, grievance redressal, investor charter, advisory & notices, KYC & bank accounts, freezing & e-voting, disclaimer |
| Contact | Hero with live office status; contact cards with copy buttons; enquiry form beside click-to-load map; escalation matrix cards |

Old section anchors still work: `/investor-information#advisory`, `#notices`, `#bank-accounts`, `/services#pms` and so on open
the matching tab (`src/components/ui/Tabs.tsx`). Without JavaScript every tab panel is shown in sequence.

All motion respects `prefers-reduced-motion`, and every auto-moving element (notice bar, hero orbit, milestone strip,
milestone tour) has a pause control.

The previous editorial version is archived in `.versions/v1-editorial-2026-10-27.tar.gz` (excluded from deploys).

## Pages

Every page of fesecurities.in has a counterpart here, in the same design (36 pages; the registry is `src/lib/pages.ts`).

Removed at the client’s request (29 November 2026): Invest Globally and Automated Trading (pages, menu items, cards, links and
the contact topic; `/services/global`, `/services/algo` and `/invest-globally` redirect to `/services`), the About page section
“Started by two chartered accountants”, and the 2020 and 2021 milestones.

| Group | Routes |
| --- | --- |
| Main | `/`, `/about`, `/services`, `/investor-information`, `/contact` |
| Products | `/services/equities`, `/services/derivatives`, `/services/ipo`, `/services/sgb`, `/services/depository` |
| PMS | `/pms`, `/pms/disclosure-documents`, `/pms/investor-charter` (Annexure A), `/pms/investor-complaints` (Annexure B), `/pms/accredited-investors` (Annexure D), `/pms/fee-calculator` |
| Accounts | `/open-account` (online + offline procedure, charges, call-back form), `/start-investing`, `/client-bank-accounts`, `/kyc-validation` |
| Investors | `/investor-charter` (stock broker + DP), `/investor-complaints`, `/grievance-redressal`, `/sebi-scores`, `/advisory`, `/notices`, `/links` |
| Company | `/feedback`, `/news`, `/news/important-client-information`, `/news/margin-collection-guidelines` |
| Legal | `/disclaimer`, `/disclosure`, `/privacy-policy`, `/terms-of-use`, `/website-policy` |

Each page has its own block sculpture in the header (`src/components/three/voxels.ts` presets), a sticky section
sub-navigation, scroll-revealed content and “keep exploring” cards. Long legal texts use a document layout with a sticky
table of contents and a reading-progress ring (`src/components/content/`).

**PMS fee calculator** (`src/components/pms/FeeCalculator.tsx`): an interactive version of the official
`Fee-Calculator.xlsx` (SEBI’s generic illustration format). It implements the published rows i–x exactly, starts from the
file’s own assumptions (Rs. 50,00,000; 1% / 0.5% / 0.2%; scenario +20, +50, 0, −20, +45), and links the Excel file. The
published spreadsheet’s cached results show 0 and #DIV/0! because its cell references are off, so the web version computes
from the formulas as labelled.

**Old addresses:** `next.config.ts` permanently redirects the official site’s URLs (e.g. `/about-us`, `/products`,
`/portfolio-management-services-pms/fee-calculator`, `/privacy-policy-2`) to the new routes.

Content not reproduced: the official `/services/` and `/news-publications/` pages are empty, and `/privacy-policy/` is
leftover theme placeholder text (the real policy is `/privacy-policy-2/`).

## Where content lives

All business information is centralised and typed. Edit these files rather than page markup:

- `src/lib/site.ts`: company facts, registrations, contacts, KMP, escalation matrix, bank accounts, links, footer links
- `src/lib/services.ts`: products and services, PMS explainer, account-opening procedure and charges
- `src/lib/investor.ts`: documents library, monthly complaint reports, advisory, notices, KYC process, complaint procedure, SCORES, news
- `src/lib/content/`: legal texts (`legal.ts`), investor charter (`charter.ts`), PMS content and fee formulas (`pms.ts`)
- `src/lib/pages.ts`: every page’s title, short description, icon and group (menus, footer, sitemap, related links)

Every value was taken from the live site (crawled 19 November 2026). PDFs, forms and the Excel calculator still link to their
existing files on fesecurities.in.

Brand assets in `public/brand/`: the original logo, a transparent version, and `fe-wordmark.png` (the official
"SECURITIES PVT LTD / Financial Market Specialists" lettering, cropped for the horizontal header lockup).

## Accessibility widget

The EnableStack accessibility widget ([EnableUser-Suryanshu/enablestack-widget](https://github.com/EnableUser-Suryanshu/enablestack-widget))
is loaded in `src/app/layout.tsx` from jsDelivr, pinned to `v2.3.1`, with FE blue as its colour and the button on the right.
To upgrade, change the tag in `ENABLESTACK_SRC`. “Report an Issue” is not configured, so the widget sends nothing anywhere.

## Contact form

`POST /api/contact` validates with the same zod schema as the client (`src/lib/contact-schema.ts`), rate-limits per IP and has a
honeypot. Delivery:

The same form serves the contact page, the account-opening call-back request (with products of interest, as on the official
“Open an Account” form) and the feedback page.

- **SMTP configured** (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, see `.env.example`): emailed to `CONTACT_TO_EMAIL`
  (default `fes@fesecurities.in`).
- **Not configured**: appended to `.data/inquiries.jsonl` locally (git-ignored); on Vercel the API returns 503 with the
  office email and phone numbers, so configure SMTP in the Vercel project before relying on the form.

## Architecture notes

- 3D (`src/components/three/`): `voxels.ts` defines the shapes, `VoxelScene.tsx` renders them as one instanced mesh with
  per-block intro, morph and cursor physics, `PhoneScene.tsx` draws the phone. Scenes load client-side only, pause offscreen,
  cap device pixel ratio, and fall back to the static SVG logo when WebGL is unavailable or fails (`LazyScenes.tsx`).
- Motion (`src/components/motion/`): `PageAnimations.tsx` drives declarative `data-*` effects with IntersectionObserver and
  GSAP ScrollTrigger; `SmoothScroll.tsx` (Lenis, also lands on `#anchors` after hydration), `Preloader.tsx`, `Magnetic.tsx`,
  `SplitText.tsx`, `MotionToggle.tsx`; the page curtain lives in `src/app/template.tsx`. Home sections are in
  `src/components/home/`, shared UI (tabs, headings, buttons, icons) in `src/components/ui/`.
- Cache Components is enabled, so pages prerender as static HTML. Avoid `Date.now()` / `Math.random()` in server components
  (see the cached `CopyrightYear` in `Footer.tsx`).
- SEO: per-page metadata, Open Graph image, sitemap, robots and `FinancialService` JSON-LD (`src/lib/seo.ts`).
- Fonts (Poppins, IBM Plex Mono) are self-hosted from `@fontsource` packages through `next/font/local`;
  the Google font loader in this Next.js version failed to resolve font files with a fresh cache.
- Dev tip: if CSS changes in `globals.css` do not show up in `npm run dev`, stop the server, delete `.next` and start it again
  (the Tailwind loader in this Next.js version occasionally serves a stale stylesheet in development; production builds are fine).

## Items to confirm with FE Securities

- CDSL DP start year: the Products page says 2016 (matching registration `IN-DP-273-2016`), the Depository Services page says
  2006. The new site uses 2016 on the About timeline.
- "28 years of experience" on the live site is out of date; the new site uses "since 1995" and "three decades".
- The "100% track record of no complaints since inception" claim is reproduced from the live About page. Confirm it is still
  accurate before publishing.
