# SEO Metadata and Technical SEO Plan

**Domain:** `https://www.pralcka.com` (verify canonical host)
**Implementation:** React 18 + Vite SPA. Metadata is set client-side by `src/lib/useSeo.js` and must be mirrored by prerendering or SSR before launch.

---

## 1. Title and description rules

- **Title pattern:** `{Primary topic} — {Qualifier} | Pralcka`
- Keep titles under ~60 characters where possible; allow up to 70 for product names.
- Front-load the machine or outcome, not the brand.
- **Description:** 140–160 characters, specific, with a capability and a location cue where natural.
- One `h1` per page. The `h1` is the page’s primary topic, not the brand slogan.
- Avoid duplicate titles across products and solutions.
- Do not use “best”, “No. 1”, “world-class” or unverifiable superlatives.
- Mark unverified specifications in body copy; do not put unverified figures in meta descriptions unless they are clearly indicative.

---

## 2. Core page metadata

| Route | Title | Description | Robots |
|---|---|---|---|
| `/` | Pralcka Machinery — Engineered Crushing Solutions for Reliable Productivity | Pralcka manufactures track-mounted, wheeled and stationary crushers, screens, washers and feeders in Madurai, India. Complete crushing and screening plant solutions backed by in-house manufacturing and service support. | index,follow |
| `/solutions` | Crushing Solutions by Outcome — Plants and Circuits \| Pralcka | Nine crushing, screening, sand and washing solutions engineered around the outcome: primary reduction, aggregate production, M-Sand, fines recovery, mobile plants and turnkey delivery. | index,follow |
| `/products` | Products — Crushers, Screens, Washers and Feeders \| Pralcka | Explore Pralcka track-mounted, wheeled and stationary crushers, sand washing systems, vibrating screens and feeders. Filter by stage, mobility and capacity. | index,follow |
| `/compare` | Compare Crushers and Screens Side by Side \| Pralcka | Compare Pralcka machines side by side: family, mobility, process stage and technical specifications. Select up to three machines to compare. | index,follow |
| `/industries` | Industries — Quarrying, Mining, C&D, Infrastructure, M-Sand \| Pralcka | Crushing, screening and washing equipment for quarries, mining, construction and demolition, infrastructure and manufactured sand production. Engineered by Pralcka. | index,follow |
| `/capabilities` | Capabilities — Manufacturing, Engineering, Service and Support \| Pralcka | Pralcka capabilities: in-house fabrication and CNC machining, application engineering, quality assurance, turnkey plants, installation, spare parts, service and dealer support. | index,follow |
| `/projects` | Projects and Installation Profiles \| Pralcka | Pralcka installation profiles: tracked primary crushing, M-Sand circuits, turnkey aggregate plants, C&D recycling and screening upgrades. Published with customer approval. | index,follow |
| `/about` | About Pralcka — Crushing Equipment Manufactured in Madurai | Pralcka Machinery Manufacturing Pvt. Ltd. engineers and manufactures crushers, screens, washers and feeders in Madurai, India. Manufacturing heritage since 1985; incorporated in 2009. | index,follow |
| `/resources` | Resources — Brochures, Guides, Field Notes and FAQs \| Pralcka | Pralcka technical resources: range brochures, selection guides, plant handbook, field notes on throughput and mobility, and equipment FAQs. Request current documents. | index,follow |
| `/diagrams` | Machine Diagrams — Technical Library \| Pralcka | Illustrative Pralcka machine diagrams for jaw, cone and VSI crushers, screens, washers and feeders, consolidated in one technical library. Request current drawings. | index,follow |
| `/contact` | Contact Pralcka — Sales, Service, Spares, Dealers and Careers | Contact Pralcka Machinery Manufacturing in Madurai. Routes for sales and plant enquiries, service requests, spare parts, dealer partnerships and careers. | index,follow |
| `/privacy` | Privacy Notice | How Pralcka Machinery Manufacturing handles personal data submitted through website enquiries, service requests, spare-parts enquiries, dealer applications and careers applications. | noindex,follow |
| `/404` | Page not found | The page you requested could not be found. Browse Pralcka solutions, products and capabilities. | noindex,follow |

---

## 3. Product metadata (15 pages)

| Route | Title | Description |
|---|---|---|
| `/products/track-jaw-prime` | Track Jaw Prime — Track-Mounted Primary Jaw Crusher \| Pralcka | Track-mounted primary jaw crusher with integrated grizzly feeder, 900 × 600 mm feed opening and 120–250 TPH capacity. Built by Pralcka in Madurai, India. |
| `/products/track-cone-prime` | Track Cone Prime — Track-Mounted Cone Crusher \| Pralcka | Track-mounted secondary and tertiary cone crusher with hydraulic setting, cavity options and 140–280 TPH capacity. Engineered by Pralcka, Madurai. |
| `/products/track-vsi-prime` | Track VSI Prime — Track-Mounted Sand Making Unit \| Pralcka | Track-mounted VSI for tertiary shaping and M-Sand production. Variable rotor speed, rock-on-rock or rock-on-anvil configuration, 120–220 TPH. |
| `/products/wheeled-jaw-smart` | Wheeled Jaw Smart — Portable Primary Jaw Plant \| Pralcka | Wheeled primary jaw crushing plant with 750 × 500 mm feed opening, 90–180 TPH capacity and electric drive. Towable, fast to set up, built by Pralcka. |
| `/products/wheeled-cone-smart` | Wheeled Cone Smart — Portable Cone Crushing Plant \| Pralcka | Wheeled secondary and tertiary cone crushing plant with hydraulic setting, 100–200 TPH capacity and integrated lubrication. Portable plant by Pralcka. |
| `/products/wheeled-vsi-smart` | Wheeled VSI Smart — Portable Sand Making Plant \| Pralcka | Wheeled VSI plant for tertiary shaping and manufactured sand, with variable rotor speed, 80–160 TPH capacity and transportable chassis. By Pralcka. |
| `/products/jaw-crusher` | Jaw Crusher — Stationary Primary Crushing Equipment \| Pralcka | Heavy-duty single-toggle jaw crushers for stationary primary crushing. Feed openings up to 900 × 600 mm and capacities of 60–350 TPH. Made in India by Pralcka. |
| `/products/ht-cone-crusher` | HT Cone Crusher — Stationary Secondary Cone Crusher \| Pralcka | Heavy-duty secondary cone crusher with hydraulic setting and 120–350 TPH capacity for stationary aggregate and mining plants. Engineered by Pralcka. |
| `/products/gt-cone-crusher` | GT Cone Crusher — Stationary Tertiary Cone Crusher \| Pralcka | Tertiary cone crusher for fine aggregate and M-Sand feed preparation. Hydraulic setting, fine cavities and 80–250 TPH capacity. Built by Pralcka, India. |
| `/products/vsi` | VSI — Stationary Sand Making and Shaping Machine \| Pralcka | Stationary vertical shaft impactor for M-Sand production and aggregate shaping. Rock-on-rock or rock-on-anvil, 50–300 TPH. Engineered by Pralcka, Madurai. |
| `/products/finewash` | Finewash — Sand Washing and Fines Recovery Plant \| Pralcka | Modular sand washing plant combining washing, classification, fines recovery and dewatering. 40–120 TPH feed capacity. Engineered by Pralcka, Madurai. |
| `/products/sandrop` | Sandrop — Compact M-Sand Classification and Dewatering \| Pralcka | Compact sand classification and dewatering unit for M-Sand production. Hydrocyclone classification, dewatering screen and 50–150 TPH capacity. By Pralcka. |
| `/products/vibrating-screen` | Vibrating Screen — Aggregate and Sand Screening \| Pralcka | Two-, three- and four-deck vibrating screens for aggregate and sand classification. 30–300 TPH, deck sizes up to 2.4 × 6.0 m. Built by Pralcka, India. |
| `/products/grizzly-vibro-feeder` | Grizzly Vibro Feeder — Primary Feeding and Scalping \| Pralcka | Heavy-duty grizzly vibrating feeder for primary crusher feed, with adjustable bar spacing and 200–700 TPH capacity. Manufactured by Pralcka, Madurai. |
| `/products/vibro-feeder` | Vibro Feeder — Controlled Plant Feeding \| Pralcka | Vibrating pan feeders for controlled transfer, surge-bin discharge and crusher feeding. 50–350 TPH capacity and VFD options. Made by Pralcka, India. |

---

## 4. Solution metadata (9 pages)

| Route | Title | Description |
|---|---|---|
| `/solutions/primary-crushing` | Primary Crushing Solutions — Jaw Crushers and Plants \| Pralcka | Primary crushing solutions for quarries and mines: stationary jaw crushers, track-mounted and wheeled primary plants with grizzly scalping. Engineered by Pralcka. |
| `/solutions/secondary-tertiary-crushing` | Secondary and Tertiary Crushing Solutions \| Pralcka | Cone and VSI circuits for secondary and tertiary crushing. Stable grading, better shape and controlled circulating load. Engineered by Pralcka, Madurai. |
| `/solutions/aggregate-production` | Aggregate Production Plants — Crushing and Screening \| Pralcka | Complete aggregate production plants configured around your product mix, from primary crushing to screened stockpiles. Turnkey design by Pralcka, India. |
| `/solutions/manufactured-sand` | M-Sand Plant Solutions — VSI, Classification and Washing \| Pralcka | Manufactured sand plants combining VSI shaping, screening, classification and dewatering. Build a consistent M-Sand product with Pralcka, Madurai. |
| `/solutions/sand-washing-fines-recovery` | Sand Washing and Fines Recovery Plants \| Pralcka | Sand washing, classification and fines recovery systems for M-Sand and natural sand. Controlled silt, higher yield and lower pond load. By Pralcka. |
| `/solutions/screening-classification` | Screening and Classification Solutions \| Pralcka | Vibrating screen solutions for aggregate and sand classification, sized around product cuts and circulating load. Screens and feeders by Pralcka, India. |
| `/solutions/mobile-crushing-plants` | Mobile Crushing Plants — Track and Wheeled \| Pralcka | Track-mounted and wheeled crushing plants for quarries, contracts and demolition sites. Primary, secondary and shaping configurations by Pralcka. |
| `/solutions/turnkey-crushing-plants` | Turnkey Crushing and Screening Plants \| Pralcka | Turnkey crushing and screening plant design, manufacturing, installation and commissioning from a single engineering team. Pralcka, Madurai, India. |
| `/solutions/c-and-d-recycling` | C&D Waste Recycling Crushing Plants \| Pralcka | Construction and demolition waste recycling plants with metal separation, scalping and dust control. Track and stationary configurations by Pralcka. |

---

## 5. Industry metadata (5 pages)

| Route | Title | Description |
|---|---|---|
| `/industries/quarries-aggregates` | Crushing Equipment for Quarries and Aggregates \| Pralcka | Jaw, cone and VSI crushing plus screening for hard-rock quarries. Reduce haul distance, protect throughput and hold aggregate grading. By Pralcka, India. |
| `/industries/mining` | Mining Crushers and Mineral Processing Equipment \| Pralcka | Jaw and cone crushers, feeders and screens for mining and mineral processing. Duty-matched equipment with wear-part and service support. By Pralcka. |
| `/industries/construction-demolition` | C&D Waste Recycling Equipment \| Pralcka | Mobile and stationary crushing plants for construction and demolition waste. Metal separation, dust control and reusable aggregate production. By Pralcka. |
| `/industries/infrastructure` | Crushing Plants for Infrastructure Projects \| Pralcka | Mobile and stationary crushing plants for road, rail and infrastructure projects. Match aggregate output to your programme with Pralcka equipment. |
| `/industries/m-sand-production` | M-Sand Plant Equipment and Solutions \| Pralcka | Manufactured sand plants with VSI shaping, screening, classification and dewatering. Hold grading and control fines with Pralcka, Madurai. |

---

## 6. Capability metadata (8 pages)

| Route | Title | Description |
|---|---|---|
| `/capabilities/manufacturing-facilities` | Manufacturing Facilities — In-House Fabrication and CNC \| Pralcka | Inside Pralcka’s Madurai manufacturing facility: steel fabrication, CNC machining, assembly and testing for crushers, screens, washers and feeders. |
| `/capabilities/rnd-engineering` | R&D and Engineering — Application-Led Crusher Design \| Pralcka | Pralcka engineering: application review, plant layout, design and wear-part development for crushing, screening and washing circuits. |
| `/capabilities/quality-assurance` | Quality Assurance in Crusher Manufacturing \| Pralcka | Stage-wise quality control across fabrication, machining, assembly and dispatch. Documented inspection for Pralcka crushers and plant equipment. |
| `/capabilities/turnkey-plants` | Turnkey Crushing and Screening Plants \| Pralcka | Turnkey plant capability from process design and equipment to installation and commissioning. One engineering team, one point of accountability. |
| `/capabilities/installation-commissioning` | Installation and Commissioning Support \| Pralcka | Installation, alignment, load testing and operator handover for crushing and screening plants. Commissioning support from Pralcka’s engineering team. |
| `/capabilities/spare-parts` | Crusher Spare Parts and Wear Parts \| Pralcka | Genuine spare parts for Pralcka crushers, screens, washers and feeders. Wear parts, critical spares and machine-based parts identification. |
| `/capabilities/service-maintenance` | Service and Maintenance for Crushing Equipment \| Pralcka | Field service, breakdown support and planned maintenance for Pralcka crushers, screens, washers and feeders. Protect uptime with a maintenance plan. |
| `/capabilities/dealer-partner-network` | Dealer and Distributor Partnerships \| Pralcka | Become a Pralcka dealer or distributor. Territory representation for crushing, screening and washing equipment with engineering and spares support. |

---

## 7. Structured data

| Page type | Schema | Implementation |
|---|---|---|
| All pages | BreadcrumbList | `breadcrumbSchema()` on detail pages; homepage and top-level pages use visible breadcrumbs where applicable |
| Product pages | Product + BreadcrumbList + FAQPage | `productSchema()`, `breadcrumbSchema()`, `faqSchema()` |
| Homepage | FAQPage | `faqSchema(homepageFaqs)` |
| Resources | ItemList + FAQPage | `itemListSchema()`, `faqSchema()` |
| Listing pages | ItemList | `itemListSchema()` |
| About | Organization + BreadcrumbList | `organizationSchema()` |
| Projects | ItemList | Profiles use anchor URLs |
| Compare | ItemList | Selected products |

**Organization schema** must be completed with verified logo, address, phone, email and social profiles before launch. Do not publish `sameAs` links until the profiles are live.

**Product schema** currently exposes indicative `additionalProperty` values. Engineering must sign off before these are treated as authoritative. Do not add `offers` or price data until pricing policy is agreed.

---

## 8. SPA rendering requirement

This build is a client-rendered React SPA. Search engines can execute JavaScript, but social scrapers and some crawlers do not. Before launch:

1. **Preferred:** prerender all public routes at build time (e.g. Vite SSR/prerender plugin or a static export) so each URL returns its own HTML with title, description, canonical, OG tags and JSON-LD.
2. **Alternative:** server-side render through a Node host.
3. Ensure the 404 route returns HTTP 404, not a 200 with a client-rendered error page.
4. Keep the canonical host consistent (`https://www.pralcka.com` or apex, not both).
5. Do not rely on `useSeo` alone for social previews.

---

## 9. Open Graph and social

For each page, mirror:

```html
<meta property="og:title" content="{title}" />
<meta property="og:description" content="{description}" />
<meta property="og:url" content="https://www.pralcka.com{path}" />
<meta property="og:type" content="website" />
<meta property="og:image" content="https://www.pralcka.com/og/{page}.jpg" />
<meta property="og:image:alt" content="{descriptive alt}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="{title}" />
<meta name="twitter:description" content="{description}" />
<meta name="twitter:image" content="https://www.pralcka.com/og/{page}.jpg" />
```

Recommended OG images (1200 × 630):

- Homepage: Track Jaw Prime in a quarry setting (approved photography).
- Product pages: machine hero shot with model name.
- Solution pages: plant overview (approved photography).
- Capability pages: factory/assembly image.
- Projects: approved site image.
- Diagrams: neutral brand card or link-preview crop of an illustrative drawing.

Until photography is approved, use a neutral brand card with the page title. Do not use stock images that imply a Pralcka installation.

---

## 10. Sitemap and robots

### `public/robots.txt`

```
User-agent: *
Allow: /
Disallow: /privacy
Disallow: /compare?
Sitemap: https://www.pralcka.com/sitemap.xml
```

### `public/sitemap.xml`

Include all indexable routes:

- `/`
- `/solutions` + 9 solution URLs
- `/products` + 15 product URLs
- `/compare`
- `/industries` + 5 industry URLs
- `/capabilities` + 8 capability URLs
- `/projects`
- `/about`
- `/resources`
- `/diagrams`
- `/contact`

Set `<lastmod>` from content changes, not build time. Exclude `/privacy` and the 404. Add `hreflang` only if an international version is launched.

---

## 11. Internal linking priorities

| Page | Priority links |
|---|---|
| Homepage | Solutions index, Products index, Capabilities, Projects, Resources, Contact |
| Product detail | Related products, compare, solution that uses the machine, spares, contact |
| Solution detail | Equipment product pages, related solutions, project profile, contact |
| Industry detail | Equipment product pages, relevant solution, project profile, contact |
| Capability detail | Related capabilities, contextual contact route |
| Resources | Product/solution pages referenced by the document, contact |
| Diagrams | Product detail pages, drawings request, contact |

Use descriptive anchor text (“Track Jaw Prime primary jaw crusher”), not “click here”.

---

## 12. Measurement plan

Track at minimum:

- Organic sessions by landing page.
- Product and solution page engagement.
- Solution finder starts and completions.
- Compare additions and compare page views.
- Enquiry form starts, validation failures, submissions and enquiry type.
- Brochure/document requests.
- Phone and WhatsApp clicks.
- Scroll depth on homepage and product pages.
- Core Web Vitals (LCP, INP, CLS) by template.

Recommended events:

```text
solution_finder_start
solution_finder_step (step)
solution_finder_complete
product_view (slug)
compare_add (slug)
compare_view
enquiry_start (type)
enquiry_validation_error (field)
enquiry_submit (type, reference)
brochure_request (slug)
phone_click (placement)
whatsapp_click (placement)
```

Do not send personal data in analytics events.

---

## 13. Pre-launch SEO checklist

- [ ] Canonical host decided and enforced.
- [ ] Every public route prerendered or SSR’d.
- [ ] Unique title and description on every page.
- [ ] One `h1` per page.
- [ ] Breadcrumb schema on all detail pages.
- [ ] Product schema validated; no unverified price/offer data.
- [ ] FAQ schema only where FAQs are visible on the page.
- [ ] OG images created and tested in social preview tools.
- [ ] `sitemap.xml` generated and submitted.
- [ ] `robots.txt` correct; staging blocked.
- [ ] 301 redirects mapped from legacy URLs.
- [ ] 404 returns HTTP 404.
- [ ] Image alt text reviewed.
- [ ] Internal links checked for 404s.
- [ ] Page speed tested on mobile.
- [ ] Analytics and Search Console verified.
- [ ] `[verify]` markers removed from public copy after sign-off.
