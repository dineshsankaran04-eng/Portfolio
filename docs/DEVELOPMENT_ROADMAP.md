# Development Roadmap

> Staged releases, one section at a time. Part of the [Project Blueprint](./PROJECT_BLUEPRINT.md).
> No dates are set. Each release starts only when the previous one is reviewed and live.

## 1. How every section gets built (the loop)

For each section, in order:

1. **Plan** (in the thread): Claude restates the composition from your reference, lists components, responsive behaviour, assets needed and the approach. **You approve.**
2. **Static layout**: real content, real tokens, no animation. You review in a Vercel *preview link*.
3. **Refine**: typography, spacing, images. Iterate as many rounds as needed.
4. **Interact**: clicks, hovers, keyboard.
5. **Animate**: per [ANIMATION_SPECIFICATION](./ANIMATION_SPECIFICATION.md).
6. **Verify**: run it, screenshot desktop + mobile, compare against the reference, check the console, keyboard, reduced motion, production build and Lighthouse.
7. **Merge → production**. Only after you say "ship it".

### How Git and Vercel fit in (plain language)
- **GitHub** keeps every version of the code. Each section is built on its own **branch** (a safe copy). Nothing on the branch can affect the live site.
- **Pull request (PR)**: a proposal to merge a branch into the live version. Vercel automatically builds a **preview URL** for every PR, so you can click around the real thing on your phone before it goes live.
- **Merge = deploy.** When the PR is merged into `main`, Vercel publishes it to your domain in about a minute. Every merge is a checkpoint you can roll back to instantly.

## 2. Releases

### R01 Foundation
**Goal:** a live, on-brand skeleton that every later section plugs into.

- [ ] Check current versions of Next.js, Tailwind, Motion, GSAP. Pin them.
- [ ] Create GitHub repo (*after your OK*) + connect Vercel + (optional) domain
- [ ] Folder structure per [COMPONENT_ARCHITECTURE](./COMPONENT_ARCHITECTURE.md)
- [ ] Tokens in `globals.css` (colours, type scale, spacing, themes)
- [ ] Fonts via `next/font`
- [ ] UI primitives: Button, Chip, Card, Eyebrow + a hidden `/styleguide` page to review them (it doubles as your living design-system page)
- [ ] Navigation (desktop + mobile menu), Footer, SkipLink
- [ ] Content files with placeholder entries + `site.ts`
- [ ] SEO basics: metadata, OG image, sitemap, robots
- [ ] Home page = nav + simple "coming soon" hero + contact links
- [ ] Lint, type-check and build run automatically on every PR

**Done when:** you can open the live URL on your phone, see the right fonts, colours and nav, and the styleguide page looks like your Figma.

### R02 Portfolio MVP (first public launch)
**Goal:** a professional, usable portfolio, even without the fancy motion.

- [ ] **Hero, static**: final art (single image or flattened layers), DINESH lettering, real `<h1>`, mobile portrait crop
- [ ] **Works**: featured panel + card fan, click/arrow/keyboard selection, CSS transitions
- [ ] **Case study page template** (MDX) + **2 case studies** + their **conscious versions** + toggle
- [ ] **Decisions**: 3–5 decision cards
- [ ] **About preview** (shared AboutIntro)
- [ ] **Closing/contact**: static closing scene + contact form (Resend) + links + resume
- [ ] Simple reveals only
- [ ] Accessibility pass (keyboard, contrast, alt text) + Lighthouse ≥ 90

**Done when:** a recruiter on a phone can understand who you are, open two case studies, and email you, all in under 2 minutes.

### R03 Signature interactions
**Goal:** the "wow" layer, added on top without breaking R02.

- [ ] Hero layered parallax (needs layered art: asset A1)
- [ ] DINESH per-letter hover (needs letter art: asset A2)
- [ ] Card fan drag physics + inertia
- [ ] Decision card reveals
- [ ] **Museum of Exploration** card stack + hover info panel *(not in the brief's release list; placed here)*
- [ ] Closing reverse parallax
- [ ] Smooth-scroll decision (test with/without Lenis)
- [ ] Reduced-motion + mobile fallbacks for all of the above
- [ ] Performance check on a real mid-range phone

### R04 Full About experience
- [ ] `/about` page shell + SectionRail
- [ ] AboutIntro reuse
- [ ] Journey: sticky image + timeline + detour nodes + mobile version
- [ ] Beyond Design cards
- [ ] About contact ("Let's Make Something" + post box)
- [ ] Nav "Know more about me" goes live; page transitions

### R05 Continuous expansion
- More case studies and decisions (just new content entries)
- New experiments in Explorations
- Contact form (if wanted), analytics review, performance tuning
- New interactions, each through the same plan → preview → ship loop

## 3. Suggested order inside R02

Works and case studies first (they carry the most value), then Decisions (depends on case studies existing), then About preview and Closing, then Hero last (the art is most likely to still be changing).

## 4. Safety nets

- `main` is always deployable. Never push straight to `main`.
- Every section is a separate PR, so a mistake affects one section only.
- Vercel "Instant Rollback" if something slips through.
- Automated checks (type-check, lint, build) must pass before merge.
