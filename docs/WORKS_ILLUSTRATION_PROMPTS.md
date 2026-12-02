# Works: thumbnail illustration prompts

The print on the Works desk follows Dinesh's thumbnail reference: a **rich isometric illustration on the left**,
a **big red title on the right**, a thin details line, then the short explanation.
The illustrations are route 1 (AI-generated from these prompts, then picked and cleaned up by Dinesh).

## How to make each one
1. Paste the prompt into your image tool (Midjourney, ChatGPT or Gemini). Generate 4–8 options.
2. Pick the one where the **idea of the project reads at a glance**. Detail matters less than the story.
3. Remove the background (Figma's "Remove background", or remove.bg) so it's a **transparent PNG**.
4. Export at **at least 1600 px wide**, 4:3. Send it in the thread; Claude drops it in
   `public/images/projects/<slug>/illustration.webp` and adds `illustration` in `content/projects.ts`.
   Until then, the desk shows the project's cover image framed like a photo.

**Palette for both** (keeps them in the site's red, cream and navy): crimson #D90012, cream #F8E6C8,
deep navy #10152B, plus one small accent per project. No text, no logos, no brand names in the image.

---

## 01 · Decathlon gamification: "Compete. Collect. Climb."

**What it must say:** running challenges earn coins, coins climb you up three reward tiers.

```
Isometric miniature diorama illustration of a running challenge world: a small circular running track wrapping around a giant smartphone standing upright, the phone screen shows a simple horizontal progress bar with three milestone dots. A cheerful young runner in a red t-shirt sprints along the track, trailing a stream of round gold coins. Behind the phone, a three-step winners' podium where each step carries a small crown badge (purple, gold, crimson), the top step holds a trophy. Around the base: a pair of running shoes, a water bottle, a small gift box, a finish-line flag, scattered coins. Clean vector illustration with soft shading and fine outlines, cosy and detailed like a collectible toy set, limited palette of crimson red #D90012, warm cream #F8E6C8 and deep navy #10152B with purple #4A1D96 accents, isolated on a plain flat cream background, no text, no logos, no watermark.
```
Midjourney: `--ar 4:3 --style raw`

---

## 02 · Block: "Work out anywhere, anytime"

**What it must say:** book one gym session at a time, wherever you are, without a subscription.

```
Isometric miniature diorama illustration of a tiny city block where each small building is cut open to show a different gym room inside: one with a treadmill, one with dumbbells and a bench, one with yoga mats. A map pin floats above each building, one pin highlighted in red. In the foreground a young traveller with a backpack and a gym bag walks between the buildings while looking at a large smartphone that shows a row of time-slot chips. A long paper subscription strip lies torn in half on the ground, its pieces turning into small single tickets. Clean vector illustration with soft shading and fine outlines, cosy and detailed like a collectible toy set, limited palette of crimson red #D90012, warm cream #F8E6C8 and deep navy #10152B with near-black #14121C and violet accents, isolated on a plain flat cream background, no text, no logos, no watermark.
```
Midjourney: `--ar 4:3 --style raw`

---

## Tips
- If the scene comes out too busy, add: *"fewer objects, more breathing room"*.
- If people look off, regenerate with *"small simple stylised figures"*.
- Keep both illustrations from the same tool and settings, so the two prints look like a set.
