# Pralcka Website — Wireframes

**Version:** 1.0
**Last updated:** 26 November 2026

These wireframes describe the shipped React templates. They are intentionally structural: spacing, type scale and colour are defined by the design tokens in `06-component-library.md`, not by pixel-perfect mockups.

---

## 1. Global shell

### Desktop (≥1280px)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ UTILITY BAR  location · manufacturing since 1985      phone · email · dealer │
├──────────────────────────────────────────────────────────────────────────────┤
│ LOGO   Home Solutions Products Industries Capabilities Projects About …      │
│                                                    WhatsApp  [Request Quote]  │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│                              PAGE CONTENT                                    │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER  company + contact │ products │ solutions │ company │ start here      │
│         legal line · privacy · dealer · back to top · verification notice     │
└──────────────────────────────────────────────────────────────────────────────┘
```

- Header is sticky from the primary bar down.
- Mega menus are keyboard accessible; Escape closes; route change closes.
- Content max width: 1280px (`shell`), 20–40px side padding.
- Every route shows a full-screen Pralcka loader while the next page paints; the page is revealed after it fades.
- Every hero fills the remaining first viewport (`100svh` minus the header), plays the local `hero-plant.mp4` background behind brand scrims, and ends with a scroll cue. Sections below animate in on scroll where scroll-driven animations are supported.
- On fine-pointer devices the first fold draws a custom cursor (cyan dot plus trailing ring) that expands over links and buttons; it is not rendered for touch or reduced motion. Side panels in the hero are hidden below `lg` so the fold stays a single screen.

### Mobile (<1024px)

```
┌──────────────────────────────┐
│ LOGO                 [menu]  │
├──────────────────────────────┤
│                              │
│        PAGE CONTENT          │
│                              │
│                              │
├──────────────────────────────┤
│ FOOTER                       │
├──────────────────────────────┤
│ Call │ WhatsApp │ Products │ Quote │  ← sticky action bar
└──────────────────────────────┘
```

- Action bar hidden on `/contact`.
- Footer includes bottom padding equal to the action bar height.
- Mobile menu is a full-height drawer with accordion groups.

---

## 2. Homepage

```
┌────────────────────────────────────────────────────────────────────┐
│ HERO (dark)                                                        │
│  ● Madurai / Manufacturing since 1985                              │
│  H1 Engineered crushing solutions                                  │
│     for reliable productivity.                                     │
│  Intro paragraph                                                   │
│  [Request a tailored solution] [Explore products]                  │
│  ✓ Application engineering ✓ Spares and service ✓ Turnkey          │
│                                        ┌─────────────────────────┐ │
│                                        │ Track Jaw Prime         │ │
│                                        │   machine record panel│ │
│                                        │ feed opening│capacity│wt │ │
│                                        └─────────────────────────┘ │
├────────────────────────────────────────────────────────────────────┤
│ TRUST STRIP (dark)  1985 · 100% · CNC · 3 mobility · Turnkey · Parts│
├────────────────────────────────────────────────────────────────────┤
│ SOLUTION FINDER (paper)                                            │
│  Left: heading + 3 supporting points + link to solutions            │
│  Right: 3-step wizard card (material → process → site → results)   │
├────────────────────────────────────────────────────────────────────┤
│ PRODUCT CATEGORIES (white)                                         │
│  Heading + intro + [View all products]                             │
│  6 category cards (index, count, name, description, outcome)         │
│  footer row: “Not sure?” + compare link                            │
├────────────────────────────────────────────────────────────────────┤
│ WHY PRALCKA (dark)                                                 │
│  Left sticky: heading + intro + [Our capabilities]                 │
│  Right: 2×3 grid of six proof points with icons                    │
├────────────────────────────────────────────────────────────────────┤
│ FEATURED SOLUTIONS (paper)                                         │
│  Heading + [All solutions]                                         │
│  3 cards: eyebrow, title, copy, bullets, link                 │
├────────────────────────────────────────────────────────────────────┤
│ MANUFACTURING CREDIBILITY (white)                                  │
│  Left: 2×2 capability panels + verification note             │
│  Right: heading, intro, 4 checks, 1985 / 2009 / 15 stats, CTAs     │
├────────────────────────────────────────────────────────────────────┤
│ PROJECTS (clay)                                                    │
│  Heading + [All installation profiles]                             │
│  3 project cards with approval status                              │
│  Dark proof-standard panel                                         │
├────────────────────────────────────────────────────────────────────┤
│ RESOURCES (white)                                                  │
│  Heading + [All resources]                                         │
│  4 resource cards                                                  │
├────────────────────────────────────────────────────────────────────┤
│ FAQ (paper)                                                        │
│  Left: heading + link to more FAQs                                 │
│  Right: accordion (5 questions)                                    │
├────────────────────────────────────────────────────────────────────┤
│ FINAL CTA (dark)                                                   │
│  Heading + copy + [Request a consultation] [Call sales]            │
│  Direct-lines card                                                 │
└────────────────────────────────────────────────────────────────────┘
```

**Conversion intent:** the hero captures high-intent buyers; the finder captures researchers; category cards serve catalogue browsers; the final CTA catches readers who scrolled the full page.

**Mobile order:** identical. Hero machine-file panel follows the copy. Trust strip becomes a 2-column grid. Finder becomes a single-column wizard. Category cards stack. Why grid becomes one column. Featured solutions stack. Manufacturing panels stack before the copy. Project cards stack. FAQ remains below the heading.

---

## 3. Product catalogue (`/products`)

```
┌────────────────────────────────────────────────────────────────────┐
│ PAGE HERO (dark)                                                   │
│  breadcrumb · eyebrow · H1 · intro · meta · [Compare] [Guidance]   │
├────────────────────────────────────────────────────────────────────┤
│ STICKY FILTER BAR                                                  │
│  Family chips: All 15 │ Track 3 │ Wheeled 3 │ Crushers 4 │ …       │
│  Search ─────────────  Stage ▾  Mobility ▾  Capacity ▾  Sort ▾     │
├────────────────────────────────────────────────────────────────────┤
│ RESULT COUNT · CLEAR FILTERS                                       │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐                            │
│  │ product  │ │ product  │ │ product  │                            │
│  │ card     │ │ card     │ │ card     │                            │
│  └──────────┘ └──────────┘ └──────────┘                            │
│  …                                                                 │
│  Empty state: clear filters + ask an engineer                      │
│  Specification disclaimer                                          │
├────────────────────────────────────────────────────────────────────┤
│ RECENTLY VIEWED (if local history exists)                          │
├────────────────────────────────────────────────────────────────────┤
│ COMPARE TRAY (fixed, if selection exists)                          │
└────────────────────────────────────────────────────────────────────┘
```

**Filters:** family (URL `?family=`), search, stage, mobility, capacity band, sort. All client-side; no page reload. Active filter count is announced.

**Product card:** family badge, compare toggle, category, name, tagline, capacity or mobility, view link.

---

## 4. Product detail (`/products/:slug`)

```
┌────────────────────────────────────────────────────────────────────┐
│ PAGE HERO (dark, two columns)                                      │
│  breadcrumb · family · H1 · tagline · meta · CTAs                  │
│  Aside: machine record + 3 highlight figures + diagram link        │
├────────────────────────────────────────────────────────────────────┤
│ STICKY SECTION NAV: Overview · Specifications · Support · FAQs      │
├────────────────────────────────────────────────────────────────────┤
│ OVERVIEW (white, 7/5)                                              │
│  Left: “What it does”, description, summary, stage/mobility badges  │
│  Right: best-fit applications card + CTA                           │
├────────────────────────────────────────────────────────────────────┤
│ DESIGN DETAIL (paper)                                              │
│  6 feature panels in a 3×2 grid                                    │
├────────────────────────────────────────────────────────────────────┤
│ SPECIFICATIONS (white, 7/5)                                        │
│  Left: specification table + indicative badge + note               │
│  Right: brochure request card + “configuring a plant?” card        │
├────────────────────────────────────────────────────────────────────┤
│ MAINTENANCE & SPARES (paper)                                       │
│  Two cards: maintenance notes; spare-parts scope + request CTA     │
├────────────────────────────────────────────────────────────────────┤
│ FAQS (white, 5/7)                                                  │
│  Left: heading + “still deciding?” card                            │
│  Right: accordion                                                   │
├────────────────────────────────────────────────────────────────────┤
│ RELATED PRODUCTS                                                   │
├────────────────────────────────────────────────────────────────────┤
│ FINAL CTA + COMPARE TRAY                                           │
└────────────────────────────────────────────────────────────────────┘
```

**Data dependency:** name, family, category, mobility, stages, tagline, summary, description, bestFor, highlights, features, specs, maintenance, spares, related, brochure, FAQs, finder metadata, SEO.

**Trust handling:** specifications are labelled indicative; brochure is a request, not a dead download; spares require serial number confirmation.

---

## 5. Solution detail (`/solutions/:slug`)

```
┌────────────────────────────────────────────────────────────────────┐
│ HERO: breadcrumb · “Solution” · H1 · summary · meta · CTAs          │
│ Aside: none — process shown as a numbered step list              │
├────────────────────────────────────────────────────────────────────┤
│ THE PROBLEM (7/5)                                                  │
│  Left: heading + challenge copy                                    │
│  Right: “what we need to know” considerations + CTA                │
├────────────────────────────────────────────────────────────────────┤
│ THE APPROACH (5/7)                                                 │
│  Left: heading + “interfaces are part of the scope” card           │
│  Right: approach copy + 4–5 numbered steps                         │
├────────────────────────────────────────────────────────────────────┤
│ EQUIPMENT (white)                                                  │
│  Rows: index · badges · name · role · stage/mobility · link         │
├────────────────────────────────────────────────────────────────────┤
│ OUTCOMES + REFERENCE PROFILE (clay, 6/6)                           │
│  Left: 4 outcome checks                                            │
│  Right: project profile card with approval status, or pending card  │
├────────────────────────────────────────────────────────────────────┤
│ RELATED SOLUTIONS (3 cards)                                        │
├────────────────────────────────────────────────────────────────────┤
│ FINAL CTA                                                          │
└────────────────────────────────────────────────────────────────────┘
```

---

## 6. Industry detail (`/industries/:slug`)

```
┌────────────────────────────────────────────────────────────────────┐
│ HERO: breadcrumb · “Industry” · H1 · intro · meta · CTAs            │
│ Aside: sector file + typical feed/output facts                      │
├────────────────────────────────────────────────────────────────────┤
│ OPERATING REALITY (7/5)                                            │
│  Left: heading, short copy, “common failure points” list            │
│  Right: materials chips + benefits + CTA                           │
├────────────────────────────────────────────────────────────────────┤
│ EQUIPMENT (paper)                                                  │
│  3-column product card grid                                        │
├────────────────────────────────────────────────────────────────────┤
│ APPROACH + REFERENCE PROFILE (clay, 6/6)                           │
│  Left: 4-step approach                                             │
│  Right: project profile or pending-approval card                   │
├────────────────────────────────────────────────────────────────────┤
│ OTHER SECTORS (4 cards)                                            │
├────────────────────────────────────────────────────────────────────┤
│ FINAL CTA                                                          │
└────────────────────────────────────────────────────────────────────┘
```

---

## 7. Capability detail (`/capabilities/:slug`)

```
┌────────────────────────────────────────────────────────────────────┐
│ HERO: breadcrumb · “Capability” · H1 · summary · meta · CTAs        │
│ Aside: capability record with icon and location                    │
├────────────────────────────────────────────────────────────────────┤
│ HOW IT WORKS (7/5)                                                 │
│  Left: intro + 4 pillar panels (2×2)                               │
│  Right: “what this means for a buyer” proof list + CTA             │
│         media-note card                                            │
├────────────────────────────────────────────────────────────────────┤
│ RELATED CAPABILITIES (3 cards)                                     │
├────────────────────────────────────────────────────────────────────┤
│ FINAL CTA (contextual route: sales / service / spares / dealer)     │
└────────────────────────────────────────────────────────────────────┘
```

---

## 8. Projects (`/projects`)

```
┌────────────────────────────────────────────────────────────────────┐
│ HERO: H1, proof-led intro, meta, CTAs                              │
├────────────────────────────────────────────────────────────────────┤
│ PROOF STANDARD (dark panel): 4 criteria                            │
├────────────────────────────────────────────────────────────────────┤
│ PROJECT GRID: 6 cards with approval status and placeholder outcomes │
│ Disclaimer about pending approvals                                 │
├────────────────────────────────────────────────────────────────────┤
│ TESTIMONIAL SLOTS: 3 neutral proof records (approved=false)         │
│ “Are you a customer?” strip                                        │
├────────────────────────────────────────────────────────────────────┤
│ FINAL CTA                                                          │
└────────────────────────────────────────────────────────────────────┘
```

**Rule:** no invented customer names, logos or quotations. Unapproved testimonials render as a neutral “proof record”.

---

## 9. About (`/about`)

```
┌────────────────────────────────────────────────────────────────────┐
│ HERO: H1, intro, heritage/incorporated/works meta, CTAs            │
│ Aside: works and head-office panel + diagram link                  │
├────────────────────────────────────────────────────────────────────┤
│ WHO WE ARE (7/5)                                                   │
│  Left: three paragraphs                                            │
│  Right: at-a-glance stats + address card                           │
├────────────────────────────────────────────────────────────────────┤
│ MILESTONES (dark): 1985 · 1995 · 2009 · 2017                       │
│  Each card carries a verification note where required              │
├────────────────────────────────────────────────────────────────────┤
│ PRINCIPLES: 4 cards                                                │
│ WHAT WE MAKE + VISIT THE WORKS (7/5)                               │
├────────────────────────────────────────────────────────────────────┤
│ EXPLORE FURTHER: 3 capability links                                │
├────────────────────────────────────────────────────────────────────┤
│ FINAL CTA                                                          │
└────────────────────────────────────────────────────────────────────┘
```

---

## 10. Resources (`/resources`)

```
┌────────────────────────────────────────────────────────────────────┐
│ HERO: H1, intro, meta, CTAs                                        │
├────────────────────────────────────────────────────────────────────┤
│ STICKY FILTER BAR: All · Brochure · Handbook · Guide · Video · …   │
│                    search input                                    │
├────────────────────────────────────────────────────────────────────┤
│ RESULT COUNT + CLEAR                                               │
│ DOCUMENT GRID (3 columns)                                          │
├────────────────────────────────────────────────────────────────────┤
│ FIELD NOTES                                                        │
│  Long-form article cards with id anchors and “ask an engineer”     │
├────────────────────────────────────────────────────────────────────┤
│ EQUIPMENT FAQS (#crusher-faqs): heading + accordion                 │
├────────────────────────────────────────────────────────────────────┤
│ DOCUMENT REQUEST STRIP                                             │
├────────────────────────────────────────────────────────────────────┤
│ FINAL CTA                                                          │
└────────────────────────────────────────────────────────────────────┘
```

---

## 11. Contact (`/contact?type=…`)

```
┌────────────────────────────────────────────────────────────────────┐
│ HERO: H1, intro, meta, call/WhatsApp CTAs                          │
├────────────────────────────────────────────────────────────────────┤
│ TWO COLUMNS                                                        │
│  Left (4): route selector (5 cards), direct lines, verification     │
│  Right (8): enquiry form, 3 “what happens next” steps, response     │
├────────────────────────────────────────────────────────────────────┤
│ WORKS AND HEAD OFFICE (5/7)                                        │
│  Address, hours, email, WhatsApp, visit CTA │ map embed            │
├────────────────────────────────────────────────────────────────────┤
│ FINAL CTA                                                          │
└────────────────────────────────────────────────────────────────────┘
```

**Route selector behaviour:** updates `?type=` with `replace`, remounts the form, and changes the email/phone shown. Invalid `type` falls back to sales.

**Form structure:** three fieldsets — your details; requirement (type-specific); details and attachments. Includes inline errors, an error summary with focus, honeypot, consent, optional file upload, success state with reference.

---

## 12. Compare (`/compare`)

```
┌────────────────────────────────────────────────────────────────────┐
│ HERO: H1, intro, meta (selected / rows / differences), CTAs         │
├────────────────────────────────────────────────────────────────────┤
│ EMPTY STATE (0 products): scale icon, copy, [catalogue] [guidance]  │
│ OR                                                                 │
│ Toolbar: count · “add N more” · [ ] show differences only           │
│ Table: specification | product 1 | product 2 | product 3            │
│   Header cells: family, name, remove                                │
│   Rows: family, type, mobility, stage, then union of spec labels    │
│   Missing values: —                                                 │
│ Disclaimer + [Discuss the shortlist]                                │
│ Suggestions: add another machine                                    │
├────────────────────────────────────────────────────────────────────┤
│ DECISION STRIP: send shortlist with feed data                      │
└────────────────────────────────────────────────────────────────────┘
```

**Rules:** maximum three products; union of all specification labels; difference filter hides identical rows; one-product state still renders the table with a prompt.

---

## 13. Machine diagrams (`/diagrams`)

```
┌────────────────────────────────────────────────────────────────────┐
│ HERO: “Technical library” · H1 · intro · meta · [Request drawings]  │
├────────────────────────────────────────────────────────────────────┤
│ NOTICE STRIP: illustrative drawings — not for construction          │
├────────────────────────────────────────────────────────────────────┤
│ FAMILY GROUP 1..6 (alternating paper/white)                         │
│  family heading + drawing count                                     │
│  2-column figure grid, each:                                        │
│   drawing panel · badges · name · tagline · stages · specs link      │
├────────────────────────────────────────────────────────────────────┤
│ PROCESS DIAGRAMS (dark)                                             │
│  Left: plant stages schematic  │  Right: production flow schematic  │
│  Indicative-layout note                                             │
├────────────────────────────────────────────────────────────────────┤
│ FINAL CTA: request the controlled drawing for your project          │
└────────────────────────────────────────────────────────────────────┘
```

**Rule:** all `MachineArt` schematics and the horizontal `ProcessFlow` live on this page only. Content pages use text/spec panels and the vertical `StepList`. Each figure carries `id="diagram-{slug}"` so product, industry and capability pages can deep-link to it.

---

## 14. 404

```
┌────────────────────────────────────────────────────────────────────┐
│ COMPACT HERO: 404 · H1 · recovery copy · [Browse products] [Home]   │
├────────────────────────────────────────────────────────────────────┤
│ 4 quick links (solutions, products, industries, contact)            │
│ Catalogue prompt                                                    │
└────────────────────────────────────────────────────────────────────┘
```

---

## 15. Responsive behaviour summary

| Element | Desktop | Tablet | Mobile |
|---|---|---|---|
| Header nav | Full mega menu | Hamburger | Hamburger |
| Hero | 7/5 split | Copy only | Copy only (hero side panel hidden) |
| Trust strip | 6 columns | 3 columns | 2 columns |
| Finder | 5/7 split, sticky intro | Stacked | Single column |
| Product grid | 3 columns | 2 columns | 1 column |
| Diagram grid | 2 columns | 2 columns | 1 column |
| Detail pages | 7/5 or 5/7 | Stacked | Stacked |
| Compare table | Full width | Horizontal scroll | Horizontal scroll |
| Sticky bars | Compare tray only | Compare tray | Action bar + compare tray |
| Footer | 12-column grid | 2 columns | Stacked |

---

## 16. Accessibility notes by template

- One `h1` per page; section headings descend in order.
- Skip link targets `#main`.
- Mega menus use `aria-expanded`, `aria-controls`, Escape to close, and focus-visible states.
- Sticky section nav uses in-page anchors with `scroll-mt`.
- Accordions use `aria-expanded` and `aria-controls`; panels are hidden when closed.
- Form errors use `role="alert"`, a focusable summary, and `aria-describedby` on fields.
- Compare toggle uses `aria-pressed`; remove buttons have descriptive labels.
- Tables include a caption; row headers use `<th scope="row">`.
- Motion respects `prefers-reduced-motion`. The hero video pauses and the custom cursor is removed under reduced motion.
- The route loader announces “Loading page” through `role="status"`, locks background scroll while active, and is skipped instantly under reduced motion.
- Focus ring is a 2px brand-cyan outline with 3px offset.
