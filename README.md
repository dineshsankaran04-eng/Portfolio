# Dinesh: Portfolio

Personal portfolio of Dinesh Kumar S, UX Designer & Product Builder (Chennai).

**Start with [`docs/PROJECT_BLUEPRINT.md`](docs/PROJECT_BLUEPRINT.md).** Rules for working in this repo are in [`CLAUDE.md`](CLAUDE.md).

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

| Page | What it is |
|---|---|
| `/` | Homepage (6 sections) |
| `/about` | About page |
| `/styleguide` | Living design system: every token and component |

## Before merging anything

```bash
npm run check      # lint + type-check + production build
```

## Where things live

| To change… | Edit |
|---|---|
| Words, projects, journey, links | `content/` |
| Colours, fonts sizes, spacing | `app/globals.css` (tokens) |
| Fonts | `app/layout.tsx` |
| One section's look | `components/home/<section>/` or `components/about/<section>/` |
| Animation timing | `components/motion/tokens.ts` |
