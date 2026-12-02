# Animation Specification

> Every motion moment, who drives it, and what happens when motion is off. Part of the [Project Blueprint](./PROJECT_BLUEPRINT.md).
> All timings are **starting values** to tune together in the browser.

## 1. Motion principles

1. **Motion explains, never decorates.** Every animation either shows depth (hero), shows choice (cards), or guides reading (reveals).
2. **Printed, not plastic.** The art is engraving and print, so motion should feel weighty: paper, cards, wood. No bouncy cartoon springs, and no glows.
3. **Scroll is the camera.** Big cinematic moments are tied to scroll position, so the visitor is always in control. No auto-playing sequences that lock the page.
4. **Never block content.** Text is readable before any animation finishes. No "wait for the intro".
5. **One owner per element** (see §2).

## 2. Which library does what

| Library | Owns | Why |
|---|---|---|
| **GSAP + ScrollTrigger** | Hero parallax, closing parallax, any **pinned** scene | Best-in-class at "as you scroll from A to B, move these 7 layers at 7 speeds". Precise, and handles pinning. |
| **Motion for React** | Hovers, taps, reveals on enter, card drag + springs, image crossfades, page transitions, mobile menu | Built for React state. Springs and drag physics are native. |
| **Plain CSS** | Button hovers, focus rings, colour changes, simple transitions | Free, zero JavaScript. |

**Golden rule:** if GSAP moves an element, Motion doesn't touch it, and vice-versa. When both are needed (e.g. a hero layer that parallaxes *and* reacts to hover), wrap it: the outer `<div>` belongs to GSAP and the inner one to Motion.

## 3. Shared motion tokens

| Token | Value | Use |
|---|---|---|
| `ease-print` | `cubic-bezier(0.22, 1, 0.36, 1)` | Default ease-out for reveals |
| `ease-ink` | `cubic-bezier(0.65, 0, 0.35, 1)` | In-out for crossfades |
| `dur-fast` | 150ms | Hovers, presses |
| `dur-base` | 300ms | Most UI transitions |
| `dur-slow` | 600ms | Reveals, image crossfades |
| `spring-card` | stiffness 260, damping 26, mass 1 | Card settle (weighty, minimal bounce) |
| `spring-tilt` | stiffness 150, damping 18 | Exhibit card tilt |

## 4. Moment-by-moment spec

### 4.1 Hero: walk into the station (GSAP) · built 2 Dec
- Full-screen, under a transparent navigation. Pinned for ~230% of the viewport height (170% on mobile), scrub 1.
- **Phase 1, arrive (0 → 0.45):** waves, the name, the front clouds, mist and back clouds sink away (nearest first),
  revealing an engraved forecourt. The character walks to the arch, shrinks to door height and steps in.
- **Phase 2, enter (0.3 → 1):** a single camera push. Every camera layer scales around the **arch centre**,
  with depth factors sky 0.22, station/forecourt 1, landmarks 1.12. The zoom is exponential, so it feels constant.
  The concourse is always visible *through* the arch: a clip that follows the arch, with the concourse itself
  scaling 0.42 → 1 for inner depth.
- **Exit (0.88 → 1):** ⚠️ to be reworked for the desk direction (option B, 2 Dec): one card flies out of the scene, flips over and lands in the hand on the Works desk; it is project 01, so it is also the first featured project. Mobile + reduced motion: simple fade. Previously the concourse faded to crimson.
- Positions live in `components/home/hero/hero.css` (16:9 desktop canvas, 9:16 mobile canvas, both "cover").
- **Reduced motion:** no pin, a still composition.

### 4.2 DINESH name · Dinesh's own component, ported 2 Dec
- Source: `components/shared/dinesh-name/` (artwork in `letters.ts`, styles in `dinesh-name.css`).
- Hover, focus or tap a letter: squash-and-stretch pop, the subject breaks out of the letter,
  starburst + ring + sound-effect word, the neighbours dim and shift, and the caption swaps.
- Autoplay pops each letter once when first seen (stops on interaction; off for reduced motion).
- Hero: no backdrop, on the waves. Footer: full black comic backdrop.

### 4.3 Works: card fan (Motion) · basic R02, physics R03
> Framing (2 Dec): **wooden desk**. A hand holds the projects as playing cards; the selected project's thumbnail lies on the desk in front of it. When the featured project changes, the old thumbnail slides off the desk and the new one is set down (`dur-slow`, `ease-print`; reduced motion = crossfade).
- **Open**: clicking/tapping the already-selected card opens its case study (as does the thumbnail's button).
- **Layout**: cards in an arc, each rotated around a pivot below the hand (−24° … +24°). The selected card is lifted (y −40px, rotate 0, scale 1.1, full colour), and the others are dimmed slightly.
- **Select (click/tap/Enter)**: the selected card springs up (`spring-card`), the previous one returns to the fan, and the featured panel crossfades + slides (`dur-slow`) to the new project.
- **Arrows / ← → keys**: same as selecting the next or previous card. Wraps around.
- **Drag** (R03): drag horizontally on the fan.
  - Resistance: `dragElastic 0.15`, so it feels like cards on wood, not ice.
  - Release: velocity decides how many cards to skip (fast flick = 2–3, slow = 1), then springs to settle.
  - While dragging, cards rotate slightly in the direction of movement (±4°) and "catch up" with a small delay, which reads as inertia.
- **Hover** (desktop): non-selected card peeks up 12px.
- **Mobile**: the same hand, with smaller cards. Swipe sideways (vertical swipes still scroll the page) or tap a card; arrows are hidden. The print stacks: picture on top, text below.
- **Built (2 Dec)**: layout, click/arrows/keys and the drag + tilt are in. Empty spots in the hand show card backs. The hand is a code-drawn thumb until the illustration (W10) arrives.
- **Reduced motion**: instant swaps, crossfade only.
- **R02 version**: same layout, click + arrows, CSS transitions only. Physics is added in R03 without changing the layout.

### 4.4 "Read the conscious version" toggle · R02
- On the case study page: toggles between full and short content. Content crossfades (`dur-base`), and the scroll position resets to the top of the article. The choice is remembered for the session.

### 4.5 Decisions: card reveals (Motion) · R03
- Each card: as it enters the viewport, it slides up 32px + fades in (`dur-slow`, `ease-print`). The screenshot inside follows with a 100ms delay and a slight scale 0.96 → 1.
- "WHY I DID THIS" label: a small underline draws in.
- **No pinning, no horizontal scroll-jacking.** The brief asks for a vertically scrollable, 15–30 second read, so normal scroll is best for readability.

### 4.6 Museum of Exploration: card stack (Motion) · R03
- Cards sit in a loose stack/staggered pile on crimson, each slightly rotated.
- **Hover / focus a card**: it lifts out of the stack (y −24px, rotate → 0, scale 1.04), and its **info panel slides in from the right** (title, type, blurb, link), as in the collectible-card reference. Optional soft sheen + tilt toward the cursor (max 8°).
- **Leave**: card settles back into the stack (`spring-card`), panel fades.
- **Touch**: tap to lift + show info (below the card on mobile). Tap elsewhere to close.
- **Reduced motion**: no tilt/sheen, panel just appears.

### 4.7 About intro (Motion) · R02/R04
- Simple reveal: photo panel slides in from the left, text from the right, and chips stagger 40ms.

### 4.8 Journey: sticky image + timeline (Motion, scroll-observed) · R04
- **Desktop**: the left image is `position: sticky`. The active checkpoint is decided by **which checkpoint is nearest the vertical centre of the screen** (IntersectionObserver). Hover or keyboard focus overrides it while active.
- **Image change**: crossfade 400ms + slight scale 1.02 → 1, `ease-ink`. The next image is preloaded.
- **Timeline line**: a crimson line "fills" down the track as you scroll (scroll-linked height).
- **Active checkpoint**: crimson fill (like "Syncfusion (Present)" in the mock), and the others are parchment.
- **Detour nodes**: smaller dot, no image change (or a small inline thumbnail), slightly indented.
- **Mobile**: single column. Each checkpoint has its own image inline, tap to expand the description. No sticky panel.
- **Reduced motion**: instant image swap, no line fill animation.

### 4.9 Beyond Design (Motion) · R04
- Cards sit slightly rotated (like the mock). On hover they straighten and lift. They may include a small humorous detail reveal (e.g. the back of the card flips to a fun fact, which is an optional idea).

### 4.10 Closing scene (GSAP) · R03
- **Mirror of the hero**: the same skyline at dusk/night (navy sky). Layers move in **reverse**: as you scroll *into* it, the front waves rise up from below and the building recedes (scale 1.2 → 1). The camera "walks back out".
- The contact form + links slide in at the end, and the **DINESH name interaction** returns as the sign-off (same component and behaviour as §4.2).
- **Mobile / reduced motion**: static scene + ticket.

### 4.11 Page transitions · R04
- Home ↔ About ↔ case studies: a short crimson "curtain" wipe or a crossfade (≤ 400ms). Must not delay content. Kept simple deliberately.

## 5. Performance rules

- Only animate `transform` and `opacity` (cheap for the browser). Never animate `width`, `top` or `box-shadow` per-frame.
- Big layers get `will-change: transform` **only while their scene is active**.
- Hero and closing scenes pause when off-screen.
- Target: 60fps on a mid-range laptop and smooth on a 3-year-old Android phone. If it stutters on the phone, the phone gets fewer layers.

## 6. Reduced motion and fallbacks

When the visitor's system says "reduce motion":

| Moment | Becomes |
|---|---|
| Hero / closing parallax | Static illustration |
| Card fan physics | Instant select, crossfade |
| Reveals | Content just appears |
| Tilt / sheen | Off |
| Journey image | Instant swap |
| Name hover | Colour swap only, no scale/rotate |

Everything stays fully usable. No information exists *only* in motion.
