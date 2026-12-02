# Project Blueprint: Dinesh Portfolio

> Status: **R01 FOUNDATION in progress** (planning approved for the foundation only). Start here. Every other planning doc links back to this one.
> Last updated: 2 Dec 2026

## 1. What we are building

A personal portfolio for Dinesh, a UX Designer at Syncfusion (Chennai) who trained as a mechanical engineer. It has to show three things:

1. **Thoughtful designer.** Shown through case studies and the Decisions section.
2. **Experimental creative.** Shown through Explorations and the illustrated art direction.
3. **Builder.** Shown by the site itself: its interactions, build quality and performance.

**Art direction:** vintage engraving, editorial print, Chennai architecture, crimson, parchment and navy.
**Rule:** the illustration style is the *art direction*. Underneath, it is a fast, accessible, modern website with real navigation, grids, buttons and screenshots.

## 2. Related documents

| Doc | What it answers |
|---|---|
| [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) | Colours, type, spacing, textures, and how they become code tokens |
| [COMPONENT_ARCHITECTURE.md](./COMPONENT_ARCHITECTURE.md) | Which building blocks exist, folder structure, content files |
| [ANIMATION_SPECIFICATION.md](./ANIMATION_SPECIFICATION.md) | Every motion moment, which library drives it, fallbacks |
| [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) | Releases 01 to 05, what ships when, definition of done |
| [CONTENT_AND_ASSET_CHECKLIST.md](./CONTENT_AND_ASSET_CHECKLIST.md) | What Dinesh needs to prepare, per release |
| [CLAUDE.md](../CLAUDE.md) | Standing rules for Claude when coding in the repo |
| [references/](./references/) | Crops of the inspiration board (Section 1.pdf) |

## 3. Site map

```
/                       Homepage
  #hero                 01 Hero: illustrated entrance + DINESH name
  #works                02 Works: card-fan project showcase
  #decisions            03 Decisions: "Why I did this" cards on crimson
  #explorations         04 Explorations: gallery wall of experiments
  #about                05 About preview
  #contact              06 Closing scene + footer
/about                  About page
  intro                 Same About composition as homepage (shared component)
  journey               "The Roads That Shaped Me" sticky image + timeline
  beyond                "A Few Things Outside the Pixels"
  contact               "Let's Make Something" closing
/projects/[slug]        One page per case study (full + "conscious" short version)
/resume.pdf             Static file
/404                    Styled not-found page (cheap, and on brand)
```

## 4. Creative direction (confirmed with Dinesh, 2 Dec)

The board images are **direction**, not final art. We build on top of them. Crops are in `references/`.

### The story the homepage tells
**Arrive at Chennai → walk through the entrance → explore the work → meet Dinesh → leave with a ticket to talk.**

| # | Section | Direction |
|---|---|---|
| 01 | **Hero** | Chennai Central + other Chennai monuments (lighthouse, Marina landmarks), engraved clouds, rolling waves at the bottom, DINESH lettering. **On scroll the entrance expands and we "enter" the station** (layered parallax). **Hand-off to Works (option B, 2 Dec):** a card flies out of the scene, flips and lands in the hand on the desk; that card is project 01. |
| 02 | **Works** | ✅ **Framing chosen (2 Dec, replaces the station concourse): the wooden desk** from the board reference. A hand at the bottom holds the projects as **playing cards** (each face designed for its product: corner rank + product symbol, centre illustration, name band; shared card back). In front of the hand, the selected project's **thumbnail lies on the desk**: an explainer illustration + title, role and a 2–3 line explanation, with "Read the case study" and "Read the conscious version". ← → arrows either side. "Don't have time to read?" as a round stamp on the desk. |
| 03 | **Decisions** | As in the brief: crimson background, parchment cards, "WHY I DID THIS". No board reference yet, so Claude proposes a layout when we reach it. |
| 04 | **Museum of Exploration** | **Stacked cards** on crimson (the framed-card wall reference). **On hover a card's info panel appears to its right**, like the collectible-card reference on the board. |
| 05 | **Short About** | Follows the About intro reference (photo left, DINESH., "A UX Designer & *Product Builder.*", chips, two CTAs). |
| 06 | **Closing / Footer** | Callback to the hero, with a **contact form** and the **DINESH name interaction** repeated as the sign-off element. |

**About page:** built as the right-hand board mock (`references/about-page.png`): intro → Journey ("The Roads That Shaped Me", sticky image + timeline) → Beyond Design ("A Few Things Outside the Pixels") → closing footer.

### Notes from the board that still apply
- The hero splits naturally into ~7 depth layers: sky → back clouds → station + monuments → mid clouds → character → front waves → name.
- The **DINESH hover sheet** (`hero-name-hover-states.png`): idle monochrome; each letter lights up with its own colour + icon (D orange headphones · I purple coffee · N blue laptop · E yellow bulb · S pink camera · H teal mountain).
- **"Don't have time to read? Read the conscious version"** = a short version of every case study.
- A portrait crop of the hero exists, so mobile gets its own composition.
- About mock details: top nav (DINESH. / Works / Decisions / Explorations / About), right-edge dot rail, post-box contact.

> The reference images include third-party work (São Geraldo poster, HAPE card, ticket mockups, posters). They are **direction only** and must never ship on the site.

## 5. Technical stack: review and recommendation

In plain terms: the proposed stack is a good fit. I'd keep it, with five small adjustments.

| Piece | Verdict | Why, in plain language |
|---|---|---|
| **Next.js (App Router)** | ✅ Keep | Builds every page ahead of time as fast static HTML, handles image optimisation and fonts, and deploys to Vercel with zero config. |
| **React + TypeScript** | ✅ Keep | TypeScript catches mistakes such as a project missing its `slug` before the site goes live. |
| **Tailwind CSS** | ✅ Keep | Design tokens (colours, spacing) live in one CSS file and are used everywhere. Changing `crimson` once updates the whole site. |
| **Motion for React** | ✅ Keep | Hovers, reveals, page transitions, and **card drag physics**. It has springs, inertia and drag elasticity built in. |
| **GSAP + ScrollTrigger** | ✅ Keep, scoped | Only for scroll-choreographed scenes: hero parallax, closing parallax, pinned sections. GSAP is free for all uses, including its bonus plugins. |
| Physics engine (Matter.js etc.) | ❌ Don't add | The card fan doesn't need real collision physics. Motion's springs and drag give the "inertia, resistance, settle" feel at a fraction of the weight. |
| Smooth-scroll library (Lenis) | ⏸ Decide in R03 | Adds a "buttery" feel to parallax but can hurt accessibility and trackpad feel. We'll test with and without it on the real hero. |
| **MDX for case studies** | ➕ Add | Case studies are long writing with images. Writing them as Markdown files (with the ability to drop in custom components) is much nicer than TypeScript objects. `projects.ts` keeps the short metadata (title, cover, tags). |
| **Contact form** | ➕ In footer | Confirmed by Dinesh. Built with a Next.js *server action* (a tiny piece of code that runs on Vercel, not in the browser) that sends the message to your inbox through **Resend** (free tier). Spam protection: a hidden honeypot field + rate limit. No database needed. |
| **Vercel Analytics** | ➕ Optional | Free and privacy-friendly. Tells you which case studies people actually open. |
| CMS, database, auth | ❌ Not needed | Content changes through Git. Revisit only if updating via code becomes a pain. |

Exact package versions are checked at the start of Release 01 and pinned. No "latest" guesses.

## 6. Key technical challenges (and how we handle them)

1. **Hero parallax needs layered artwork.** This is the biggest risk. A single flattened illustration *cannot* do parallax: you need each depth layer as a separate transparent image, painted with extra "bleed" behind the edges so gaps don't show when layers move. → Asset item A1. Until layers exist, R02 ships a static hero.
2. **GSAP and Motion fighting over the same element.** Both libraries move things by setting `transform`. If both touch one element, it jitters. → Rule: *one element, one animation owner*. GSAP owns scroll scenes, and Motion owns everything else (see ANIMATION_SPECIFICATION §2).
3. **Mobile scroll quirks.** iOS Safari's address bar resizes the viewport mid-scroll, which breaks naive full-screen pinned scenes. → Use `svh`/`dvh` units, fewer layers on mobile, and a simpler, shorter hero scroll.
4. **Card fan drag vs page scroll on touch.** Dragging a card sideways can fight vertical scrolling. → Lock drag to the horizontal axis and use swipe thresholds. Arrows and keyboard (← →) are always available, so drag is a bonus and never the only way.
5. **Journey "change image on hover".** Hover alone fails for keyboard users, touch users, and people who scroll without moving the mouse. → The active checkpoint follows **scroll position** by default. Hover, focus and tap override it. On mobile, each checkpoint shows its own image inline.
6. **Performance with heavy illustrations.** Engraving textures are detail-heavy and can be big files. → AVIF/WebP via `next/image`, preload only the hero's first-visible layers, lazy-load everything below the fold, and keep the paper texture as one small tiling image. Target: Lighthouse ≥ 90 on mobile.
7. **The "DINESH" lettering is art, not text.** Screen readers and search engines can't read an image. → A real `<h1>` ("Dinesh Kumar S, UX Designer & Product Builder") is in the page, and the lettering is decorative on top.
8. **Reduced motion.** Every scroll scene gets a still version. Nothing important lives *only* inside an animation.

## 7. Release plan (summary)

Full detail in [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md).

| Release | Ships | Public? |
|---|---|---|
| **R01 Foundation** | Repo, Vercel, tokens, fonts, nav, footer, layout rules, "coming soon" home | Preview URL |
| **R02 Portfolio MVP** | Static hero, Works (arrows, no physics yet), 2 case studies with conscious versions, Decisions, About preview, contact + resume | ✅ **First public launch** |
| **R03 Signature interactions** | Hero parallax + name hover, card fan physics, decision reveals, explorations wall, closing parallax | ✅ |
| **R04 About experience** | /about: journey, Beyond Design, contact | ✅ |
| **R05 Continuous** | More work, experiments, polish, performance | ✅ |

> Change from the brief: the brief doesn't list **Explorations** in any release. I've placed a simple version in R03 (the wall) because it's mostly cards and content. It could also move to R02 if you have 3 or more items ready.

## 8. Open questions

Resolved: Works framing (wooden desk + hand of playing cards; station concourse dropped 2 Dec), launch projects (Decathlon gamification + Block, neither is Syncfusion work, so no NDA), hero scene (Chennai Central + monuments), Explorations layout (stacked cards, info on hover), About page (as board), footer (contact form + name interaction).

Still open (full list in [CONTENT_AND_ASSET_CHECKLIST.md](./CONTENT_AND_ASSET_CHECKLIST.md#open-questions)):
- **Q7** Domain name.
- **Q10** OK to create the private GitHub repo?
- **Fonts**: the foundation uses the recommended Fraunces + Inter. Swapping later is a one-line change.

## 9. Planning checkpoints

- [x] Dinesh has read the docs and confirmed direction (2 Dec)
- [x] Hero direction answered (Q1)
- [x] **Dinesh approved starting the foundation (R01)**
- [ ] Fonts confirmed (using recommendation meanwhile)
- [ ] GitHub repo: go-ahead to create it
- [ ] Before R02: Q7 (domain) answered
