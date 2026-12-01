# Pralcka Website — Sitemap and Information Architecture

**Project:** Pralcka Machinery Manufacturing Pvt. Ltd. website redesign
**Version:** 1.0 (pre-launch)
**Last updated:** 26 November 2026

---

## 1. Principles

The architecture is built around three buyer questions:

1. **What am I trying to produce?** → Solutions and Industries
2. **Which machine does it?** → Products and Compare
3. **Can this company build and support it?** → Capabilities, Projects, About, Resources

Every page has one primary conversion route (request a quotation / consultation) and a secondary route appropriate to its intent (brochure, service, spares, dealer, careers). Navigation depth is capped at two clicks from the homepage for any product or solution.

---

## 2. Primary navigation

| Label | Route | Behaviour |
|---|---|---|
| Home | `/` | Direct link |
| Solutions | `/solutions` | Mega menu: 9 solution pages + “All solutions” |
| Products | `/products` | Mega menu: 6 product families, 15 machines, Compare |
| Industries | `/industries` | Dropdown: 5 industry pages |
| Capabilities | `/capabilities` | Dropdown: 8 capability pages |
| Projects | `/projects` | Direct link |
| About | `/about` | Direct link |
| Resources | `/resources` | Direct link |
| Contact | `/contact` | Direct link |
| Request a Quote | `/contact?type=sales` | Persistent top-right CTA |

**Utility bar (desktop):** location, manufacturing heritage, phone, sales email, dealer enquiries.

**Mobile action bar (sticky):** Call · WhatsApp · Products · Get Quote.

---

## 3. Route map

### 3.1 Core pages

| Route | Template | Purpose | Primary CTA |
|---|---|---|---|
| `/` | Homepage | Positioning, solution finder, range, proof, conversion | Request a tailored solution |
| `/solutions` | Solution index | Outcome-led entry point | Discuss your requirement |
| `/solutions/:slug` | Solution detail | Problem → approach → process → equipment → proof | Discuss this solution |
| `/products` | Catalogue | Filterable range by family, stage, mobility, capacity | Request guidance |
| `/products/:slug` | Product detail | Specification, features, maintenance, spares, FAQs | Request a quotation |
| `/compare` | Comparison tool | Side-by-side specification comparison (max 3) | Discuss the shortlist |
| `/industries` | Industry index | Sector entry point | Discuss your application |
| `/industries/:slug` | Industry detail | Sector challenges → equipment → approach → proof | Discuss this application |
| `/capabilities` | Capability index | Manufacturing and support credibility | Talk to our team |
| `/capabilities/:slug` | Capability detail | What is done, how it is controlled, what to ask for | Contextual CTA |
| `/projects` | Project index | Installation profiles with approval status | Discuss a similar project |
| `/about` | About | Company story, timeline, principles, works | Request a consultation |
| `/resources` | Resource library | Brochures, guides, field notes, FAQs | Request a document |
| `/diagrams` | Technical library | Consolidated machine and process diagrams | Request a drawing |
| `/contact` | Contact | Five enquiry journeys, direct lines, map | Submit enquiry |
| `/privacy` | Privacy notice | Data handling (draft, legal review required) | Email privacy |
| `*` | 404 | Recovery page | Browse products |

### 3.2 Solution pages (9)

| # | Route | Name |
|---|---|---|
| 01 | `/solutions/primary-crushing` | Primary crushing |
| 02 | `/solutions/secondary-tertiary-crushing` | Secondary and tertiary crushing |
| 03 | `/solutions/aggregate-production` | Aggregate production |
| 04 | `/solutions/manufactured-sand` | Manufactured sand (M-Sand) |
| 05 | `/solutions/sand-washing-fines-recovery` | Sand washing and fines recovery |
| 06 | `/solutions/screening-classification` | Screening and classification |
| 07 | `/solutions/mobile-crushing-plants` | Mobile crushing plants |
| 08 | `/solutions/turnkey-crushing-plants` | Turnkey crushing and screening plants |
| 09 | `/solutions/c-and-d-recycling` | Construction and demolition waste recycling |

### 3.3 Product pages (15)

**Track Series**

| # | Route | Name |
|---|---|---|
| 01 | `/products/track-jaw-prime` | Track Jaw Prime |
| 02 | `/products/track-cone-prime` | Track Cone Prime |
| 03 | `/products/track-vsi-prime` | Track VSI Prime |

**Wheeled Series**

| # | Route | Name |
|---|---|---|
| 04 | `/products/wheeled-jaw-smart` | Wheeled Jaw Smart |
| 05 | `/products/wheeled-cone-smart` | Wheeled Cone Smart |
| 06 | `/products/wheeled-vsi-smart` | Wheeled VSI Smart |

**Crushers**

| # | Route | Name |
|---|---|---|
| 07 | `/products/jaw-crusher` | Jaw Crusher |
| 08 | `/products/ht-cone-crusher` | HT Cone Crusher |
| 09 | `/products/gt-cone-crusher` | GT Cone Crusher |
| 10 | `/products/vsi` | VSI |

**Washing**

| # | Route | Name |
|---|---|---|
| 11 | `/products/finewash` | Finewash |
| 12 | `/products/sandrop` | Sandrop |

**Screening**

| # | Route | Name |
|---|---|---|
| 13 | `/products/vibrating-screen` | Vibrating Screen |

**Feeders**

| # | Route | Name |
|---|---|---|
| 14 | `/products/grizzly-vibro-feeder` | Grizzly Vibro Feeder |
| 15 | `/products/vibro-feeder` | Vibro Feeder |

### 3.4 Industry pages (5)

| # | Route | Name |
|---|---|---|
| 01 | `/industries/quarries-aggregates` | Quarries and aggregates |
| 02 | `/industries/mining` | Mining |
| 03 | `/industries/construction-demolition` | Construction and demolition |
| 04 | `/industries/infrastructure` | Infrastructure |
| 05 | `/industries/m-sand-production` | M-Sand production |

### 3.5 Capability pages (8)

| # | Route | Name |
|---|---|---|
| 01 | `/capabilities/manufacturing-facilities` | Manufacturing facilities |
| 02 | `/capabilities/rnd-engineering` | R&D and engineering |
| 03 | `/capabilities/quality-assurance` | Quality assurance |
| 04 | `/capabilities/turnkey-plants` | Turnkey plants |
| 05 | `/capabilities/installation-commissioning` | Installation and commissioning |
| 06 | `/capabilities/spare-parts` | Spare parts |
| 07 | `/capabilities/service-maintenance` | Service and maintenance |
| 08 | `/capabilities/dealer-partner-network` | Dealer and partner network |

### 3.6 Contact journeys

All contact journeys use `/contact?type=…`:

| Type | Route | Audience | Form fields |
|---|---|---|---|
| Sales | `/contact?type=sales` | New equipment and plant buyers | Material, capacity, output, stage, product, mobility, timeline, message, attachment |
| Service | `/contact?type=service` | Installed-base operators | Machine, serial, support type, message, photo/log |
| Spares | `/contact?type=spares` | Maintenance and stores | Machine, serial, part, quantity, urgency |
| Dealer | `/contact?type=dealer` | Distributors and representatives | Company, territory, current business, message |
| Careers | `/contact?type=careers` | Job applicants | Function, experience, cover note, resume |

Contextual prefill is supported through query parameters: `product`, `interest`, `machine`, `material`, `capacity`, `stage`, `mobility`, `output`, `location`, `start`, `request`.

---

## 4. Navigation model

### 4.1 Desktop

- Utility bar: location, heritage, phone, email, dealer link.
- Sticky primary bar: logo, nine nav items, WhatsApp icon, Request a Quote.
- Solutions, Products, Industries and Capabilities open mega menus on hover/focus/click.
- Products mega menu groups by family and includes All products and Compare.
- Menus close on route change, outside pointer-down and Escape.

### 4.2 Mobile

- Logo, quote CTA (hidden below `sm`), menu button.
- Full-height drawer with accordion groups for Solutions, Products, Industries and Capabilities.
- Sticky bottom action bar: Call, WhatsApp, Products, Get Quote.
- Action bar is hidden on `/contact` to avoid competing with the form.

### 4.3 Footer

- Company summary and direct contact details.
- Products (family filters), Solutions (first six), Company links.
- “Start here” conversion block.
- Privacy, dealer enquiries, back to top.
- Verification disclaimer.

---

## 5. Cross-linking rules

| From | To | Rule |
|---|---|---|
| Homepage | Solutions, Products, Capabilities, Projects, Resources, Contact | Section-level CTAs |
| Solution detail | Equipment product pages, related solutions, projects, contact with `interest` | Every equipment item links to its product |
| Product detail | Related products, compare, contact with `product`, spares with `machine` | Related slugs defined in product data |
| Industry detail | Equipment product pages, projects, contact with `interest` | Equipment list from industry data |
| Capability detail | Related capabilities, contextual contact route | Spares/service/dealer routes where relevant |
| Project profile | Machine/product pages via copy, contact | Profiles use anchors (`/projects#id`) |
| Resource card | Contact with `interest` for documents; article anchor for field notes | No dead PDF links |
| Compare | Product pages, catalogue, contact | Persistent compare tray on product pages |

---

## 6. URL and SEO conventions

- Lowercase, hyphenated slugs.
- No dates or version numbers in public URLs.
- Product URLs remain stable if names change; use redirects.
- Canonical host: `https://www.pralcka.com` (verify).
- One canonical URL per page; query parameters used for filters and contact type are not canonicalised as separate pages.
- `/privacy` and `/404` set `noindex,follow`.
- Product, solution, industry and capability detail pages include breadcrumb schema.
- Product pages include Product schema; homepage and resources include FAQ schema.
- Sitemap and robots.txt to be generated at deployment (see `05-seo-metadata.md`).

---

## 7. Redirects and legacy URLs

Before launch, map the existing site’s URLs to the new routes. Recommended redirect rules:

| Legacy pattern | New destination |
|---|---|
| `/products` or `/product-range` | `/products` |
| `/jaw-crusher` | `/products/jaw-crusher` |
| `/cone-crusher` | `/products/ht-cone-crusher` |
| `/vsi` | `/products/vsi` |
| `/sand-washing` | `/products/finewash` |
| `/vibrating-screen` | `/products/vibrating-screen` |
| `/about-us` | `/about` |
| `/contact-us` | `/contact` |
| `/downloads` | `/resources` |

Use 301 redirects, preserve query strings where meaningful, and re-crawl after launch.

---

## 8. Content ownership

| Area | Owner | Approval |
|---|---|---|
| Product specifications | Engineering | Required before publication |
| Capability claims | Operations / QA | Required |
| Project profiles and outcomes | Sales + customer | Written customer approval |
| Testimonials | Sales + customer | Written approval |
| Contact details and hours | Administration | Required |
| Privacy notice | Legal | Required |
| Photography | Marketing | Required, with usage rights |
| SEO metadata | Marketing | Review at launch |
