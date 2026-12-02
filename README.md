# Pralcka — Engineered Crushing Solutions

Website redesign for **Pralcka Machinery Manufacturing Pvt. Ltd.**, a crushing, screening, washing and feeding equipment manufacturer based in Madurai, India.

The site is a conversion-focused B2B experience built around three buyer questions:

1. What am I trying to produce? → **Solutions** and **Industries**
2. Which machine does it? → **Products** and **Compare**
3. Can this company build and support it? → **Capabilities**, **Projects**, **About**, **Resources**

> **Pre-launch status.** Contact details, specifications, project outcomes, testimonials and some capability claims are placeholders or marked `[verify]`. See [Content verification](#content-verification) before publishing.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | React 18 |
| Build tool | Vite 5 |
| Routing | React Router 6 |
| Styling | Tailwind CSS 3 |
| Icons | lucide-react |
| Data | Local JS modules in `src/data` |
| State | React hooks + `useSyncExternalStore` over `localStorage` |

No backend is required to run the front end. Forms post to a configurable endpoint and run in demo mode until one is supplied.

---

## Design system

The redesign follows an editorial, cinematic direction:

- **Palette:** cream paper (`#FFFEF6`), alternate cream (`#F8F4EA`), ink (`#101010`), muted ink greys, gold accents (`#DBA356` family). The original cyan is kept as a technical/diagram accent; red is reserved for validation and risk signals.
- **Type:** Instrument Sans for display and body copy at normal weight; Geist Mono for bracket labels, navigation, buttons and metadata. Both load from Google Fonts in `index.html`.
- **Layout:** dashed hairline rules and full-width section bands instead of boxed white cards; mono labels such as `[03 — Product range]`; oversized normal-weight headings.
- **Heroes:** every route opens with a full-viewport (`100svh`) video hero using `public/media/hero-plant.mp4`, with ink scrims, bracket labels and a scroll cue. Content is tuned so the fold stays one screen at 390×844, 768×1024, 1024×768, 1366×768 and larger.
- **Header:** fixed and transparent over the hero, then a cream bar after the hero scroll, with a full-width cream mega menu.
- **Buttons:** bracket-corner buttons with a rolling label and inline arrow; light variants are used on ink sections.
- **Motion:** Lenis smooth scroll, IntersectionObserver reveals and masks, line-up hero entries, marquee and light parallax. All motion respects `prefers-reduced-motion`.
- **Accessibility:** skip link, landmarks, one `h1` per route, visible focus, keyboard menus, labelled fields, and reduced-motion fallbacks.


---

## Quick start

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build
```

`npm run lint` is declared but ESLint is not yet installed or configured.

---

## Routes

| Route | Page |
|---|---|
| `/` | Homepage |
| `/solutions` | Solutions index |
| `/solutions/:slug` | 9 solution pages |
| `/products` | Filterable product catalogue |
| `/products/:slug` | 15 product pages |
| `/compare` | Side-by-side comparison (up to 3 machines) |
| `/industries` | Industries index |
| `/industries/:slug` | 5 industry pages |
| `/capabilities` | Capabilities index |
| `/capabilities/:slug` | 8 capability pages |
| `/projects` | Project and installation profiles |
| `/about` | Company story and timeline |
| `/resources` | Brochures, guides, field notes and FAQs |
| `/diagrams` | Consolidated machine and process diagram library |
| `/contact` | Sales, service, spares, dealer and careers journeys |
| `/privacy` | Privacy notice |
| `*` | Not found |

Contact journeys are selected with `?type=sales|service|spares|dealer|careers`.

---

## Project structure

```text
src/
  App.jsx                 Route map
  main.jsx                App entry + router
  index.css               Design tokens, base styles, component classes
  components/
    art/                  MachineArt — diagram library, used only by /diagrams
    cards/                Product, category, project, resource cards
    forms/                EnquiryForm and accessible field primitives
    layout/               Header, MobileMenu, Footer, MobileActionBar, Logo
    sections/             SolutionFinder, CompareTray
    ui/                   Button, Badge, PageHero, Accordion, SpecTable, etc.
  data/
    products/             15 products in four source modules
    solutions.js          9 solutions
    industries.js         5 industries
    capabilities.js       8 capabilities
    projects.js           Installation profiles
    resources.js          Brochures, articles, FAQs
    navigation.js         Header and footer navigation
    site.js               Company, contact and option data
  lib/
    stores.js             Compare and recently-viewed stores
    enquiry.js            Form transport and demo mode
    finder.js             Solution-finder scoring
    schema.js             JSON-LD builders
    useSeo.js             Client-side metadata
    utils.js              Small shared helpers
  pages/                  One component per route/template
public/
  media/                  Hero background video and poster (see docs/06-media.md)
docs/                     Strategy, copy, SEO, media and launch documentation
```

---

## Content model

Products, solutions, industries and capabilities are plain JavaScript objects. A product looks roughly like:

```js
{
  slug: 'track-jaw-prime',
  name: 'Track Jaw Prime',
  familyKey: 'track',
  summary: '…',
  features: [{ title, body }],
  specs: [{ label, value }],
  highlights: [{ label, value }],
  faqs: [{ q, a }],
  related: ['track-cone-prime'],
  seo: { title, description },
  finder: { stages, mobility, materials, outputs },
  art: 'trackJaw'
}
```

Add a product by creating an object in the relevant `src/data/products/*.js` module. Navigation, catalogue filters, comparison, the solution finder and related-product blocks pick it up automatically.

**Specification rule:** figures marked `*` or `[verify]` are indicative and must be signed off by engineering against the current data sheet before publication.

---

## Forms and CRM wiring

All public enquiries use `src/components/forms/EnquiryForm.jsx`.

Set the endpoint in `src/lib/enquiry.js`:

```js
export const ENQUIRY_ENDPOINT = 'https://your-api.example.com/enquiries'
```

The form sends `multipart/form-data` with:

- `enquiryType` — `sales`, `service`, `spares`, `dealer` or `careers`
- all non-empty field values
- `attachment` when a file is supplied (10 MB limit)

The endpoint must return JSON containing a `reference` string. Until `ENQUIRY_ENDPOINT` is set, submissions validate and return a reference in **demo mode** without sending data.

Recommended production additions:

- server-side validation and spam protection (rate limit, CAPTCHA or honeypot)
- CRM or email routing per enquiry type
- file-type and malware scanning
- privacy consent record retention

---

## SEO

`src/lib/useSeo.js` updates the title, description, canonical URL, Open Graph/Twitter tags and page-level JSON-LD on navigation. `src/lib/schema.js` builds Organization, Product, BreadcrumbList, FAQPage and ItemList payloads.

Because this is a client-rendered SPA, **metadata must be prerendered or server-rendered before launch**. Social scrapers and some crawlers do not execute JavaScript. Options:

- prerender each route at build time, or
- move to SSR, or
- generate static HTML shells per route with the correct head tags

See `docs/05-seo-metadata.md` for the full metadata map and technical SEO checklist.

---

## Accessibility

- Skip link, semantic landmarks and one `h1` per page
- Keyboard-operable menus, accordion, finder and comparison tray
- Visible focus styles and `prefers-reduced-motion` support
- Labelled form fields with `aria-invalid` and `aria-describedby`
- Decorative SVG art marked `aria-hidden`; meaningful art has a text alternative
- Testimonials are gated behind an `approved` flag

Run a manual keyboard pass and an automated audit (axe/Lighthouse) on every template before launch.

---

## Deployment

The build output is a static SPA in `dist/`. Any static host works (Netlify, Vercel, Cloudflare Pages, S3 + CDN, Nginx).

Requirements:

1. Serve `index.html` as the fallback for unknown paths so client-side routes resolve.
2. Set the canonical host and update `site.origin` in `src/data/site.js`.
3. Configure the form endpoint and any CRM integration.
4. Add the production domain to the hosting platform and enable HTTPS.

Example Nginx fallback:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

Example Netlify `_redirects`:

```text
/*  /index.html  200
```

Vercel uses the `vercel.json` committed at the repository root. It contains a single
catch-all rewrite; existing files (JS, CSS, images, the hero video) are still served
directly because Vercel checks the filesystem before applying rewrites.

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

No extra build settings are needed: Vercel detects Vite, runs `npm run build`, and
publishes `dist/`.

This repository is **not** configured for GitHub Pages. Publishing to Pages would also require a `base` path in `vite.config.js` and a SPA fallback (`404.html`).

---

## Content verification

Unverified material is marked `[verify]` or described as indicative. Before launch, confirm at minimum:

- postal address, PIN, phone numbers, WhatsApp number and email routing
- business hours and response-time commitments
- every capacity, dimension, weight and drive specification
- project capacities, outcomes and customer permissions
- testimonials and customer names/logos (written approval only)
- certifications, testing scope, stock policy and lead times
- photography rights and captions

The footer and relevant pages carry visible pre-launch notes until sign-off.

---

## Documentation

| Document | Contents |
|---|---|
| `docs/01-sitemap.md` | Information architecture and route map |
| `docs/02-wireframes.md` | Page-by-page wireframes and section intent |
| `docs/03-homepage-copy.md` | Full homepage copy deck |
| `docs/04-product-copy-track-jaw-prime-sandrop.md` | Product copy pattern and verification checklist |
| `docs/05-seo-metadata.md` | Titles, descriptions, schema and technical SEO |
| `docs/06-media.md` | Hero video, poster and media licensing |

---

## Ownership

Proprietary work product for Pralcka Machinery Manufacturing Pvt. Ltd. Do not publish customer names, quotations, photographs or technical claims without written approval.
