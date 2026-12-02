# Hero Asset Prompts

> Layer-by-layer image prompts for the hero (and the pieces it shares with Works and the closing scene).
> Part of the [asset plan](./CONTENT_AND_ASSET_CHECKLIST.md#image-asset-strategy-claude-cant-generate-images). Reference: `references/hero.png`.

## How this works

Your current hero image is one flat picture. For parallax, every depth layer has to be a **separate image with a transparent background**, and each layer must be **painted complete**, including the parts that are normally hidden behind other layers. When layers move apart on scroll, those hidden parts become visible.

**Your job:** generate each layer below and upload the results to this thread.
**My job:** remove leftover backgrounds, line the layers up against your original hero, extend edges, match colours to the palette exactly, export small web files (AVIF/WebP) and build the scene.

### Before you start

1. **Use your current hero image as the style reference for every prompt.**
   - *ChatGPT / GPT image:* upload `hero.png` in the same chat, then paste each prompt. Ask for a **transparent background** (it supports this natively, so use it where possible).
   - *Midjourney:* add `--sref <your hero image URL> --sw 300` plus the `--ar` given per layer. Midjourney can't do transparency, so use the **flat green background** version of the prompt.
   - *Firefly / others:* use the style/reference image option with the same image.
2. **Do one layer per chat message** and keep everything in one conversation, so the style stays consistent.
3. **Generate 3–4 options per layer** and upload your favourite (or all of them, and I'll help pick).
4. **Highest resolution available.** Upscale if your tool offers it. Aim for at least 3000px on the long side.

### The style block (already included in every prompt)

> *vintage copperplate engraving illustration, fine cross-hatching and etched line work, printmaking texture, limited palette of vivid crimson red (#F0051A), warm parchment cream (#F8E6C8) and deep navy ink (#10152B), high detail, editorial poster art, no text, no watermark, no signature*

### If a layer can't have a transparent background

Swap the end of the prompt for: **"isolated on a perfectly flat solid pure green background (#00FF00), no shadows on the background, no green in the subject."** I'll key the green out cleanly. Green is safe because there's none in the palette.

---

## The layers (back → front)

| # | File name | Shape | Background |
|---|---|---|---|
| L1 | `hero-sky.png` | 16:9, extra tall is fine | Full image (no transparency) |
| L2 | `hero-station.png` | 16:9 | Transparent, **entrance arch keyed out** |
| L3 | `hero-landmark-left.png` | 2:3 portrait | Transparent |
| L4 | `hero-landmark-right.png` | 2:3 portrait | Transparent |
| L5 | `hero-clouds-mid.png` | 3:1 wide strip | Transparent |
| L6 | `hero-character.png` | 2:3 portrait | Transparent |
| L7 | `hero-waves-front.png` | 3:1 wide strip | Transparent |
| W1 | `works-concourse.png` | 16:9 | Full image (what you see *through* the entrance) |
| C1 | `closing-sky-dusk.png` | 16:9 | Full image (closing scene) |

**What you don't need to generate:**
- **A separate mobile version.** I recompose the same layers into a portrait layout in code.
- **A whole closing scene.** It reuses L2–L7, re-tinted to dusk in code. Only its sky (C1) is new.

---

### L1 · Sky (furthest back, moves least)

```
A dramatic vivid crimson red sky filling the entire frame, with large swirling engraved clouds in cream and pale red curling in from the top-left and top-right corners, the centre of the sky left calmer and more open, clouds rendered with fine etched contour lines like a copperplate engraving. No buildings, no ground, no people, sky only. Vintage copperplate engraving illustration, fine cross-hatching and etched line work, printmaking texture, limited palette of vivid crimson red (#F0051A), warm parchment cream (#F8E6C8) and deep navy ink (#10152B), high detail, editorial poster art, no text, no watermark, no signature. Wide 16:9 composition with extra sky at the top and bottom.
```
Midjourney: `--ar 16:9`

### L2 · Chennai Central station (the building you "enter")

```
Chennai Central railway station, front elevation, centred and symmetrical, the tall central clock tower with its pointed spire and clock face, red brick and cream stone Indo-Saracenic Gothic architecture, arched colonnades on both wings, corner towers, a "CHENNAI CENTRAL" signboard on the right wing. The building is shown COMPLETE from spire to ground level including the full base and steps. The large central entrance archway at the base of the clock tower is wide open and its opening is filled with flat solid pure green (#00FF00). Vintage copperplate engraving illustration, fine cross-hatching and etched line work, printmaking texture, limited palette of vivid crimson red (#F0051A), warm parchment cream (#F8E6C8) and deep navy ink (#10152B), high detail, editorial poster art, no other text, no watermark, no signature. Building only, no sky, no clouds, no people, no trees, isolated on a transparent background.
```
Midjourney: `--ar 16:9`, and use the green-background ending.

> **Why the green archway matters:** on scroll, the camera zooms into this entrance. I make the arch opening see-through, so the Works concourse (W1) appears *through* the doorway, and the visitor literally walks into the station. Make sure the arch is big and clearly visible.

### L3 · Left landmark

```
The Anna Memorial at Marina Beach Chennai, the curved elephant-tusk style arch monument, seen from a slight angle, complete with its base. Vintage copperplate engraving illustration, fine cross-hatching and etched line work, printmaking texture, limited palette of vivid crimson red (#F0051A), warm parchment cream (#F8E6C8) and deep navy ink (#10152B), high detail, editorial poster art, no text, no watermark, no signature. Monument only, no sky, no ground, no people, isolated on a transparent background.
```
Midjourney: `--ar 2:3`

> In your current hero this is the curved, tusk-like sculpture on the left. If you meant a different monument, tell me and I'll rewrite this prompt.

### L4 · Right landmarks

```
The Chennai Marina lighthouse with bold red and white horizontal stripes, and a tall coconut palm tree leaning in front of it to the left, both complete from top to base. Vintage copperplate engraving illustration, fine cross-hatching and etched line work, printmaking texture, limited palette of vivid crimson red (#F0051A), warm parchment cream (#F8E6C8) and deep navy ink (#10152B), high detail, editorial poster art, no text, no watermark, no signature. Lighthouse and palm only, no sky, no ground, no people, isolated on a transparent background.
```
Midjourney: `--ar 2:3`

### L5 · Mid cloud bank (hides the base of the buildings)

```
A long horizontal bank of billowing engraved clouds in warm parchment cream with fine etched contour lines and shading toward the bottom, the top edge forming soft rounded puffs, the bottom edge flat and continuous, seamless on the left and right edges. Vintage copperplate engraving illustration, fine cross-hatching and etched line work, printmaking texture, limited palette of vivid crimson red (#F0051A), warm parchment cream (#F8E6C8) and deep navy ink (#10152B), high detail, editorial poster art, no text, no watermark, no signature. Clouds only, isolated on a transparent background.
```
Midjourney: `--ar 3:1`

### L6 · The character

```
A young South Indian man with short wavy hair seen from behind, standing confidently with both arms stretched wide open, wearing a casual dark shirt with rolled sleeves and trousers, full body visible from head to shoes, rendered mostly in deep navy ink with fine engraved highlights in cream. Vintage copperplate engraving illustration, fine cross-hatching and etched line work, printmaking texture, limited palette of vivid crimson red (#F0051A), warm parchment cream (#F8E6C8) and deep navy ink (#10152B), high detail, editorial poster art, no text, no watermark, no signature. Figure only, no ground, no background, isolated on a transparent background.
```
Midjourney: `--ar 2:3`

> **Full body matters.** In the current image the legs disappear into the waves. When the waves move away on scroll, the legs must already be there.

### L7 · Front waves (closest to camera, moves most)

```
A long horizontal band of stylised rolling ocean waves in the style of a vintage engraving, several overlapping wave crests in cream with fine etched contour lines, getting darker toward the bottom and fading into solid deep navy ink at the very bottom edge, seamless on the left and right edges. Vintage copperplate engraving illustration, fine cross-hatching and etched line work, printmaking texture, limited palette of vivid crimson red (#F0051A), warm parchment cream (#F8E6C8) and deep navy ink (#10152B), high detail, editorial poster art, no text, no watermark, no signature. Waves only, top edge isolated on a transparent background.
```
Midjourney: `--ar 3:1`

---

### W1 · Works concourse (seen through the entrance)

> ⚠️ **Dropped 2 Dec**: Works is now a wooden desk, and the hero hands off with a card flying into the hand. Kept here for reference only; the hero still shows this through the arch until the exit is reworked.

```
The grand interior concourse of a historic Indian railway station, viewed from the entrance looking in, tall arched iron-and-glass roof, long platforms receding into the distance, a large empty rectangular board hanging high in the centre where a departures board would be, warm light falling through the roof, very few people as small silhouettes. Vintage copperplate engraving illustration, fine cross-hatching and etched line work, printmaking texture, limited palette of vivid crimson red (#F0051A), warm parchment cream (#F8E6C8) and deep navy ink (#10152B), high detail, editorial poster art, no text, no watermark, no signature. Keep the lower third calm and uncluttered.
```
Midjourney: `--ar 16:9`

> I build the departures board and the ticket cards in code on top of this, so the board area should stay **empty**, and the lower third stays calm for the hand of tickets.

### C1 · Closing sky at dusk

```
The same dramatic engraved sky as the reference but at dusk turning to night, deep navy ink sky (#10152B) fading to a band of deep crimson near the horizon, swirling engraved clouds in muted cream and dusty red, a few small engraved stars at the top. Vintage copperplate engraving illustration, fine cross-hatching and etched line work, printmaking texture, high detail, editorial poster art, no buildings, no ground, no people, no text, no watermark, no signature. Wide 16:9 composition.
```
Midjourney: `--ar 16:9`

---

## The DINESH lettering (12 small files)

The board already shows the design: an idle monochrome set plus a coloured version of each letter. Best format is **SVG**. If you drew these in Figma or Illustrator, just export them (no prompts needed):

| File | Contents |
|---|---|
| `name-D-idle.svg` … `name-H-idle.svg` | 6 letters, monochrome engraved style |
| `name-D-color.svg` … `name-H-color.svg` | 6 letters in their colours: D orange headphones, I purple coffee, N blue laptop, E yellow bulb, S pink camera, H teal mountain |

Export each letter at the **same height** with its own tight bounding box. If they only exist as AI images, upload them anyway and I'll cut them up.

---

## Checklist

- [ ] L1 Sky
- [ ] L2 Station (green archway)
- [ ] L3 Left landmark (confirm it's the Anna Memorial)
- [ ] L4 Lighthouse + palm
- [ ] L5 Mid clouds
- [ ] L6 Character (full body)
- [ ] L7 Front waves
- [ ] W1 Concourse interior
- [ ] C1 Dusk sky
- [ ] DINESH letters (12)

**You don't need all of them before I start.** As soon as L1, L2 and L6 arrive I can build a first moving version with placeholders for the rest, and you'll see the scroll effect early.
