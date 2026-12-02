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

### 4.1 Hero: layered entrance (GSAP) · R03
- **Setup**: section is 100svh. On desktop it's **pinned** for ~150% of the viewport height of scroll.
- **As the user scrolls** (progress 0 → 1):

| Layer (back → front) | Movement |
|---|---|
| Red sky | barely moves (y +5%), slight scale 1 → 1.05 |
| Back clouds | y +10%, drift outward |
| Building (Chennai Central / fortress) | **scales up 1 → 1.35** (the "entrance expands" / walking toward it) |
| Side landmarks (lighthouse, monument, palm) | scale up + drift outward left/right |
| Mid clouds | y +25%, opacity to 0.6 |
| Character | y +40%, slight scale, exits down |
| Front waves | y +70%, exits down fast |
| DINESH lettering | y +60%, fades by progress 0.6 |

- **End state**: the camera has "walked into" the building, and the frame fills with red sky/building detail that colour-matches the top of Works, so the hand-off is seamless.
- **Mobile**: no pin, 3 grouped layers (back / middle / front), shorter travel.
- **Reduced motion**: static composition, normal scroll.
- **Load-in** (first visit, ≤ 1.2s, R03): layers fade up from 8px stagger 80ms, back to front. Skipped on reduced motion, and never delays text.

### 4.2 Hero: DINESH per-letter hover (Motion) · R03
From `hero-name-hover-states.png`:
- **Idle**: monochrome engraved lettering.
- **Hover / focus a letter**: that letter swaps to its coloured version (D orange headphones, I purple coffee, N blue laptop, E yellow bulb, S pink camera, H teal mountain). Scale 1 → 1.08, rotate ±3°, the 3 small "pop" tick marks draw in (stroke animation, 200ms). Other letters stay idle.
- **Leave**: back to idle at `dur-base`.
- **Touch**: tap a letter to toggle it. Optionally, a slow auto-cycle through letters once on load to *teach* that they're interactive.
- **Keyboard**: letters are focusable buttons with labels like "D: music". Each letter can show a tiny tooltip about that interest ("I live in headphones").
- **Build note**: each letter = 2 SVGs (idle + colour), or 1 SVG with swappable fills. Needs 12 letter artworks.

### 4.3 Works: card fan (Motion) · basic R02, physics R03
> Framing: **station concourse**. A split-flap departures board on top, ticket cards in hand. When the featured project changes, the board's letters flip (split-flap, ~40ms per character, staggered; reduced motion = instant).
- **Works list (top)**: scrollable list of all works. Selecting an item there or a card in the hand changes the featured project; both stay in sync.
- **Layout**: cards in an arc, each rotated around a pivot below the hand (−24° … +24°). The selected card is lifted (y −40px, rotate 0, scale 1.1, full colour), and the others are dimmed slightly.
- **Select (click/tap/Enter)**: the selected card springs up (`spring-card`), the previous one returns to the fan, and the featured panel crossfades + slides (`dur-slow`) to the new project.
- **Arrows / ← → keys**: same as selecting the next or previous card. Wraps around.
- **Drag** (R03): drag horizontally on the fan.
  - Resistance: `dragElastic 0.15`, so it feels like cards on wood, not ice.
  - Release: velocity decides how many cards to skip (fast flick = 2–3, slow = 1), then springs to settle.
  - While dragging, cards rotate slightly in the direction of movement (±4°) and "catch up" with a small delay, which reads as inertia.
- **Hover** (desktop): non-selected card peeks up 12px.
- **Mobile**: fan flattens into a horizontal swipe row with scroll-snap. Physics is reduced to snap + subtle rotate.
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
