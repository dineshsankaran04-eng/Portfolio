# CLAUDE.md: Dinesh Portfolio

Standing rules for Claude when working in this repo. Read this first, every session.

## Who you're working with
Dinesh is a UX designer, not an experienced developer. Explain technical decisions in plain language, in terms of *why*. Prefer Figma analogies. Never hand over a big block of code without saying what it does and where it lives.

## Current phase
**R02 in progress.** Foundation approved 2 Dec 2026. Works (wooden desk + hand of cards) and the case study pages are built; other sections are still shells.
Build one section at a time, only when Dinesh asks for it. Hero is built (R03 level) and the DINESH name is Dinesh's own component, so keep its artwork as-is. (Update this line when the phase changes: `R01 → R02 …`)
Also read `AGENTS.md`: this Next.js version has its own docs in `node_modules/next/dist/docs/`. Check them before using an API.

## Source of truth
- `docs/PROJECT_BLUEPRINT.md`: what and why. Start here.
- `docs/DESIGN_SYSTEM.md`: tokens. Never hard-code colours, fonts or spacing.
- `docs/COMPONENT_ARCHITECTURE.md`: where things go.
- `docs/ANIMATION_SPECIFICATION.md`: motion values + library ownership.
- `docs/DEVELOPMENT_ROADMAP.md`: what's in the current release.
- `docs/CONTENT_AND_ASSET_CHECKLIST.md`: open questions + missing assets.
- `docs/references/`: visual references. Compare output against them.

If code and docs disagree, ask. If a decision changes, update the doc in the same PR.

## Stack
Next.js 16 (App Router, Cache Components on) · React 19 · TypeScript · Tailwind CSS 4 (tokens in `app/globals.css` `@theme static`) · Motion for React (`motion/react`) · GSAP + ScrollTrigger via `components/motion/gsap.ts` + `useGSAP` · MDX for case studies (added in R02) · Vercel.
Versions are pinned in `package.json`. Check docs for the pinned version before using an API.
**No new dependencies without asking Dinesh and explaining why.**

## Workflow (per section)
1. **Plan**: restate the composition from the reference, list components, responsive behaviour, assets and approach. Wait for approval.
2. **Implement**: static layout → typography/spacing → real content → interactions → animation.
3. **Verify**: `npm run check` (lint + type-check + production build). Then run the production server and screenshot desktop (1440×900) + mobile (390×844), full page, and compare with the reference. Check console errors, keyboard nav and `prefers-reduced-motion`. Fix before calling it done.
4. One section per branch and PR. Dinesh reviews the Vercel preview. Merge only on Dinesh's go-ahead.

## Code rules
- Work on **one section at a time**. Inspect existing files before editing.
- Never overwrite or regenerate unrelated sections. Never rewrite the whole site for a small change.
- Preserve existing interactions. If a change might affect another section, say so first.
- Content lives in `content/`. Sections never hard-code copy.
- Components use **semantic tokens** (`bg-surface`, `bg-card`, `text-fg`, `text-fg-muted`, `text-accent`, `border-line`), not raw colours.
- Every section is wrapped in `<Section name="…" theme="…">` and lives in its own folder (`components/home/<section>/`).
- Section-only styles go in that folder's `<section>.css`, and **every rule starts with `[data-section="<name>"]`**. That keeps experiments inside the section. (CSS Modules don't work with the Tailwind Turbopack loader here, so don't use `.module.css`.)
- Shared tokens live only in `app/globals.css`. Promote a local value to a token when a second section needs it.
- New tokens or primitives get added to `/styleguide` in the same change.
- Sections don't import from each other. Shared code goes in `components/ui`, `components/shared` or `components/motion`.
- Server components by default; `"use client"` only where interaction needs it.
- Images via `next/image` with explicit `sizes`. Hero layers preloaded, everything else lazy.

## Animation rules
- **One element, one owner**: GSAP owns scroll scenes (hero, closing, pins); Motion owns UI motion (hover, drag, reveals, crossfades); CSS owns simple transitions. Never both on one element. Nest wrappers instead.
- Animate only `transform` and `opacity`.
- Every GSAP scene uses `gsap.context()` and reverts on unmount.
- Every animation has a reduced-motion fallback and a mobile behaviour per the spec.
- Nothing essential exists only in motion. Hover is never the only way to reach content.

## Content rules
- Use real screenshots. Never generate fake UI.
- Never invent dates, metrics, employers or outcomes. Leave fields empty and ask.
- Conceptual projects: outcomes are "intended", never "results".
- Reference images in `docs/references/` contain third-party work. **Never ship them.**
- Illustrations only where they carry meaning.

## Quality bar
Responsive (390 → 1920) · keyboard navigable with visible focus · WCAG AA contrast · reduced-motion safe · Lighthouse ≥ 90 mobile · no console errors · production build passes.

## Git
- Never push to `main`. Branch per section: `feat/works-card-fan`, `fix/hero-mobile-crop`.
- Small commits with clear messages. Commits are checkpoints.
- Never deploy unverified changes.
