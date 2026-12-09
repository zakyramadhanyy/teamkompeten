# DESIGN.md — KOMPETEN Website

> Design system and implementation guide for the KOMPETEN website revamp (9 pages, per the BRD of 7 Dec 2026).
> Audience for this file: an AI coding agent or front-end developer building the site.
> Do **not** treat anything here as final copy; copy samples are illustrative and in Bahasa Indonesia, the site's primary language.

---

## 0. How to read this file

- **Source of the visual language:** one reference board, a fintech landing-page template ("Finexa"). The goal is to match its layout, type, colour, components and detail **as closely as possible**, then fill it with KOMPETEN's brand, content and audience.
- **Source of the brand logic:** *KOMPETEN — Brand Research & Website Strategy* (positioning, audiences, sitemap, CTAs). Nothing in this file changes that strategy.
- **Measurement method:** the reference is a scaled-down screenshot (each page column ≈ 350 px wide). Values were scaled up to a **1440 px desktop canvas** (factor ≈ 4.1) and rounded to an 4 px / 8 px grid.
- **Labels used throughout:**
  - **[R]** = read directly from the reference (high confidence).
  - **[E]** = estimate from visual analysis (nearest sensible value). Verify against the original template file if available.
  - **[K]** = KOMPETEN-specific decision (adaptation of the reference to the brand).

### Changes from the earlier strategy document (and why)

| Earlier recommendation | Now | Reason |
| --- | --- | --- |
| "Warm structure", warm off-white neutrals | Cool, airy white + sky-blue + lime | The client chose this reference and asked for maximum visual similarity. |
| Plus Jakarta Sans | **Inter** (sans) + **Instrument Serif Italic** (accent) | Closest match to the reference's type pairing. |
| Brand colour from the deck | Reference palette as default; deck colour swaps into `--color-accent` only if the deck requires it | The deck has not been shared yet (open question 3). |

What stays the same: B2B-first positioning, problem-first copy, the Mini OHC as front door, real Indonesian photography (no generic stock), one primary CTA per page, Careers as a quiet side path.

---

## 1. Brand Design Identity

### 1.1 Brand in one line

**KOMPETEN is the senior HR partner for growing Indonesian businesses** — "One Partner, Many Steps Forward". The site must feel like a calm, competent advisor: modern and precise, but human.

### 1.2 How the reference's character maps to KOMPETEN

| Reference trait [R] | What it signals | KOMPETEN meaning [K] |
| --- | --- | --- |
| Open blue sky + green field photography | Optimism, clarity, growth | "Many steps forward" — growth with a clear horizon |
| Clean white space, thin lines, quiet greys | Precision, trust | Professional, compliant, organized HR |
| Sans headline with an *italic serif* phrase | Modern + a human, editorial touch | Competent **and** human-centric |
| Floating UI cards around a hero device | A real product you can see | The Mini OHC result, Hire progress, Lab events: tangible proof of the service |
| One electric lime accent on near-black and white | Confidence, energy, focus | One clear next step (CTA) on every screen |
| Bracketed section labels `[ About ]` | Editorial, organized | Structured, step-by-step thinking |

### 1.3 Personality → visual rules

| Trait | Visual expression |
| --- | --- |
| Experienced | Strict grid, generous whitespace, restrained colour, large confident headlines |
| Warm | Real people photographed outdoors against sky, italic serif accents, soft radii |
| Straight-talking | Short headlines, two-tone statement paragraphs (key point in black, context in grey) |
| Practical | Every section ends in one visible action; numbered steps; real UI previews |
| Progressive | Glassy navbar, gradient-framed product cards, subtle motion |

### 1.4 Logo usage [K]

- Reference pattern [R]: a small **near-black square icon mark with rounded corners (6 px) and a lime glyph**, followed by the wordmark in Inter SemiBold.
- KOMPETEN: use the official logo from the deck. If the logo has a symbol, place it in the same 28 × 28 px rounded tile (lime on `#0B0B0F`, or as supplied). Wordmark "KOMPETEN" in its official form.
- The icon tile may appear **inline inside the large About statement** (as the reference does with its mark) — once per page at most.
- Minimum clear space: the height of the icon tile on all sides.

### 1.5 Signature elements (use consistently, never decorate beyond these)

1. Sky + field hero photograph inside a rounded container.
2. Bracketed italic section label: `[ Tentang Kompeten ]`.
3. Headline = sans + *italic serif* phrase.
4. Lime CTA with a `↗` arrow.
5. Blue-gradient "frame" around product/UI previews.
6. Lime-bordered floating stat card with a sparkline.
7. Dotted world map (adapted to an **Indonesia dot map** for coverage).

---

## 2. Design Principles

1. **Air first.** Whitespace is the primary design material. When in doubt, add space, not elements.
2. **One accent, one action.** Lime (`#D4F25A`) appears only on the primary CTA and a few highlight details per viewport. Never as a background for large areas.
3. **Show the service, not stock imagery.** Use real UI previews (Mini OHC report, Hire steps, Lab event card) and real people. No illustration packs, no 3D blobs, no handshake photos.
4. **Editorial contrast in type.** Sans for structure, italic serif for the human/emotional phrase. Maximum one serif phrase per headline.
5. **Two-tone statements.** In large statement paragraphs, the claim is `--text-primary`, the supporting part is `--text-muted`.
6. **Problem → proof → action.** Every section answers a business owner's question and ends with a next step.
7. **Calm motion.** Elements arrive softly (fade + small rise) and floating cards drift slowly. Nothing bounces, spins or flashes.
8. **Bahasa first, room for English.** Layouts must tolerate ~15–25% longer strings (Bahasa) without breaking.

---

## 3. Color Palette

All values are **[E]** unless marked; they were sampled visually and normalized. Keep the names as tokens; do not hard-code hex values in components.

### 3.1 Core tokens

| Token | HEX | Use |
| --- | --- | --- |
| `--color-ink` | `#0B0B0F` | Primary text, black buttons, dark cards, logo tile |
| `--color-ink-2` | `#1A1B20` | Hover state of black buttons, dark-card surfaces |
| `--color-text-primary` | `#111827` | Body headings on white |
| `--color-text-secondary` | `#4B5563` | Body copy, descriptions |
| `--color-text-muted` | `#9CA3AF` | Second tone in statement paragraphs, meta text, captions |
| `--color-text-inverse` | `#FFFFFF` | Text on photos, dark cards |
| `--color-bg` | `#FFFFFF` | Page background |
| `--color-surface` | `#F5F6F8` | Grey cards (bento, pricing secondary buttons, FAQ items) |
| `--color-surface-2` | `#EEF0F3` | Hover of grey surfaces, input backgrounds |
| `--color-border` | `#E6E8EC` | Card borders, dividers, table lines |
| `--color-border-strong` | `#D1D5DB` | Input borders, inactive tabs |

### 3.2 Accent (lime) [R colour family, E exact value]

| Token | HEX | Use |
| --- | --- | --- |
| `--color-accent` | `#D4F25A` | Primary CTA fill, "Most popular" badge, active highlight, sparkline stroke |
| `--color-accent-hover` | `#C6E83F` | Hover of primary CTA |
| `--color-accent-soft` | `#F1FBCB` | Tinted chip backgrounds, small highlights |
| `--color-accent-ink` | `#0B0B0F` | Text/icon colour on lime (never white on lime) |

### 3.3 Sky (brand atmosphere) [E]

| Token | HEX | Use |
| --- | --- | --- |
| `--color-sky-700` | `#1E6FD9` | Small text links on white, chart lines |
| `--color-sky-500` | `#3B8BEB` | Hero sky base (photo dominant tone), active states in UI previews |
| `--color-sky-300` | `#8EC2F7` | Gradient frames around product cards |
| `--color-sky-100` | `#DCEBFB` | Soft section washes, map dots |
| `--color-sky-50` | `#F2F7FD` | Very light background wash behind map / steps sections |

### 3.4 Gradients [E]

```css
/* Blue frame around UI preview cards ("Built for…", "Simple steps") */
--gradient-frame: linear-gradient(160deg, #A9D3FA 0%, #6FB0F2 45%, #3B8BEB 100%);

/* Soft top-to-bottom wash used behind the map / goals section */
--gradient-wash: linear-gradient(180deg, #FFFFFF 0%, #F2F7FD 55%, #FFFFFF 100%);

/* Readability overlay on hero photo (top fades slightly darker for nav + headline) */
--gradient-hero-overlay: linear-gradient(180deg, rgba(10,40,90,0.18) 0%, rgba(10,40,90,0.04) 45%, rgba(0,0,0,0) 70%);

/* Thin accent rule under section headings (lime → transparent) */
--gradient-rule: linear-gradient(90deg, #D4F25A 0%, rgba(212,242,90,0) 100%);
```

### 3.5 Status colours (Mini OHC + UI previews) [K]

Required by the BRD (SEHAT, PERLU PERHATIAN, RAWAN, KRITIS). Keep them **separate** from the lime accent.

| Token | HEX | Label |
| --- | --- | --- |
| `--status-healthy` | `#16A34A` (soft bg `#DCFCE7`) | SEHAT (80–100%) |
| `--status-attention` | `#EAB308` (soft bg `#FEF9C3`) | PERLU PERHATIAN (60–79%) |
| `--status-vulnerable` | `#F97316` (soft bg `#FFEDD5`) | RAWAN (40–59%) |
| `--status-critical` | `#DC2626` (soft bg `#FEE2E2`) | KRITIS (< 40%) |
| `--status-nodata` | `#9CA3AF` (soft bg `#F3F4F6`) | Not Enough Data |

### 3.6 Service tags [K]

The reference has no per-service colours. To avoid introducing a foreign style, services are told apart by **label and icon only**, all on `--color-surface` chips with `--color-ink` text. Do not create four service colours.

### 3.7 Contrast rules

- Body text on white: `--color-text-secondary` (#4B5563) passes WCAG AA (7.6:1).
- `--color-text-muted` (#9CA3AF) is for large text (≥ 24 px) and meta text only; never for body paragraphs.
- Text on hero photo: white only, over `--gradient-hero-overlay`; keep headline on the sky area, never over the field.
- Lime buttons always use `--color-accent-ink` text.

---

## 4. Typography System

### 4.1 Families

| Role | Font | Source | Fallback |
| --- | --- | --- | --- |
| Sans (UI, headings, body) | **Inter** (variable, 400–600) | Google Fonts | `system-ui, -apple-system, "Segoe UI", sans-serif` |
| Serif accent (italic phrases, section labels, quote names) | **Instrument Serif**, Italic | Google Fonts | `"Times New Roman", serif` |

- [R] The reference pairs a neutral grotesk (Inter-like, medium weight) with a high-contrast italic serif. Instrument Serif Italic is the closest free match [E].
- Load only: Inter 400, 500, 600 and Instrument Serif Italic 400. `font-display: swap`.
- Inter features: enable `"ss01", "cv11"` optional; default is fine.

### 4.2 Type scale (desktop 1440 / mobile 375)

| Token | Desktop size / line-height | Mobile | Weight | Letter-spacing | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | 64 / 72 px | 40 / 46 px | 500 | −0.03em | Hero headline [E] |
| `h1` | 48 / 56 px | 34 / 40 px | 500 | −0.025em | Centered section headlines ("Achieve your goals…") [E] |
| `h2` | 40 / 48 px | 30 / 36 px | 500 | −0.02em | Left-aligned section headlines ("Built for…") [E] |
| `statement` | 36 / 48 px | 24 / 32 px | 500 | −0.02em | About statement, two-tone [E] |
| `h3` | 24 / 32 px | 20 / 28 px | 500 | −0.015em | Card titles, pricing price row label |
| `stat-xl` | 56 / 60 px | 40 / 44 px | 500 | −0.03em | "450M+"-style numbers → "50+" [E] |
| `stat-lg` | 32 / 40 px | 28 / 34 px | 500 | −0.02em | Card stats, pricing "$99" → "Rp 4,5 jt" |
| `body-lg` | 18 / 28 px | 16 / 26 px | 400 | −0.005em | Hero sub-copy, section intros |
| `body` | 16 / 26 px | 15 / 24 px | 400 | 0 | Paragraphs |
| `body-sm` | 14 / 22 px | 14 / 22 px | 400 | 0 | Card descriptions, list items, nav links |
| `caption` | 12 / 18 px | 12 / 18 px | 400–500 | 0.01em | Meta, footnotes, chart labels, "© 2026" |
| `label-serif` | 16 / 24 px | 14 / 20 px | 400 italic (serif) | 0 | Bracketed section label `[ Tentang Kompeten ]` |
| `button` | 14 / 20 px | 14 / 20 px | 500 | 0 | All buttons |
| `badge` | 12 / 16 px | 12 / 16 px | 500 | 0.01em | Badges, chips |

### 4.3 The italic-serif accent (signature rule)

- Inside a headline, wrap **one phrase** (2–4 words) in `<em class="serif">`. Size: same as the headline; the serif reads slightly smaller, so set it **+4% size** (`font-size: 1.04em`) and `letter-spacing: -0.01em` [E].
- The serif phrase carries the **human/emotional** half; the sans carries the **factual** half.
- Line breaks: the reference often puts the serif phrase at the end of line 1 or as all of line 2 (centered headings).
- Examples [K]:
  - Hero: "Rapikan HR Bisnis Anda, *Satu Langkah* / Demi Satu Langkah"
  - "Dibangun untuk *Bisnis yang Bertumbuh*"
  - "Kenali Kesehatan HR Anda / *dalam 10 Menit*"
  - "Langkah Sederhana Menuju *HR yang Rapi*"
  - "Cerita Nyata dari *Klien Kami*"
  - "Harga Jelas dan *Transparan*"
  - "Pertanyaan yang *Sering Diajukan*"

### 4.4 Two-tone statement paragraph [R]

```html
<p class="statement">
  <span class="ink">KOMPETEN <LogoTile/> adalah partner HR untuk bisnis yang sedang bertumbuh.</span>
  <span class="muted">Dari aturan kerja, struktur gaji, hingga rekrutmen dan pengembangan tim, kami bantu rapikan langkah demi langkah.</span>
</p>
```
- First sentence `--color-text-primary`, the rest `--color-text-muted`. Max width 980 px.

### 4.5 Rules

- Max line length: body 64ch; intros 56ch.
- Headings: sentence case or Title Case consistently per page (reference uses Title Case — follow it: [R]).
- No all-caps except tiny badges (avoid even there; reference uses sentence case badges).
- Numbers: Indonesian formatting (`Rp 4.500.000`, `50+ perusahaan`).

---

## 5. Layout & Grid System

### 5.1 Canvas and container

| Token | Value | Notes |
| --- | --- | --- |
| Design canvas | 1440 px | Desktop reference width |
| `--container-max` | 1200 px | Content width [E] |
| `--container-pad` | 120 px desktop / 40 px tablet / 20 px mobile | Side padding at 1440 = (1440−1200)/2 |
| `--page-frame` | 16 px | Outer gap around the hero container (hero is inset from the viewport) [E] |
| Grid | 12 columns, 24 px gutter (desktop), 8 columns / 20 px (tablet), 4 columns / 16 px (mobile) | |

### 5.2 Section rhythm

| Token | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| `--section-y` (top/bottom padding) | 120 px | 96 px | 72 px |
| `--section-head-gap` (heading block → content) | 56 px | 48 px | 32 px |
| Label → heading | 16 px | 16 px | 12 px |
| Heading → intro paragraph | 16 px | 16 px | 12 px |

### 5.3 Recurring section layouts (from the reference) [R]

| ID | Layout | Reference section | Column split |
| --- | --- | --- | --- |
| **L1 Hero** | Full-width photo container, centered text stack, device + floating cards at bottom edge | Hero | Centered, text max 760 px |
| **L2 Editorial intro** | Top meta row (label left, small text + © right), large two-tone statement, bento grid below | About | Meta row: 6/6; statement: 10 cols |
| **L3 Split feature** | Left: label, h2, lime rule, list with dividers, black button. Right: blue-framed preview + floating stat card | "Built for Individuals and Businesses" | 5 / 7 (text 5, visual 7, 24 px gutter) [E] |
| **L4 Centered showcase** | Centered label + h1 + intro; below, a wide stage with dot map and 3–4 floating cards | "Achieve Your Financial Goals" | Centered, text max 640 px; stage full container |
| **L5 Three-step cards** | Left heading block + right small paragraph; 3 equal cards with framed previews and captions | "Simple Steps to Smarter Finance" | Head 6/6; cards 4/4/4 |
| **L6 Testimonial carousel** | Heading left + paragraph right; cards with quote text left and portrait right; nav arrows bottom-right; logo tabs bottom-left | "Real Stories" | Card ≈ 2 per view, each 8 cols wide quote+photo [E] |
| **L7 Pricing** | Centered heading, toggle, 3 equal cards, middle highlighted | Pricing | 4/4/4 |
| **L8 FAQ** | Heading left (4 cols), accordion right (8 cols) | FAQ | 4 / 8 |

### 5.4 Alignment rules

- Left-aligned sections (L2, L3, L5, L6, L8) and centered sections (L1, L4, L7) **alternate**; do not center two consecutive text-heavy sections except L1→L2 transition.
- Section label always sits at the start of the heading block (left or centered with it).
- Floating cards may overlap the edges of their parent frame by 24–48 px; never overlap text.

---

## 6. Spacing & Sizing

### 6.1 Spacing scale (4 px base)

| Token | px |
| --- | --- |
| `--space-1` | 4 |
| `--space-2` | 8 |
| `--space-3` | 12 |
| `--space-4` | 16 |
| `--space-5` | 20 |
| `--space-6` | 24 |
| `--space-8` | 32 |
| `--space-10` | 40 |
| `--space-12` | 48 |
| `--space-14` | 56 |
| `--space-16` | 64 |
| `--space-20` | 80 |
| `--space-24` | 96 |
| `--space-30` | 120 |

### 6.2 Component sizing [E]

| Element | Size |
| --- | --- |
| Navbar height | 56 px (pill), positioned 20 px from hero top |
| Navbar max width | 1200 px, internal padding 8 px 8px 8px 20 px |
| Button height | 44 px (md), 36 px (sm in navbar/cards), 52 px (lg, hero on mobile) |
| Button horizontal padding | 20 px (md), 16 px (sm) |
| Icon size | 16 px in buttons/lists, 20 px in feature lists, 24 px max |
| Logo tile | 28 × 28 px |
| Avatar | 32 px (stacked, −8 px overlap, 2 px white ring); 40 px in schedule/contact rows |
| Badge height | 24–28 px |
| Card padding | 24 px (standard), 32 px (pricing), 20 px (small floating cards) |
| Hero min-height | 880 px desktop (≈ 100vh at 900 px viewports), 760 px tablet, auto mobile |
| Hero device mockup | 300 × 600 px (phone) or 520 × 340 px (dashboard card) — see 7.3 |
| Bento grid row height | 280 px |
| Input height | 48 px |

---

## 7. Components & UI Patterns

Each component lists: **anatomy → style → states → KOMPETEN usage**.

### 7.1 Navbar (floating glass pill) [R]

- **Anatomy:** logo (left) · links (center: Beranda, Layanan ▾, Cek Kesehatan HR, Tentang, Kontak) · right: "Karier" text link + primary black button "Konsultasi".
- **Style:** `background: rgba(255,255,255,0.72)`; `backdrop-filter: blur(16px) saturate(140%)`; `border: 1px solid rgba(255,255,255,0.6)`; `border-radius: 14px` [E]; shadow `--shadow-sm`. Links `body-sm`, `--color-text-primary`, 500; active link has `--color-surface` pill bg (radius 8, padding 6×12).
- **Right CTA:** black button sm (`--color-ink`, white text, radius 10). [R shows "Sign Up" in black.] Label [K]: "Konsultasi" opens WhatsApp with page-tagged message.
- **Dropdown (Layanan):** white panel, radius 16, `--shadow-lg`, 4 rows (icon tile 36 px on `--color-surface` + service name `body-sm` 500 + one-line description `caption` muted). Width 360 px.
- **On scroll:** after 80 px, navbar becomes `position: fixed` top 12 px, bg opacity 0.86, border `--color-border`. Transition 200 ms.
- **Careers:** "Karier" is a text link (`--color-text-secondary`) to the left of the button, not in the center group [K].
- **Mobile:** logo + menu icon (40 px button, `--color-surface` bg, radius 10). Opens full-screen sheet (white, links `h3` size, CTA button full width at bottom, WhatsApp secondary).

### 7.2 Buttons

| Variant | Style | Use |
| --- | --- | --- |
| **Primary (lime)** [R] | bg `--color-accent`, text `--color-accent-ink`, 500, radius 10 px, padding 0 20, height 44, trailing `↗` icon 16 px | One per viewport: hero CTA, pricing highlight, dark-card CTA |
| **Dark** [R] | bg `--color-ink`, white text | Navbar CTA, "Explore more"-type secondary section CTA |
| **White** [R] | bg `#FFFFFF`, text ink, border 1px `--color-border` (on white bg) or none (on photo) | Secondary hero CTA ("Pelajari Layanan") |
| **Grey** [R] | bg `--color-surface`, text ink, no border | Non-highlighted pricing CTAs, tertiary |
| **Text link** | ink, underline on hover, trailing arrow | Inline links |
| **Icon button** | 40 × 40, radius 999, border 1px `--color-border`, white bg | Carousel arrows |

- **Arrow icon:** diagonal `↗` (Lucide `arrow-up-right`, 16 px, stroke 2). Reference uses it on nearly every CTA [R].
- **States:** hover → bg darkens one step (`--color-accent-hover`, `--color-ink-2`, `--color-surface-2`), arrow translates `2px, -2px`; active → `transform: scale(0.98)`; focus-visible → 2 px outline `--color-sky-500`, offset 2 px; disabled → 40% opacity, no pointer.
- **Copy rules [K]:** verbs first. Primary hero: "Konsultasi via WhatsApp ↗". Secondary: "Cek Kesehatan HR Gratis ↗".

### 7.3 Hero (L1) [R → K]

- **Container:** inset 16 px from viewport edges, `border-radius: 24px` [E] (bottom corners may be 24 too), `overflow: hidden`, photo `object-fit: cover`, overlay `--gradient-hero-overlay`.
- **Photo [K]:** wide blue sky with soft cumulus clouds, green grass/field at the bottom ~22% of the frame, slight low angle. Source: licensed photo of Indonesian landscape (e.g. open field, rice-field edge without terraces clutter) — *not* a recognizable foreign landmark.
- **Stack (centered, top padding 140 px from container top):**
  1. **Badge pill** [R]: white 90% bg, radius 999, height 28, padding 0 12, icon 14 px + `badge` text ink. [K] "✦ Dipercaya 50+ perusahaan di Indonesia".
  2. **Headline** `display`, white, max 2 lines, max-width 760 px, with serif phrase. 24 px below badge.
  3. **Sub-copy** `body-lg`, white 85% opacity, max 560 px, 20 px below.
  4. **Buttons** row, gap 12, 32 px below: Primary lime + White.
- **Showcase (bottom, overlapping container's bottom edge by 0 — sits inside, cropped at bottom) [R]:** center device + 2 floating cards.
  - [K] Replace the phone with a **phone showing the Mini OHC result** (overall score ring "72% · PERLU PERHATIAN", radar chart, two Priority Areas, CTA "Chat via WhatsApp"). Phone: 300 × 600, radius 44, bezel `#0B0B0F` 10 px, screen bg uses sky-500 header like the reference's blue app header.
  - **Left floating card** (≈ 260 × 190, offset left −300 px from center, 80 px above bottom) [R "My Savings Plan"]: [K] "Rencana Prioritas HR" — 2 rows with icon tiles (Struktur Gaji, Kebijakan Kerja), each with a progress percent on the right and a thin progress bar.
  - **Right floating card** (≈ 260 × 170, offset right) [R "Transaction History"]: [K] "Progres Rekrutmen" — 3 rows: role name, step chip ("Interview User"), status dot.
  - Card style: white, radius 16, padding 16–20, `--shadow-float`, title `body-sm` 600, rows `caption`.
- **Mobile:** text stack stays centered; device scales to 240 px wide; floating cards hidden below 768 px (keep one card under the device if space allows).

### 7.4 Section label [R]

```html
<span class="section-label">[ <em>Tentang Kompeten</em> ]</span>
```
- Instrument Serif Italic, `label-serif`, `--color-text-secondary`. Square brackets in the same font. Left aligned (or centered in centered sections).
- [K] Labels per section: `[ Tentang Kompeten ]`, `[ Layanan Utama ]`, `[ Cek Kesehatan HR ]`, `[ Cara Kerja ]`, `[ Testimoni ]`, `[ Harga ]`, `[ FAQ ]`.

### 7.5 Editorial intro + meta row (L2) [R]

- **Meta row:** label left; right side: small 2-line text (`caption`, muted, right aligned, max 260 px) + "© 2026" on its own line above or beside. [K] Right text: "Partner HR untuk UKM, bisnis keluarga, dan startup di Indonesia."
- **Statement:** `statement`, two-tone, logo tile inline (vertical-align: −4px). 48 px below meta row.
- **Bento grid:** 64 px below statement.

### 7.6 Bento grid [R → K]

12-col grid, row height 280, gap 16.

| Cell | Span | Reference content | KOMPETEN content [K] |
| --- | --- | --- | --- |
| A — Photo card | 4 cols | Man on phone against sky; white overlay card bottom-left with "50+" and caption | Founder or HR advisor outdoors against sky; overlay card: **"50+"** `stat-lg` + "perusahaan dibantu di 5+ kota" |
| B — Grey stat card | 3 cols | "Client satisfaction 100%", avatar stack, quote with serif italic words | "Talenta ditempatkan **50+**", avatar stack (5 × 32 px), quote: "Semua urusan HR jadi *jelas dan tertata*." |
| C — White chart card | 3 cols | Logo + "Earnings $750M+" + lime curve + "+8k" badge | "Proyek organisasi **30+**" + lime sparkline + badge "+OHC" |
| D — Dark card | 2 cols (stacked under C width) | Black "$2.5B+" with lime "Start Free Trial" | Black card: "Cek kesehatan HR Anda" + lime button "Mulai ↗" (links to Mini OHC) |

- Grey card: `--color-surface`, radius 20, padding 24. Dark card: `--color-ink`, white text, radius 16. Photo card radius 20, overlay card white radius 12, padding 16, positioned 16 px from bottom-left.
- **Only use real, approved numbers** (BRD: 50+ companies, 50+ talents, 30+ projects). Never invent stats like "100% satisfaction".

### 7.7 Split feature (L3) [R → K]

- **Left:** label → `h2` with serif phrase → lime gradient rule (width 160 px, height 2 px, `--gradient-rule`, 24 px below heading) → feature list → dark button.
- **Feature list item:** icon (20 px, in 32 px circle `--color-surface`), title `body` 500 ink, description `body-sm` secondary (max 2 lines); items separated by 1 px `--color-border`, item padding 20 px 0. First item expanded with description, others title-only (reference pattern) — this works as an **accordion**: clicking a title expands its description and swaps the preview on the right [K, motion in §10].
- **Right — framed preview:** outer frame `--gradient-frame`, radius 28, padding 12; inner white panel radius 20, padding 20. Inside: stacked rows (reference shows country rows with flag + amount). [K] For Partner: rows of the **6 HR Virtual Manager pillars** with status chips ("Aktif", "Dalam Proses") and a progress value.
- **Floating stat card:** overlaps the frame's left edge by −56 px, vertically centered; white, radius 16, **2 px border `--color-accent`**, padding 16, `--shadow-float`; content: small label `caption`, value `stat-lg` "35%" → [K] "Turnover −35%" (only with a real case number; otherwise "Skor OHC +18"), lime sparkline, chip "Hasil klien".
- Use on: Home ("Layanan Utama" → four services as list items), Partner page, Hire page.

### 7.8 Centered showcase with map (L4) [R → K]

- Background: `--gradient-wash`. Centered label, `h1` (2 lines, second line serif), intro `body` secondary max 560 px.
- **Stage** (height 520 px, 64 px below heading): faint **dot map** (dots 3 px, gap 10 px, `--color-sky-100`, map opacity 0.9). [K] Use an **Indonesia dot map** with highlighted city pins at: Jabodetabek, Bandung–Cimahi, Surabaya, Lampung, Wonosobo (pin: 12 px circle `--color-sky-500` with 4 px white ring + soft pulse).
- **Floating cards on the stage** [R pattern]:
  - Left large card (≈ 360 × 300) [R "Real-Time Conversion"] → [K] Mini OHC preview: "Cek Kesehatan HR" with 3 sample questions and the frequency scale (Selalu / Sering / Jarang / Tidak pernah), dark button "Mulai Cek Gratis".
  - Top-right small stat card (≈ 220 × 100) [R "Daily active users 450M+"] → [K] "Kota yang kami layani" + `stat-xl` "5+".
  - Right card (≈ 280 × 260) [R "Schedule"] → [K] "Jadwal Konsultasi": mini week calendar (7 day chips, active day black pill), 2 rows with avatar + name + time ("Senior HR Advisor · 10.00 WIB").
- Use on: Home (Mini OHC teaser + coverage), Mini OHC landing.

### 7.9 Step cards (L5) [R → K]

- Head row: label + `h2` left; right column small paragraph `body-sm` secondary, max 360 px, aligned to the heading's baseline.
- 3 cards, equal width, gap 24. Card = framed preview (`--gradient-frame` frame, radius 24, padding 10; inner white panel radius 16, height 220) + caption below: title `body` 600 ink (16 px below frame) + description `body-sm` secondary (2 lines).
- Inner preview content is a **simplified UI screenshot** (built in HTML/SVG, not raster), using sky + lime highlights.
- [K] Home "Cara Kerja": (1) **Cek Kesehatan HR** — score card preview; (2) **Diskusi & Rekomendasi** — WhatsApp-style chat preview with an advisor; (3) **Eksekusi Bersama** — progress board preview.
- Hire page: same component, 6 steps → two rows of 3.

### 7.10 Testimonial carousel (L6) [R]

- Card: white, border 1px `--color-border`, radius 20, padding 24, height ≈ 300. Left 60%: quote mark (Instrument Serif, 48 px, ink), quote `body-lg` ink (4–5 lines max), then name `body-sm` 600 + role `caption` muted. Right 40%: portrait photo, radius 16, **subject against blue sky** (same art direction as hero), cropped chest-up.
- Two cards visible on desktop (second partially cut by the container edge to signal scroll) [R]; 1 on mobile.
- Bottom row: left — client logo tabs (greyscale logos or names, `caption`, active one ink, others muted); right — prev/next icon buttons.
- [K] Only real testimonials with written consent; show client industry if the name cannot be shown.

### 7.11 Pricing (L7) [R → K]

- Centered label + `h2` ("Harga Jelas dan *Transparan*") + intro.
- **Toggle:** segmented control, container `--color-surface`, radius 999, padding 4; active segment `--color-ink` bg + white text; inactive ink text. [K] Options: "Bulanan" / "Tahunan" only if KOMPETEN offers annual pricing; otherwise use service tabs "Partner" / "Hire".
- **Cards:** 3 equal, white, border 1px `--color-border`, radius 20, padding 28. Content order: plan name `body-sm` 500 → price `stat-lg` + period `caption` muted → description `body-sm` secondary → divider → "Yang Anda dapatkan" `caption` 600 → checklist (14 px check icon, `body-sm`, 12 px row gap) → button full width at bottom.
- **Highlighted card:** badge "Paling Populer" (lime bg, ink text, radius 999) top-right; lime primary button; others grey buttons.
- [K] Pricing content requires approval (open question 4). Placeholder structure: "HR Virtual Manager — mulai Rp 4.500.000/bulan" (per old site, to confirm). Hire fee table uses the same card visual or a clean table inside a white card.

### 7.12 FAQ (L8) [R]

- Left (4 cols): label + `h2` ("Pertanyaan yang *Sering Diajukan*") + small text + dark button "Tanya via WhatsApp".
- Right (8 cols): accordion items, each `--color-surface` bg, radius 14, padding 20 24, gap 8. Number prefix ("01", `caption` muted) + question `body` 500 ink + right icon (`+` in 28 px white circle; rotates to `×` when open). Answer `body-sm` secondary, padding-top 8.
- First item open by default.

### 7.13 Badges & chips [R]

| Type | Style |
| --- | --- |
| Pill badge (on photo) | white 90%, ink text, radius 999, height 28 |
| Status chip | soft status bg + status text colour, radius 6, height 22, `badge` |
| Code chip (e.g. "INV384") | `--color-surface`, ink, radius 6, mono-like Inter 500 12 px |
| Highlight badge | `--color-accent`, ink, radius 999 |
| Delta badge ("+8k") | `--color-ink` bg, white text, radius 999, height 22 |

### 7.14 Forms (Contact, Hire proposal, Mini OHC contact step) [K, styled to reference]

- Input: height 48, bg `#FFFFFF`, border 1px `--color-border-strong`, radius 12, padding 0 16, `body-sm`; placeholder muted. Focus: border `--color-sky-500` + `0 0 0 4px rgba(59,139,235,0.15)`.
- Label above field `caption` 600 ink, 8 px gap; helper/error `caption` (error `--status-critical`).
- Select uses the same shell + chevron 16 px.
- Consent checkbox: 18 px, radius 5, checked bg ink with white tick; label `caption` secondary with a link to the privacy policy (UU PDP).
- Form container: white card, radius 24, border 1px `--color-border`, padding 32, `--shadow-sm`.
- Submit: primary lime button, full width on mobile.

### 7.15 Mini OHC tool [K, built from reference parts]

- **Question screen:** centered white card max 640 px, radius 24, padding 32. Top: progress bar (height 6, radius 999, track `--color-surface`, fill `--color-ink`) + "Pertanyaan 12 / 32" `caption`. Pillar label as code chip. Statement `h3`. Answers as **stacked option buttons** (height 52, radius 12, border 1px `--color-border`, hover `--color-surface`, selected: border 2px `--color-ink` + bg `--color-accent-soft`). "Tidak yakin" always last, text-style. Back (text) / Next (dark button).
- **Result screen:** score ring (stroke 10, status colour) + status chip; radar chart (8 axes, grid `--color-border`, fill `--color-sky-500` at 18% + stroke sky-500 2px); red-flag alert card (`--status-critical` soft bg, radius 16) if any; 2 Priority Area cards (framed like 7.7 floating card but border uses the status colour); pillar table; CTA row: lime "Chat via WhatsApp ↗" + white "Jadwalkan Konsultasi".
- Disclaimer text shown in a `--color-surface` note box, `caption`, before start and on result.

### 7.16 Careers job card [K]

- White card, border 1px `--color-border`, radius 16, padding 24. Top: industry code chip + location `caption`. Title `h3`. Summary `body-sm` secondary (3 lines). Footer: "Lihat detail" text link + **white** button "Lamar ↗" (`target="_blank" rel="noopener"`). **No lime on Careers** — lime is reserved for business conversions [K].
- Job detail: two columns (8/4): description + qualifications left; sticky summary card right with Apply button.

### 7.17 Footer [E — not visible in reference; built from its parts]

- Background `--color-ink`, white text, top radius 24 (mirrors the hero container), inset 16 px from viewport like the hero.
- Top: large CTA line `h2` white with serif phrase ("Siap merapikan HR *bisnis Anda?*") + lime button.
- Columns: logo + one-line description + address; Layanan; Perusahaan; Kontak (email, WhatsApp +62 852-8455-1505); social (LinkedIn kompeten-hrmagency, Instagram @team.kompeten).
- Bottom row: © 2026 PT Kompeten Satu Negeri · Kebijakan Privasi · Pengaturan Cookie · `#pilihyangKompeten` in Instrument Serif Italic.

### 7.18 Sticky WhatsApp button [K, BRD requirement]

- 56 × 56 circle, bottom 24 / right 24, bg `#25D366` is **not** used (off-palette) → use `--color-ink` circle with white WhatsApp glyph and a small lime dot (online indicator). Optional label pill on hover "Chat dengan tim HR".
- Pre-filled message per page with tag, e.g. `[Hire] Halo KOMPETEN, saya ingin diskusi kebutuhan rekrutmen.`
- On Careers: message "[Karier] Halo, saya ingin bertanya tentang lowongan." routed to job FAQ / separate number.
- Must not overlap Mini OHC answer buttons on mobile (raise to bottom 88 px when a bottom action bar is visible).

---

## 8. Image & Asset Direction

### 8.1 Photography [R art direction → K content]

- **Signature look:** subjects photographed **outdoors, low angle, against a clear blue sky with soft clouds**, natural daylight, crisp, slightly saturated blues and greens. [R: hero, about card, testimonial portraits all share this.]
- **Subjects [K]:** Indonesian professionals — founders (Florence Lumowa, Sani Pradipto), HR advisors, recruiters, business owners (UKM, family business, startup), employees. Smart-casual clothing, natural expressions, looking at a phone/laptop or slightly off-camera.
- **Composition:** subject on one third, plenty of sky as negative space for overlay cards; chest-up for portraits, waist-up for bento.
- **Colour grade:** sky `#3B8BEB`–`#8EC2F7` range, warm skin tones preserved, no heavy filters.
- **Avoid:** office stock with handshakes, Western stock models, dark moody grading, busy backgrounds, AI-generated people.
- **Production:** one outdoor shoot (founders + 4–6 team/client portraits) is the priority add-on. Until then, use carefully selected licensed photos that match the sky look and are clearly Indonesian.
- **Formats:** AVIF/WebP with JPEG fallback; hero 2400 px wide max ~300 KB; portraits 800 px; `loading="lazy"` except hero.

### 8.2 UI previews (in-image product shots)

- Built as **HTML/SVG components**, not screenshots, so they stay sharp and editable.
- Style: white panels, Inter, `caption` sizes, sky-500 for active/chart, lime for one highlight, status colours for OHC.
- Content must be realistic KOMPETEN content (pillar names, role titles, Indonesian names) — no lorem ipsum, no fake company logos.

### 8.3 Iconography

- **Library:** Lucide (outline), stroke width **1.75**, size 16/20/24 px, colour ink or secondary. [E: reference icons are thin outline glyphs.]
- Icons sit in 32–36 px circles or rounded squares (`--color-surface`) when used in lists and dropdowns.
- Service icons [K]: Partner `building-2`, Hire `user-search`, Mind `heart-handshake`, Lab `graduation-cap`; Mini OHC `activity`.
- Flags (reference) → not used; replace with city pins or industry icons.

### 8.4 Maps and data graphics

- Indonesia dot map (SVG, generated from a dot grid, dots 3 px, `--color-sky-100`).
- Sparklines: 2 px stroke `--color-accent` on white cards or `--color-sky-500` on white; smooth curve, no axes.
- Radar chart for the Mini OHC (see 7.15).

### 8.5 Illustration

- None beyond UI previews, maps and charts. The reference uses no illustration; do not add any.

---

## 9. Border, Radius & Shadow

### 9.1 Radius scale [E]

| Token | px | Use |
| --- | --- | --- |
| `--radius-xs` | 6 | Chips, logo tile, small tags |
| `--radius-sm` | 10 | Buttons, inputs (12 for inputs), nav active pill (8) |
| `--radius-md` | 14 | Navbar pill, FAQ items |
| `--radius-lg` | 16 | Floating cards, dark card, job cards, inner preview panels |
| `--radius-xl` | 20 | Bento cards, testimonial cards, pricing cards |
| `--radius-2xl` | 24 | Hero container, footer, forms, step frames, Mini OHC card |
| `--radius-3xl` | 28 | Blue gradient frame (outer) |
| `--radius-full` | 999 | Pills, badges, toggles, avatars, icon buttons |

Rule: **nested radius = outer radius − padding** (e.g. frame 28 with padding 12 → inner 16–20).

### 9.2 Borders

- Default: `1px solid var(--color-border)`.
- Emphasis frame: 2px `--color-accent` (floating stat card only).
- Dividers inside lists: 1px `--color-border`, full width of the text column.
- No dashed borders, no double borders.

### 9.3 Shadows [E]

```css
--shadow-sm:    0 1px 2px rgba(16,24,40,0.04), 0 1px 3px rgba(16,24,40,0.06);
--shadow-md:    0 4px 12px rgba(16,24,40,0.06), 0 2px 4px rgba(16,24,40,0.04);
--shadow-float: 0 12px 32px rgba(16,24,40,0.10), 0 4px 8px rgba(16,24,40,0.04);  /* floating cards over photo/map */
--shadow-lg:    0 24px 48px rgba(16,24,40,0.12);                                 /* dropdowns, modals */
--shadow-frame: 0 20px 40px rgba(59,139,235,0.18);                               /* under blue gradient frames */
```

- Cards on white usually have **border, not shadow**. Shadows are for things that float (cards over photos/maps, dropdowns, navbar).

### 9.4 Transparency & overlays

- Navbar glass: white 72% + blur 16 px.
- Hero badge: white 90%.
- Hero overlay: `--gradient-hero-overlay`.
- Photo overlay cards: solid white (no glass), to stay readable.

---

## 10. Motion, Animation & Interaction

The reference is a static image, so all motion values are **[E]**, chosen to fit its calm, premium character.

### 10.1 Tokens

```css
--ease-out:     cubic-bezier(0.22, 1, 0.36, 1);   /* entrances */
--ease-in-out:  cubic-bezier(0.65, 0, 0.35, 1);   /* state changes */
--dur-fast:     150ms;   /* hover, press */
--dur-base:     250ms;   /* toggles, accordions */
--dur-slow:     600ms;   /* section entrances */
--dur-float:    6s;      /* idle floating loop */
```

### 10.2 Entrance animations (on scroll into view, once)

| Element | Animation |
| --- | --- |
| Section label + heading + intro | Fade in + translateY(16px → 0), 600 ms, stagger 80 ms |
| Statement paragraph | Fade in by line (or whole block), 700 ms |
| Cards in a row (bento, steps, pricing) | Fade + rise 24 px, stagger 100 ms |
| Framed preview | Fade + scale(0.98 → 1), 700 ms |
| Floating cards | Fade + rise 24 px, 150 ms after their parent, then start idle float |
| Stat numbers | Count up from 0 over 1.2 s (only the first time visible) |
| Map pins | Pop in (scale 0.6 → 1) with 60 ms stagger, then a soft pulse ring every 3 s |

Trigger: IntersectionObserver, threshold 0.2, root-margin `0px 0px -10% 0px`.

### 10.3 Idle motion

- Floating cards in hero and showcase: `translateY(0 → -8px → 0)` over 6 s, `ease-in-out`, infinite; offset each card by 1.5 s so they never move in sync.
- Hero clouds: optional very slow background drift (`background-position` 0 → 40px over 40 s). Disable on mobile.

### 10.4 Hover & press

| Element | Hover | Press |
| --- | --- | --- |
| Buttons | bg one step darker, `↗` moves 2 px up-right, 150 ms | scale 0.98 |
| Cards (clickable) | translateY(−4px), shadow `--shadow-md`, border to `--color-border-strong`, 250 ms | — |
| Nav links | bg `--color-surface` pill fades in | — |
| Feature list item | title colour ink → ink, icon circle bg to `--color-accent-soft` | — |
| Testimonial arrows | bg `--color-surface` | scale 0.95 |
| Logo wall | greyscale → colour, 250 ms | — |

### 10.5 Interactions

- **Feature accordion (7.7):** clicking an item expands its description (height auto via grid-rows 0fr→1fr, 250 ms) and cross-fades the right preview (opacity 200 ms + translateY 8 px).
- **Pricing toggle:** active pill slides (transform), 250 ms; prices cross-fade.
- **FAQ:** expand with 0fr→1fr, icon rotates 45°.
- **Carousel:** drag/swipe enabled; arrows scroll by one card; 400 ms `--ease-out`; snap points.
- **Navbar:** becomes fixed + more opaque after 80 px scroll; hides on fast scroll down, shows on scroll up (mobile only).
- **Exit:** elements do not animate out on scroll; modal/drawer exits are fade + translateY(8px) 200 ms.
- **Page transitions:** none beyond a 150 ms fade if using client-side routing.

### 10.6 Reduced motion

`@media (prefers-reduced-motion: reduce)`: remove idle floats, cloud drift, count-ups and parallax; keep opacity fades at 150 ms.

---

## 11. Responsive Behavior

### 11.1 Breakpoints

| Name | Min width | Container pad | Grid |
| --- | --- | --- | --- |
| `sm` (mobile) | 0 | 20 px | 4 col / 16 gutter |
| `md` (tablet) | 768 px | 40 px | 8 col / 20 gutter |
| `lg` (laptop) | 1024 px | 64 px | 12 col / 24 gutter |
| `xl` (desktop) | 1280 px | auto (max 1200 content) | 12 col / 24 gutter |

Design mobile-first; most visitors arrive from Instagram and WhatsApp.

### 11.2 Per-pattern behaviour

| Pattern | Tablet | Mobile |
| --- | --- | --- |
| Navbar | Links collapse into menu; logo + "Konsultasi" + menu icon | Logo + menu icon; CTA moves into sheet |
| Hero (L1) | Device 260 px; one floating card | Text centered; buttons stacked full width (lime first); device 240 px; floating cards hidden; container radius 20, inset 8 |
| Editorial intro (L2) | Meta row stacks | Statement `24/32`; bento becomes 1 column: photo card, then 2-up small cards, then dark card |
| Split feature (L3) | Stacks: text then preview | Preview frame full width; floating stat card moves below frame (no overlap) |
| Showcase (L4) | Stage height auto; cards in a 2-col grid over a faded map | Map hidden or reduced to a header strip; cards stacked |
| Step cards (L5) | 2 + 1 | Horizontal scroll-snap carousel (card width 85%) |
| Testimonials (L6) | 1.2 cards visible | 1 card; photo moves above quote (aspect 4:3) |
| Pricing (L7) | Horizontal scroll or 1 column | 1 column, highlighted card first |
| FAQ (L8) | Stacks: heading then accordion | Same |
| Footer | 2 columns | 1 column; CTA line `30/36` |

### 11.3 Touch

- Minimum tap target 44 × 44 px.
- Hover effects map to `:focus-visible` and `:active`; no hover-only information.

---

## 12. Design Rules & Implementation Guidelines

### 12.1 Do

- Use tokens only (colour, type, space, radius, shadow, motion). No raw hex or px in components.
- Keep **one lime element per viewport** on business pages.
- Start every section with the bracketed label, then a headline with one italic serif phrase.
- Use real KOMPETEN data and copy from the BRD; keep numbers editable in the CMS.
- Build UI previews as components fed by realistic Indonesian content.
- Keep hero headline on sky, never over grass.
- Keep Careers visually calmer: no lime, no sales CTA.
- Show the UU PDP privacy notice on every form; link the privacy policy.

### 12.2 Don't

- No extra colours (no purple, no teal, no per-service colours, no WhatsApp green).
- No gradients beyond those in §3.4; no glassmorphism beyond the navbar.
- No illustrations, 3D shapes, blobs, emoji icons or decorative patterns.
- No invented statistics, fake logos or fabricated testimonials.
- No more than two font families; no serif in body text or buttons.
- No centered body paragraphs longer than 3 lines.
- No dark mode for v1 (the reference is light-only).

### 12.3 Page assembly (BRD pages → patterns)

| Page | Section order (pattern IDs) |
| --- | --- |
| **Beranda (Home)** | L1 Hero → L2 Intro + bento (problem story as statement) → L3 Layanan Utama (4 services) → L4 Mini OHC teaser + coverage map → L5 Cara Kerja (3 steps) → Client logo strip → L6 Testimoni → Founders mini-intro (L3 variant with portrait) → Next Lab event card → Footer CTA |
| **Kompeten Partner** | Short hero (L1 variant: no device, 560 px tall) → L2 intro → L5 OHC weeks 1–6 → L3 HR Virtual Manager 6 pillars → 6 Specialized Project cards (3×2, step-card style without frames) → Executive Advisory form (7.14) → L7 pricing (if approved) → L8 FAQ |
| **Kompeten Hire** | Short hero → 3 strengths (bento B/C style) → L5 six steps (2 rows) → Guarantee highlight (dark card with lime CTA) → Hire proposal form → L8 FAQ → Link to Careers |
| **Kompeten Mind** | Short hero → L2 intro → 3 service cards (Counseling, Coaching, Leadership Readiness Assessment) → confidentiality note → booking CTA |
| **Kompeten Lab** | Short hero → 3 formats → event list (cards with poster 4:5, date chip, speaker, price/member price) → event detail template → e-book grid |
| **Karier** | Compact header (no photo, `--gradient-wash`) → filter chips (industry) → job cards grid (2 cols desktop) → "Bagaimana kami memproses lamaran" note |
| **Tentang** | Short hero → founders' story (L2) → founder cards (photo against sky) → network → coverage map (L4) → logos by industry → partners and talks |
| **Kontak** | Two columns: info + WhatsApp CTA left, form right (7.14) → map/address |
| **Mini OHC** | Start screen (L4 style) → question flow (7.15) → contact step → result |

### 12.4 Suggested CSS variables (starter)

```css
:root {
  /* colour */
  --color-ink:#0B0B0F; --color-ink-2:#1A1B20;
  --color-text-primary:#111827; --color-text-secondary:#4B5563; --color-text-muted:#9CA3AF; --color-text-inverse:#FFFFFF;
  --color-bg:#FFFFFF; --color-surface:#F5F6F8; --color-surface-2:#EEF0F3;
  --color-border:#E6E8EC; --color-border-strong:#D1D5DB;
  --color-accent:#D4F25A; --color-accent-hover:#C6E83F; --color-accent-soft:#F1FBCB; --color-accent-ink:#0B0B0F;
  --color-sky-700:#1E6FD9; --color-sky-500:#3B8BEB; --color-sky-300:#8EC2F7; --color-sky-100:#DCEBFB; --color-sky-50:#F2F7FD;
  --status-healthy:#16A34A; --status-attention:#EAB308; --status-vulnerable:#F97316; --status-critical:#DC2626; --status-nodata:#9CA3AF;

  /* type */
  --font-sans:"Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-serif:"Instrument Serif", "Times New Roman", serif;

  /* layout */
  --container-max:1200px; --page-frame:16px; --section-y:120px;

  /* radius */
  --radius-xs:6px; --radius-sm:10px; --radius-md:14px; --radius-lg:16px;
  --radius-xl:20px; --radius-2xl:24px; --radius-3xl:28px; --radius-full:999px;
}
@media (max-width: 767px) { :root { --section-y:72px; --page-frame:8px; } }
@media (min-width: 768px) and (max-width: 1023px) { :root { --section-y:96px; } }
```

### 12.5 Tech notes for the coding agent

- Stack is not fixed by this file; whatever is chosen must support a **CMS** (pages, jobs, events, pricing, OHC texts) per the BRD.
- Implement tokens once (CSS variables or Tailwind theme extension) and reference them everywhere.
- Fonts: self-host or Google Fonts with `preconnect`; subset Latin.
- Performance: LCP image = hero photo (preload, `fetchpriority="high"`); target LCP < 2.5 s on 4G, CLS < 0.1.
- Accessibility: semantic landmarks, one `h1` per page (the hero headline), visible focus rings, `alt` text in Bahasa, accordion and toggle with proper ARIA.
- Analytics hooks: `data-track` attributes on every CTA (WhatsApp, form submit, Hire proposal, OHC start/complete, Apply click).

### 12.6 Open items that affect this design

1. **Logo and deck colours** — if the deck's brand colour conflicts with lime, replace `--color-accent` only; keep everything else.
2. **Photography** — confirm budget for the outdoor shoot.
3. **Pricing visibility** — L7 is built only if prices are approved.
4. **English version** — layouts already allow longer strings; add a language switch in the navbar right group if approved.
5. **Exact reference values** — if the original template file (Figma) is available, replace every **[E]** value with the measured one.
