# Component Architecture

> How the site is broken into building blocks. Part of the [Project Blueprint](./PROJECT_BLUEPRINT.md).

## 1. The mental model (plain language)

Think of it like a Figma file:

- **Primitives** (`components/ui/`) are your base components: Button, Chip, Card, Eyebrow. Used everywhere, they know nothing about Dinesh.
- **Sections** (`components/home/`, `components/about/`) are your frames: HeroSection, WorksSection. Each is self-contained. Editing Works can't break Decisions.
- **Content** (`content/`) is your copy deck. Text, project info, timeline entries. Sections *read* content, and never hard-code it.
- **Motion** (`components/motion/`) is your prototype interactions. Reusable animation wrappers (Reveal, Parallax) that any section can use.

Rule of thumb: **to change words, edit `content/`. To change look, edit tokens or the section. To change motion, edit the motion file.**

## 2. Folder structure

> **As built in R01:** each section has its own folder, e.g. `components/home/hero/HeroSection.tsx` + `hero.css`, and `components/about/journey/JourneySection.tsx`. Section-local CSS is plain CSS scoped with `[data-section="hero"] …` (CSS Modules don't work with the Tailwind Turbopack loader). Primitives built so far: Button, Eyebrow, Chip, Card, Placeholder, Section, ContactLinks, AboutIntro, Reveal, the GSAP setup and motion tokens. The tree below is the target.

Adjusted from the brief. Changes are marked ➕ / ✏️ with the reason.

```
app/
  actions/contact.ts         ➕ Server action: validates + sends the contact form via Resend
  styleguide/page.tsx        ➕ Living design-system page (hidden from nav and search)
  layout.tsx                 Fonts, <Navigation>, <Footer>, metadata, skip-link
  page.tsx                   Homepage: stacks the 6 home sections in order
  globals.css                Design tokens (@theme) + base styles
  not-found.tsx              ➕ Styled 404
  about/page.tsx
  projects/[slug]/page.tsx   Reads the MDX file for that slug
  sitemap.ts, robots.ts      ➕ SEO, auto-generated from content
  opengraph-image.tsx        ➕ Share-card image (link previews on LinkedIn)

components/
  layout/
    Navigation.tsx           Desktop bar + mobile menu
    Footer.tsx               Small legal/meta footer (the big closing scene is a section)
    SectionRail.tsx          ➕ Right-edge dot navigation (About page)
    SkipLink.tsx             ➕ "Skip to content" for keyboard users
  ui/                        ➕ Primitives (the brief didn't list these, but every section needs them)
    Button.tsx               variants: primary | secondary | ghost; icon slot
    Chip.tsx
    Card.tsx
    Eyebrow.tsx
    Ticket.tsx
    ResponsiveImage.tsx      Wraps next/image with our defaults (blur placeholder, sizes)
  home/
    HeroSection.tsx
    hero/                    ➕ Hero is big enough to split
      HeroScene.tsx          The layered artwork (static in R02, parallax in R03)
      (name uses shared/NameLettering)
    WorksSection.tsx
    works/
      FeaturedProject.tsx    The thumbnail on the desk (explainer illustration + summary + CTAs)
      CardFan.tsx            The hand of cards (drag/physics in R03)
      ProjectCard.tsx
      ConsciousToggle.tsx    "Don't have time to read?" button
    DecisionsSection.tsx
    decisions/DecisionCard.tsx
    ExplorationsSection.tsx
    explorations/
      ExhibitStack.tsx       Stacked framed cards
      ExhibitCard.tsx        One card
      ExhibitInfo.tsx        Info panel that appears to the right on hover/focus/tap
    AboutPreview.tsx         → thin wrapper around shared/AboutIntro
    ClosingSection.tsx
  about/
    JourneySection.tsx
    journey/
      JourneyImage.tsx       Sticky left image (crossfades)
      JourneyTimeline.tsx    Right list
      Checkpoint.tsx         major | detour variants
    InterestsSection.tsx     "A Few Things Outside the Pixels"
    AboutContact.tsx
  shared/                    ➕ Used on both pages
    AboutIntro.tsx           ✏️ One component for homepage preview AND About page intro (brief asks they match; one component guarantees it)
    ContactBlock.tsx         Email / LinkedIn / socials / resume. One source, many layouts
    ContactForm.tsx          ➕ Footer form (name, email, message) → server action
    NameLettering.tsx        ➕ The DINESH letter interaction, used in the hero AND the footer sign-off
  motion/                    ✏️ renamed from "animations"
    Reveal.tsx               Fade/slide in on view (Motion)
    Parallax.tsx             Layer speed wrapper (GSAP)
    useCardPhysics.ts        Drag + spring hook (Motion)
    useReducedMotion.ts      One place to check the user's motion preference
    gsap.ts                  Registers GSAP plugins once

content/                     ✏️ renamed from "data" (it's editorial content, not app data)
  site.ts                    Name, role, email, socials, resume path, SEO defaults
  projects.ts                Project metadata (title, slug, tagline, cover, tags, year, isConceptual)
  projects/
    (case-studies.ts)        Full + "conscious" versions as content blocks (MDX not added yet: no new dependency needed)
  decisions.ts
  explorations.ts
  journey.ts
  interests.ts               ➕ Beyond Design cards

public/
  illustrations/hero/        Layer files (sky.avif, clouds-back.avif, …)
  illustrations/shared/      Cloud edges, paper texture, post box
  images/projects/<slug>/    Screenshots
  images/journey/            One image per checkpoint
  images/about/              Portrait, interest photos
  resume.pdf
  (fonts: loaded via next/font, no manual folder needed)

docs/                        ➕ These planning docs live here in the repo
CLAUDE.md
```

## 3. Content shapes

These are the "fields" each content item has, like component properties in Figma. TypeScript checks every entry has them.

```ts
// content/projects.ts
type Project = {
  slug: string;              // "invoice-redesign" → /projects/invoice-redesign
  title: string;
  category: string;          // "Enterprise SaaS", "Concept", …
  tagline: string;           // 1-line intro for the card
  year?: string;             // optional: never invented
  role: string;
  cover: Img;                // explainer illustration on the desk thumbnail
  summary: string;           // 2–3 lines: the problem and what changed
  cardImage: Img;            // centre illustration on the playing-card face
  cardSymbol: Img;           // product-specific "suit" symbol for the card corners
  isConceptual: boolean;     // if true, outcomes are labelled "intended", never "results"
  nda?: boolean;             // shows a "details limited by NDA" note
  order: number;
};

// content/decisions.ts
type Decision = {
  id: string;
  projectSlug: string;       // links to the case study (CTA)
  headline: string;          // "Killed the wizard. Kept one screen."
  problem: string;           // ≤ 40 words
  reasoning: string;         // ≤ 50 words
  image: Img;                // real screenshot
  outcome?: { text: string; kind: "measured" | "intended" };
};

// content/explorations.ts
type Exploration = {
  id: string;
  title: string;
  kind: "experiment" | "prototype" | "creative-code" | "ai" | "motion" | "design" | "build";
  blurb: string;
  thumb: Img;
  link?: { href: string; label: string };   // live demo, GitHub, video
  date?: string;
};

// content/journey.ts
type Checkpoint = {
  id: string;
  size: "major" | "detour";  // detours = small nodes (AI, tools, experiments)
  title: string;             // "Illuminei"
  label?: string;            // "First job"
  description: string;
  when?: string;             // left empty until Dinesh confirms
  image: Img;                // shown in the sticky left panel
  icon: string;
};
```

**Adding a new project / experiment / decision = adding one entry to a file.** No layout changes. That's how the brief's "expandable without redesign" requirement is met.

## 4. Section-by-section breakdown

| Section | Built from | Key responsive behaviour |
|---|---|---|
| Hero | HeroScene + HeroName + Navigation overlay | Desktop: landscape art, full parallax. Mobile: **portrait art** (from board), 3 layers max. |
| Works | FeaturedProject + CardFan + arrows + ConsciousToggle | Desktop: fan of 5–7 cards. Mobile: fan becomes a horizontal swipe row of cards, featured panel above. |
| Decisions | DecisionCard list in crimson | Desktop: 2-column card (text left, screenshot right), stacked vertically. Mobile: single column, image on top. |
| Museum of Exploration | ExhibitStack + ExhibitInfo | Desktop: stacked cards; hovering/focusing one fans it out and shows its info panel on the right. Mobile: swipe through the stack, info appears below the card. |
| About preview | shared/AboutIntro | Desktop: photo left, text right. Mobile: photo top, chips scroll horizontally. |
| Closing | ClosingSection + ContactForm + ContactBlock + NameLettering | Desktop: reverse parallax scene, form beside links. Mobile: static scene, stacked form. |
| Journey | JourneyImage (sticky) + JourneyTimeline | Desktop: 2 columns, sticky image. Mobile: single column, each checkpoint shows its own image, tap to expand. |
| Beyond Design | InterestsSection cards | Desktop: tilted card row. Mobile: swipe carousel. |
| Case study page | MDX + ConsciousToggle + next/prev project | Readable single column with wide image breakouts. |

## 5. Server vs client components (why it matters)

Next.js can send a section either as **finished HTML** (server component: fast, zero JavaScript) or as **HTML + interactive JavaScript** (client component). We keep most things on the server and only "hydrate" the interactive bits:

- Server (no JS): text blocks, case study bodies, Decisions content, footer, About text.
- Client (JS): HeroScene/HeroName, CardFan, ExhibitCard tilt, JourneyTimeline, Navigation mobile menu, ConsciousToggle, Reveal wrappers.

Result: fast first load, and animations only cost what they use.

## 6. Isolation rules

- A section never imports from another section's folder. Shared things go in `ui/`, `shared/` or `motion/`.
- A section never reads another section's state.
- Each section has its own `id` anchor for navigation.
- Each scroll animation cleans up after itself (GSAP `context().revert()`), so hot-reloading or navigating away never leaves ghost animations.
