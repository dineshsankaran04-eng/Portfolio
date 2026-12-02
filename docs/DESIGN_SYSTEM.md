# Design System

> How the visual identity becomes reusable code. Part of the [Project Blueprint](./PROJECT_BLUEPRINT.md).
> Colour values below were sampled from the reference board and are **starting points to refine in Figma**, not final.

## 0. Philosophy: a frame, not a cage

Dinesh asked for a red-led system that leaves room to explore without becoming random. So the system has **two zones**:

| 🔒 Fixed core (same everywhere) | 🎨 Free zone (each section decides) |
|---|---|
| The palette families (crimson, parchment, ink, sepia) | Which family dominates a section, and how much |
| The two type families + the type scale | Composition, layout, asymmetry, overlaps, rotation |
| Spacing scale + max widths | One-off values *inside* that section (an odd margin, a custom size) |
| Buttons, links, focus rings, form fields | Illustration, texture intensity, decorative details |
| Accessibility rules (contrast, targets, motion) | Section-only accent colours (like the 6 name-hover colours) |

**How the free zone stays tidy in code:** every section can declare its own *local* tokens at the top of its own CSS (e.g. `--works-board-bg`). Those values live only inside that section, so experimenting there cannot leak into, or break, any other section. If a local value turns out useful twice, it gets promoted to the core.

**The "is this random?" test** for any new idea: does it use a core colour family, a core typeface, and either tell part of the story or improve usability? If yes to all three, it's exploration. If not, it's noise.

## 1. How tokens work (plain language)

A **token** is a named design decision, such as `--color-crimson-600`. In the code, nothing says "#E3000F". It says "crimson-600". When you tweak the red, you change one line in `app/globals.css` and every button, background and border updates.

With Tailwind CSS (v4), tokens are declared once in CSS under `@theme`, and Tailwind generates classes from them automatically (`bg-crimson-600`, `text-ink-900`, `font-display`). Figma variables can use the **same names**, so design and code speak one language.

Two layers:
1. **Primitive tokens**: the raw palette (`crimson-600`, `parchment-100`).
2. **Semantic tokens**: what they're *for* (`--surface-card`, `--text-primary`, `--accent`). Components use semantic tokens only, so a section can flip to a "dark" or "crimson" theme by switching the semantic layer.

## 2. Colour

### Primitives (sampled, to refine)

| Token | Value | Seen in |
|---|---|---|
| `crimson-500` | `#F0051A` | Hero sky (vivid poster red) |
| `crimson-600` | `#D90012` | Primary buttons, accents (slightly calmer for UI) |
| `crimson-800` | `#9C0105` | About page background |
| `crimson-950` | `#5E0102` | Deep shadows, about frame edge |
| `parchment-50` | `#FFF4E0` | Lightest card surface |
| `parchment-100` | `#F8E6C8` | Default card / page surface |
| `parchment-300` | `#D2C9B1` | Engraved clouds, dividers |
| `sepia-500` | `#928059` | Engraving mid-tones, muted text on parchment |
| `ink-900` | `#10152B` | Navy-black: headlines, hero base, dark sections |
| `ink-950` | `#0A0D1A` | Footer / closing night scene |
| `coral-400` | `#DA6456` | Soft red on parchment (hover tints) |

**Name-hover accents** (hero letters only, from `hero-name-hover-states.png`): D `#F26A1B` orange · I `#A35BE0` purple · N `#3B82F6` blue · E `#F5C518` yellow · S `#EC4F93` pink · H `#2EC4B6` teal. These are deliberately "out of palette" moments and are used nowhere else.

### Semantic themes

Each section declares a theme: `data-theme="crimson" | "parchment" | "ink"`.

| Semantic token | parchment | crimson | ink |
|---|---|---|---|
| `--surface-page` | parchment-100 | crimson-800 | ink-950 |
| `--surface-card` | parchment-50 | parchment-100 | ink-900 |
| `--text-primary` | ink-900 | parchment-50 | parchment-100 |
| `--text-secondary` | sepia-500 | parchment-300 | parchment-300 |
| `--accent` | crimson-600 | parchment-50 | crimson-500 |

Section to theme: Hero (custom art, ink base) · Works (crimson frame) · Decisions **crimson** with parchment cards · Explorations **crimson** · About preview **crimson** frame with parchment panel · Closing **ink**.

### Contrast checks (to verify in R01)
- ink-900 on parchment-100 ✅ very high.
- parchment-50 on crimson-800 ✅ high.
- **White/parchment on crimson-500 (`#F0051A`) is borderline for small text.** Use crimson-500 for big areas and illustration only. Body text on red always sits on crimson-800, or on a parchment card.

## 3. Typography

The references show three voices:

| Role | Character | Candidates (free, web-ready) |
|---|---|---|
| **Display** | Heavy, high-contrast serif, with a strong italic for the "*Product Builder.*" moment | **Fraunces** (variable: weight, softness, optical size, real italics) · DM Serif Display · Playfair Display |
| **Body / UI** | Clean modern sans | **Inter** · Geist · DM Sans |
| **Utility / label** | Small caps-style labels ("WHY I DID THIS", "ABOUT ME"), ticket text | The body sans in uppercase with tracking, or a mono (**JetBrains Mono** / Geist Mono) for ticket/footer details |

Recommendation: **Fraunces + Inter**, with mono only in the footer ticket. Fraunces' variable axes let headlines feel "engraved/printed" and still sharp, and one font file covers every weight.
**Decision needed from Dinesh**: pick fonts (DESIGN_SYSTEM is blocked here). If you already chose fonts in Figma, use those.

The **DINESH hero lettering is custom artwork** (SVG preferred), not a font. "DINESH." with the red full stop on About uses the display font.

### Type scale (fluid)
Sizes grow smoothly with screen width using CSS `clamp()`, so there are no jumps between breakpoints.

| Token | Mobile → Desktop | Use |
|---|---|---|
| `text-hero` | 64 → 200px | Closing headline, giant moments |
| `text-display` | 44 → 96px | Section titles ("The Roads That Shaped Me.") |
| `text-h2` | 32 → 56px | Card headlines, decision headlines |
| `text-h3` | 22 → 32px | Sub-heads |
| `text-body-lg` | 18 → 20px | Intros |
| `text-body` | 16 → 17px | Paragraphs |
| `text-label` | 12 → 13px, uppercase, +8% tracking | "WHY I DID THIS", eyebrow labels |

Line length max ~68 characters for reading text (case studies).

## 4. Spacing, grid, radius

- **Spacing scale** (4px base): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- **Section padding**: `clamp(64px, 10vw, 160px)` vertical.
- **Grid**: 12 columns desktop (≥1024), 8 tablet, 4 mobile. Gutter 16 → 32px. Max content width 1440px. Art can bleed full-width.
- **Breakpoints**: `sm 640` · `md 768` · `lg 1024` · `xl 1280` · `2xl 1536`. Design mobile → desktop.
- **Radius**: cards 16–24px (the About panel and chips are rounded), pills fully round, tickets 8px with notch cut-outs.
- **Borders**: 1.5px ink or crimson hairlines, which echo engraved print rules.

## 5. Texture and illustration rules

- **Paper grain**: one small, seamless noise/paper texture (≤ 30 KB) tiled over parchment and crimson surfaces with a low-opacity `mix-blend-mode`. Never a giant full-page JPEG.
- **Engraved clouds**: reusable SVG/PNG "cloud edges" used as section transitions (About and Contact in the mock). This is one asset set used in many places, which keeps the look consistent and the file size small.
- **Illustrations only when they mean something** (brief rule). Each illustration in the content checklist has a stated purpose.
- **Real UI screenshots** sit on parchment cards with a thin ink border and slight shadow, never mocked fake UI.

## 6. Core UI elements (visual spec)

| Element | Spec from references |
|---|---|
| **Primary button** | crimson-600 fill, parchment text, pill, ↗ icon. Hover: darker + icon nudges. |
| **Secondary button** | Transparent, 1.5px ink (or parchment on red) border, pill, ↓/↗ icon |
| **Chip** (interests) | Parchment card, small line icon above label, 12px radius |
| **Eyebrow label** | `text-label`, crimson, short rule line after it ("ABOUT ME ———") |
| **Card** | parchment-50, 20px radius, ink hairline, soft shadow, paper grain |
| **Nav** | Wordmark "DINESH." left, links centre/right, active link = parchment pill |
| **Section dot rail** | Right edge (desktop About page): dots + labels, active = crimson |
| **Ticket** | Footer contact card: perforated stub, mono details, "ADMIT ONE" |

## 7. States and accessibility

- **Focus ring**: 2px parchment outline + 2px ink offset. Visible on every background.
- **Touch targets** ≥ 44 × 44px.
- **Hover is never the only way**: anything revealed on hover is also available on focus/tap.
- **Reduced motion**: see ANIMATION_SPECIFICATION §6.

## 8. Figma ↔ code handshake

- Name Figma variables exactly like the tokens above (`crimson/600`, `parchment/100`).
- Export illustration layers as described in the [asset checklist](./CONTENT_AND_ASSET_CHECKLIST.md).
- When a token changes in Figma, tell Claude "update token X to Y" and it changes `globals.css` only.
