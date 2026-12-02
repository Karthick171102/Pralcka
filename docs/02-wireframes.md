# Pralcka Website — Wireframes

**Version:** 2.0
**Last updated:** 2 December 2026

These wireframes describe the shipped React templates. They are intentionally structural: spacing, type scale and colour come from the design tokens in `tailwind.config.js` and `src/index.css`, not from pixel-perfect mockups.

---

## 0. Design language (v2)

The site follows an editorial, cinematic system rather than a boxed corporate template.

| Token | Value | Use |
|---|---|---|
| Paper | `cream-50` `#FFFEF6` | Default page background |
| Alternate paper | `cream-100` `#F8F4EA` | Alternating sections, recessed bands |
| Ink | `ink-950` `#101010` | Type, dark media bands, primary buttons |
| Muted ink | `ink-400`–`ink-700` | Secondary copy, metadata, captions |
| Gold | `gold-500`–`gold-700` | Hover, active labels, small accents |
| Cyan | `brand-500` | Technical/diagram accent only |
| Signal | `signal-600` | Validation and risk signals only |

- **Type:** Instrument Sans (display and body) at normal weight, tight tracking and oversized scale; Geist Mono for bracket labels, navigation, buttons and metadata. No semibold display headings.
- **Labels:** `[01 — Section name]`, `[Pralcka / Madurai]`, `[verify]` in mono uppercase, usually with gold for the index.
- **Rules:** dashed hairline rules replace cards. Sections are separated by full-width dashed borders, never by floating white boxes or drop shadows.
- **Media:** full-bleed or wide-format frames with ink scrims; imagery sits inside the grid rather than in rounded cards.
- **Buttons:** bracket-corner buttons with a rolling two-line label and an arrow that stays inline with the text. Light variants are used on ink bands.
- **Motion:** Lenis smooth scrolling; IntersectionObserver reveal and mask reveals; line-up hero entries; marquee proof strip; light parallax on editorial media. All motion is disabled or reduced under `prefers-reduced-motion`.
- **Header:** fixed and transparent over the hero, then a cream bar with ink text and a dashed bottom border once the hero is passed. The mega menu is a full-width cream panel.
- **Hero:** every route opens with a `100svh` video hero. Content is sized so the fold is exactly one viewport at common phone, tablet and laptop sizes; the rest of the page begins on scroll.
- **Loader:** a cream full-screen loader with mono metadata and a thin ink progress rule while the next route paints.

---

## 1. Global shell

### Desktop (≥1280px)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ [PRALCKA]        Solutions Products Industries Capabilities …   Contact  [→] │  ← transparent over hero
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│                          FULL-VIEWPORT HERO (100svh)                         │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│  cream bar with dashed rule after the hero scroll                            │
├──────────────────────────────────────────────────────────────────────────────┤
│                              PAGE CONTENT                                    │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER  company + contact │ products │ solutions │ company │ start here      │
│         legal line · privacy · dealer · back to top · verification notice     │
└──────────────────────────────────────────────────────────────────────────────┘
```

- Header is fixed from the first paint. It is transparent with cream text over the hero and switches to `cream-50/95` with ink text and a dashed bottom border after roughly one viewport of scroll.
- Mega menus open as a full-width cream panel; keyboard accessible; Escape and outside pointer close them; route change closes them.
- Content max width: 1280px (`shell`), 20–40px side padding.
- Every route shows a cream full-screen loader while the next page paints; the page is revealed after it fades.
- Every hero fills exactly the first viewport (`100svh`), plays the local `hero-plant.mp4` background behind ink scrims, and ends with a scroll cue. No content from the next section is visible in the first fold.
- On fine-pointer devices the hero draws a custom cursor (gold dot plus trailing ring) that expands over links and buttons; it is not rendered for touch or reduced motion. Side panels in the hero are hidden below `lg` so the fold stays a single screen.

### Mobile (<1024px)

```
┌──────────────────────────────┐
│ LOGO                 [menu]  │
├──────────────────────────────┤
│                              │
│       FULL-VIEWPORT HERO     │
│                              │
├──────────────────────────────┤
│       PAGE CONTENT           │
├──────────────────────────────┤
│ FOOTER                       │
├──────────────────────────────┤
│ Call │ WhatsApp │ Products │ Quote │  ← sticky action bar
└──────────────────────────────┘
```

- Action bar hidden on `/contact`.
- Footer includes bottom padding equal to the action bar height.
- Mobile menu is a full-screen cream panel with accordion groups, a focus trap and Lenis paused while open.
- Hero copy, actions, meta rows and the scroll cue are compacted so the hero still measures one viewport at 390×844.


---

## 2. Homepage

```
┌────────────────────────────────────────────────────────────────────┐
│ HERO — FULL VIEWPORT, VIDEO, INK                                   │
│  [Pralcka / Madurai]                                  [Since 1985] │
│  [Engineered crushing & screening]                                 │
│  H1 Engineered / crushing for / reliable output.                   │
│  Intro paragraph                                                   │
│  [Request a quote →]  [Explore products]                           │
│  Right column: 15 machine lines · 3 mobility classes · turnkey     │
│  [Scroll to explore]                          address / footage    │
├────────────────────────────────────────────────────────────────────┤
│ PROOF MARQUEE (cream, dashed border)                               │
│  1985 · in-house fabrication · CNC · track / wheeled / static · …  │
├────────────────────────────────────────────────────────────────────┤
│ COMPANY STATEMENT (cream)                                          │
│  [01] oversized statement, supporting paragraph, proof figures     │
├────────────────────────────────────────────────────────────────────┤
│ SOLUTION FINDER (cream-100 band)                                   │
│  Left: [02 — Solution finder] heading + supporting points           │
│  Right: 3-step editor (material → process → site → results)         │
├────────────────────────────────────────────────────────────────────┤
│ PRODUCT FAMILIES (cream)                                           │
│  [03 — Product range] heading + [View all products]                │
│  6 editorial family cards: index, name, outcome, machine count     │
├────────────────────────────────────────────────────────────────────┤
│ FEATURED SOLUTIONS (cream)                                         │
│  [04 — Solutions] heading + [All solutions]                        │
│  3 numbered rows: index, wide machine art, title, summary, link    │
├────────────────────────────────────────────────────────────────────┤
│ WHY PRALCKA (cream)                                                │
│  [05 — Why Pralcka] left heading + right 2×3 proof grid            │
├────────────────────────────────────────────────────────────────────┤
│ MANUFACTURING (ink, full bleed)                                    │
│  [06 — Manufacturing] heading, 4 checks, 1985 / 2009 / 15 stats    │
│  Capability links + factory-visit CTA                              │
├────────────────────────────────────────────────────────────────────┤
│ PROJECTS (cream)                                                   │
│  [07 — Installations] heading + [All installation profiles]        │
│  3 dashed project rows with location, machine and approval status  │
│  Proof-standard note                                               │
├────────────────────────────────────────────────────────────────────┤
│ RESOURCES (cream-100 band)                                         │
│  [08 — Resources] heading + [All resources]                        │
│  4 editorial resource cards                                        │
├────────────────────────────────────────────────────────────────────┤
│ FAQ (cream)                                                        │
│  Left: heading + link to more FAQs                                 │
│  Right: accordion (5 questions)                                    │
├────────────────────────────────────────────────────────────────────┤
│ FINAL CTA (ink poster, full bleed)                                 │
│  H2 + copy + [Request a consultation] [Call sales]                 │
│  Poster image reused from the hero, ink scrim, no card             │
└────────────────────────────────────────────────────────────────────┘
```

**Conversion intent:** the hero captures high-intent buyers; the finder captures researchers; family cards serve catalogue browsers; the numbered solution rows connect outcomes to circuits; the final poster CTA catches readers who scrolled the full page.

**Mobile order:** identical, with hero stats hidden below `sm` so the fold still measures one viewport. The proof marquee stays single-line and scrolls. The finder becomes a single-column editor. Family and solution rows stack; the manufacturing stats become a compact two-column grid; project and resource rows stack; the FAQ keeps its heading above the accordion.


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
│ OVERVIEW (cream-50, 7/5)                                              │
│  Left: “What it does”, description, summary, stage/mobility badges  │
│  Right: best-fit applications card + CTA                           │
├────────────────────────────────────────────────────────────────────┤
│ DESIGN DETAIL (cream-100)                                              │
│  6 feature panels in a 3×2 grid                                    │
├────────────────────────────────────────────────────────────────────┤
│ SPECIFICATIONS (cream-50, 7/5)                                        │
│  Left: specification table + indicative badge + note               │
│  Right: brochure request card + “configuring a plant?” card        │
├────────────────────────────────────────────────────────────────────┤
│ MAINTENANCE & SPARES (cream-100)                                       │
│  Two cards: maintenance notes; spare-parts scope + request CTA     │
├────────────────────────────────────────────────────────────────────┤
│ FAQS (cream-50, 5/7)                                                  │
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
│ EQUIPMENT (cream-50)                                                  │
│  Rows: index · badges · name · role · stage/mobility · link         │
├────────────────────────────────────────────────────────────────────┤
│ OUTCOMES + REFERENCE PROFILE (cream-100, 6/6)                           │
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
│ EQUIPMENT (cream-100)                                                  │
│  3-column product card grid                                        │
├────────────────────────────────────────────────────────────────────┤
│ APPROACH + REFERENCE PROFILE (cream-100, 6/6)                           │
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
│ FAMILY GROUP 1..6 (alternating cream-50 / cream-100)                         │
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
