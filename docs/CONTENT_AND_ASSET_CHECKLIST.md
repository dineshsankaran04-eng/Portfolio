# Content & Asset Checklist

> Everything Dinesh needs to prepare, grouped by release so nothing blocks early. Part of the [Project Blueprint](./PROJECT_BLUEPRINT.md).
> Legend: 🔴 blocks that release · 🟡 needed but placeholder OK · ⚪ nice to have

## Image asset strategy (Claude can't generate images)

Claude can't paint raster illustrations. It *can* write code that draws, edit and optimise images you supply, and write precise briefs for the image tools you already use. So every asset comes from one of five routes:

| Route | Who makes it | Best for | Examples here |
|---|---|---|---|
| **1. Your AI image tool, Claude writes the prompts** | You generate (ChatGPT / Midjourney / Firefly etc.), using **layer-by-layer prompts Claude writes** in a consistent "engraving, crimson/cream/navy" style | Illustrations in the hero's style | Hero layers, closing dusk scene, journey illustrations, post box, Beyond Design art |
| **2. Code-drawn (SVG / CSS)** | Claude | Anything geometric, repeatable or interactive | Paper grain + engraving hatch textures (SVG filters), cloud-edge dividers, split-flap departures board, ticket shapes with perforations, timeline line, icons, frames, the card hand's card faces |
| **3. Photos + Claude's processing** | You shoot/supply; Claude cuts out, crops, colour-grades to the palette, converts to AVIF/WebP | Portrait, interest photos, journey photos | About photo, Chennai photos, painting photos |
| **4. Real screenshots** | You export from Figma/products | All project and decision visuals | Case studies, Decisions, Explorations |
| **5. Free-licence sources** | Claude finds, you approve | Public-domain engravings & textures | Old engraved ornaments, paper scans (e.g. public-domain archives: Library of Congress, Rijksmuseum, Wikimedia Commons PD) |

**How we get parallax layers out of AI images** (the hardest asset):
1. Generate the **full scene** first (you already have it), to lock the look.
2. Generate **each layer separately** on a flat plain background with Claude's prompt (e.g. "only the station building, engraved style, isolated on flat green"), keeping the same style reference image.
3. Claude removes the backgrounds, aligns the layers to the full scene, extends edges (bleed), tints them to exact palette colours and exports them optimised. If a layer comes out wrong you regenerate just that layer.
4. Fallback: you split the flat image in Photoshop with Generative Fill to repaint the hidden parts. Claude can give a step-by-step for this.

**Placeholders:** until real art arrives, Claude builds every section with clearly-labelled code-drawn placeholders at the right sizes, so layout and motion can be built and reviewed in parallel.

## Export guidelines (for all images)

- **Illustrations / layers**: PNG with transparency (we convert to AVIF/WebP), at **2× display size** (hero layers ~3840px wide). Add **bleed**: paint ~10–15% beyond the visible edge behind each layer, so nothing shows a gap when layers move.
- **Screenshots**: PNG, real UI, 2× resolution. Crop out anything under NDA.
- **Photos**: JPG/PNG, at least 2400px on the long side.
- **Icons/letters**: SVG where possible.
- Name files plainly: `hero-sky.png`, `journey-illuminei.jpg`.
- Drop them in the project folder (`portfolio-plan/assets-incoming/`) or attach them in the thread.

## R01 Foundation

| # | Item | Status |
|---|---|---|
| F1 | 🔴 Font choice (display + body). Or "use Claude's recommendation" (Fraunces + Inter) | |
| F2 | 🔴 Final colour values (or approve the sampled ones in DESIGN_SYSTEM) | |
| F3 | 🔴 Full name as you want it shown: "Dinesh" / "Dinesh Kumar S" / both where? | |
| F4 | 🟡 Logo/brand mark for the circle in the nav (board shows an empty circle) | |
| F5 | 🟡 Domain name (owned? to buy?) | |
| F6 | 🔴 Email, LinkedIn URL, other socials (Behance? Dribbble? GitHub? Instagram?) | |
| F7 | 🟡 Favicon idea | |

## R02 Portfolio MVP

**Hero**
| # | Item | Status |
|---|---|---|
| H1 | 🔴 Final hero illustration, desktop (landscape) + mobile (portrait). Flattened is fine for R02 | |
| H2 | 🔴 DINESH lettering, idle version (SVG/PNG) | |

**Works & case studies (×2 minimum)**, per project. Launching with **Decathlon gamification** and **Block** (neither is Syncfusion work):
| # | Item | Status |
|---|---|---|
| W1 | 🔴 Title, category, your role, 1-line tagline, 2–3 line explanation for the desk thumbnail | |
| W2 | 🔴 Explainer illustration (desk thumbnail) + playing-card centre illustration + product symbol for the card corners | |
| W3 | 🔴 Full case study write-up: problem, process, key decisions, solution, outcome | |
| W4 | 🔴 "Conscious version": ~150–250 words + 3–4 images | |
| W5 | 🔴 Real screenshots (process + final) | |
| W6 | ✅ NDA check: not needed, neither launch project is Syncfusion work | ✅ |
| W7 | 🟡 Year (only if you want it shown) | |
| W8 | 🟡 Concept or shipped? (affects how outcomes are worded) | |
| W9 | 🟡 Wooden desk surface (route 1 or a photo texture) + shared card-back design. Replaces the concourse backdrop | |
| W10 | 🟡 Hand illustration holding the cards (route 1: Claude writes the prompt) | |

**Decisions (3–5 to start)**, per decision:
| # | Item | Status |
|---|---|---|
| D1 | 🔴 Which project it comes from | |
| D2 | 🔴 Headline (one punchy line) | |
| D3 | 🔴 Problem + reasoning (~60–90 words total) | |
| D4 | 🔴 One screenshot showing the decision (before/after is ideal) | |
| D5 | 🟡 Outcome, measured or clearly marked "intended" | |

**About preview + contact**
| # | Item | Status |
|---|---|---|
| A0 | 🔴 Photo: seated, laptop pose, high-res. Background removed or plain, so it can sit on the red panel | |
| A01 | 🔴 Intro paragraph (the mock's copy is a good start: confirm or edit) | |
| A02 | 🟡 Interest chips: keep UX Design / Product / Indie Build / Cinema / Music? | |
| C1 | 🔴 Resume PDF (current) | |
| C2 | 🔴 Closing headline (e.g. "Let's make something.") | |
| C3 | 🔴 Email address that contact-form messages should go to (kept private, not shown on site unless you want) | |

## R03 Signature interactions

| # | Item | Status |
|---|---|---|
| A1 | ✅ Received 2 Dec (1672px: an upscaled 2× set would sharpen large screens). **Hero as separate layers**: sky, back clouds, building, left landmarks, right landmarks, mid clouds, character, front waves. Each a transparent PNG with bleed. *(If the art is AI-generated as one flat image, it will need to be split and repainted in Photoshop. This is the single biggest asset task. Tell me if you'd like a step-by-step guide.)* | |
| A2 | ✅ Built fully in code (`components/shared/name-lettering`), no files needed. Letter lines to rewrite in `content/name.ts` | |
| A3 | 🔴 Closing scene art: dusk/night version of the hero, also layered | |
| A4 | 🔴 Explorations: 4–8 items, each with title, type, 1-line blurb, thumbnail, link/video | |
| A5 | 🟡 Ticket card design details for contact (or let Claude design from the references) | |
| A6 | ⚪ Sheen/holographic texture for exhibit cards | |

## R04 About page

| # | Item | Status |
|---|---|---|
| J1 | 🔴 Confirmed checkpoint list + order (brief has 8 majors) | |
| J2 | 🔴 Per checkpoint: title, 1–2 line description | |
| J3 | 🔴 Per checkpoint: an image (illustration like the Syncfusion building, or a photo) | |
| J4 | 🟡 Dates: only the ones you want shown. Blank otherwise | |
| J5 | 🟡 Detour nodes: which ones (Exploring AI, tools, experiments …) | |
| J6 | 🟡 "Born in Chennai" joke line | |
| B1 | 🔴 Beyond Design: 5 cards (Music, Cinema, Chennai, Building, Creativity), each with an image + 1–2 playful lines | |
| B2 | 🟡 Post box illustration for About contact (from mock) | |
| B3 | 🟡 Engraved cloud edge set (reused site-wide) | |

---

## Open questions

Answer whenever you can. 🔴 = blocks R01/R02.

1. ✅ **Hero**: Chennai Central + monuments + waves + name, entrance expands into Works. ✅ **Works framing**: wooden desk, hand of playing cards, project thumbnail on the desk (station concourse dropped 2 Dec). Hero hand-off = option B (card flies into the hand).
2. ✅ **Launch projects**: Decathlon gamification + Block. Neither is Syncfusion work, so no NDA limits. Still to confirm: concept or shipped (W8).
3. 🟡 **Decisions reference.** No sketch on the board yet. Do you have one, or should I propose a layout from the brief for your review?
4. ✅ Section title "Museum of Exploration", nav label "Explorations" (assumed; say if not).
5. ✅ Closing = hero callback + **contact form** + DINESH name interaction.
6. 🟡 **Journey details.** The mock shows "Exploring AI" as a full checkpoint and "1999 · Born in Chennai". Should AI be a small detour node as the brief says, and is 1999 a date you want shown?
7. 🔴 **Domain.** Do you own one? (e.g. dinesh.design / dineshkumar.in)
8. 🟡 **Name usage.** "DINESH" as the visual, "Dinesh Kumar S" in the nav/meta?
9. 🟡 **Conscious version.** Is it per case study only, or should the homepage also have a "skim mode"?
10. 🔴 **Repo.** OK for me to create a private GitHub repo when we start R01? What should it be called (e.g. `portfolio`)?
11. 🟡 **Paper sketches.** The brief mentions paper sketches. The board has digital references only. Please attach the sketches if they exist.
