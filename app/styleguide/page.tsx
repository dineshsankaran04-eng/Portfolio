import type { Metadata } from "next";
import { Section, type Theme } from "@/components/shared/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button, ArrowUpRight, ArrowDown } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Card } from "@/components/ui/Card";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { NameLettering } from "@/components/shared/name-lettering/NameLettering";

/*
  STYLEGUIDE: the living design system. Every token and primitive, rendered with real code.
  Hidden from search engines and navigation. Visit /styleguide to review the system.
*/
export const metadata: Metadata = { title: "Styleguide", robots: { index: false, follow: false } };

const palette = [
  { family: "Crimson", note: "The lead colour", shades: ["400", "500", "600", "700", "800", "900", "950"], key: "crimson" },
  { family: "Parchment", note: "Paper & cards", shades: ["50", "100", "200", "300"], key: "parchment" },
  { family: "Sepia", note: "Engraving mid-tones", shades: ["400", "500", "700"], key: "sepia" },
  { family: "Ink", note: "Navy-black", shades: ["700", "800", "900", "950"], key: "ink" },
];

const nameAccents = [
  ["D", "name-d", "Music"],
  ["I", "name-i", "Coffee"],
  ["N", "name-n", "Laptop"],
  ["E", "name-e", "Ideas"],
  ["S", "name-s", "Camera"],
  ["H", "name-h", "Adventure"],
];

const typeScale = [
  ["text-hero", "Hero", "DINESH"],
  ["text-display", "Display", "The Roads That Shaped Me."],
  ["text-h2", "H2", "A UX Designer & Product Builder."],
  ["text-h3", "H3", "Simplified the export flow"],
  ["text-body-lg", "Body large", "I design digital experiences that are simple, useful and human."],
  ["text-body", "Body", "Each decision should be understandable within approximately 15–30 seconds."],
];

const spacing = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128];

function Block({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line py-12">
      <h2 className="text-h2">{title}</h2>
      {intro && <p className="mt-2 reading-width text-fg-muted">{intro}</p>}
      <div className="mt-8">{children}</div>
    </div>
  );
}

function ThemeDemo({ theme, title }: { theme: Theme; title: string }) {
  return (
    <Section name={`demo-${theme}`} theme={theme} className="rounded-[var(--radius-card)] border border-line">
      <div className="flex flex-col gap-5 p-6">
        <Eyebrow>{title} theme</Eyebrow>
        <h3 className="text-h3">
          Expressive serif, <em className="text-accent">with italics.</em>
        </h3>
        <p className="text-fg-muted">Secondary text sits here and stays readable.</p>
        <div className="flex flex-wrap gap-3">
          <Button icon={<ArrowUpRight />}>Primary</Button>
          <Button variant="secondary" icon={<ArrowDown />}>
            Secondary
          </Button>
        </div>
        <Card>
          <p className="text-label font-semibold uppercase tracking-[0.12em] text-accent">Why I did this</p>
          <p className="mt-2 font-display text-h3">Card on {title.toLowerCase()}</p>
        </Card>
      </div>
    </Section>
  );
}

export default function StyleguidePage() {
  return (
    <Section name="styleguide" theme="parchment">
      <div className="content-max py-16">
        <Eyebrow>Living design system</Eyebrow>
        <h1 className="mt-4 text-display">Styleguide.</h1>
        <p className="mt-4 reading-width text-body-lg text-fg-muted">
          Everything here is drawn by the real code, so what you see is exactly what the site uses. Change a token in{" "}
          <code className="font-mono text-sm">app/globals.css</code> and this page (and the whole site) updates.
        </p>

        <Block title="Colour" intro="Fixed core families. Sections choose how much of each to use.">
          <div className="grid gap-8">
            {palette.map((p) => (
              <div key={p.key}>
                <p className="font-semibold">
                  {p.family} <span className="font-normal text-fg-muted">· {p.note}</span>
                </p>
                <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7">
                  {p.shades.map((s) => (
                    <div key={s}>
                      <div
                        className="h-16 rounded-lg border border-line"
                        style={{ background: `var(--color-${p.key}-${s})` }}
                      />
                      <p className="mt-1 font-mono text-xs">
                        {p.key}-{s}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div>
              <p className="font-semibold">
                Name accents <span className="font-normal text-fg-muted">· DINESH lettering only</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {nameAccents.map(([l, k, label]) => (
                  <div key={l} className="flex w-24 flex-col items-center gap-1">
                    <div
                      className="flex size-16 items-center justify-center rounded-lg font-display text-h2 text-ink-950"
                      style={{ background: `var(--color-${k})` }}
                    >
                      {l}
                    </div>
                    <p className="font-mono text-xs">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Block>

        <Block title="Themes" intro="Every section picks one. The same components adapt automatically.">
          <div className="grid gap-6 lg:grid-cols-3">
            <ThemeDemo theme="parchment" title="Parchment" />
            <ThemeDemo theme="crimson" title="Crimson" />
            <ThemeDemo theme="ink" title="Ink" />
          </div>
        </Block>

        <Block title="Typography" intro="Fraunces (display) + Inter (body) + JetBrains Mono (tickets). Sizes scale smoothly with screen width.">
          <div className="grid gap-6">
            {typeScale.map(([cls, name, sample]) => (
              <div key={cls} className="grid gap-2 md:grid-cols-[10rem_1fr] md:items-baseline">
                <p className="font-mono text-xs text-fg-muted">
                  {name}
                  <br />
                  {cls}
                </p>
                <p className={`${cls} ${cls.includes("body") ? "" : "font-display font-bold"}`}>{sample}</p>
              </div>
            ))}
            <div className="grid gap-2 md:grid-cols-[10rem_1fr] md:items-baseline">
              <p className="font-mono text-xs text-fg-muted">Label</p>
              <Eyebrow>Why I did this</Eyebrow>
            </div>
            <div className="grid gap-2 md:grid-cols-[10rem_1fr] md:items-baseline">
              <p className="font-mono text-xs text-fg-muted">Mono</p>
              <p className="font-mono">ADMIT ONE · PLATFORM 02 · 10:45</p>
            </div>
          </div>
        </Block>

        <Block title="Components">
          <div className="flex flex-wrap items-center gap-3">
            <Button icon={<ArrowUpRight />}>Know more about me</Button>
            <Button variant="secondary" icon={<ArrowDown />}>
              Download resume
            </Button>
            <Button variant="ghost">Ghost link</Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["UX Design", "Product", "Indie Build", "Cinema", "Music"].map((c) => (
              <Chip key={c}>{c}</Chip>
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Card>
              <h3 className="text-h3">Card</h3>
              <p className="mt-2 text-fg-muted">Parchment surface, ink hairline, paper grain.</p>
            </Card>
            <Placeholder label="Placeholder" note="Stands in for artwork until the real asset arrives" className="min-h-40" />
          </div>
        </Block>

        <Block title="Name lettering" intro="Drawn fully in code. Hover, tab to, or tap each letter. Words live in content/name.ts.">
          <div className="grid gap-6 lg:grid-cols-2">
            <div data-theme="ink" className="rounded-[var(--radius-card)] p-6">
              <p className="mb-4 font-mono text-xs">tone=&quot;light&quot; (hero)</p>
              <NameLettering tone="light" id="sg-light" />
            </div>
            <div className="rounded-[var(--radius-card)] bg-[#111] p-6 text-parchment-100">
              <p className="mb-4 font-mono text-xs">tone=&quot;dark&quot; (board / footer)</p>
              <NameLettering tone="dark" id="sg-dark" />
            </div>
          </div>
        </Block>

        <Block title="Spacing" intro="4px base. Use these steps; one-off values are fine inside a section's own module.">
          <div className="flex flex-wrap items-end gap-4">
            {spacing.map((s) => (
              <div key={s} className="flex flex-col items-center gap-1">
                <div className="bg-crimson-600" style={{ width: s, height: s }} />
                <p className="font-mono text-xs">{s}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Textures" intro="Code-drawn, so no image files are needed.">
          <div className="grid gap-6 sm:grid-cols-3">
            <div data-theme="parchment" className="paper-grain relative h-32 rounded-lg border border-line p-3 text-sm">
              <span className="relative z-[2]">paper-grain on parchment</span>
            </div>
            <div data-theme="crimson" className="paper-grain relative h-32 rounded-lg p-3 text-sm">
              <span className="relative z-[2]">paper-grain on crimson</span>
            </div>
            <div className="engrave-hatch h-32 rounded-lg border border-line p-3 text-sm text-ink-900">engrave-hatch</div>
          </div>
        </Block>

        <Block title="Motion" intro="Reveal on scroll (Motion). Turn on 'reduce motion' in your system settings and it simply appears.">
          <div className="grid gap-4 sm:grid-cols-3">
            {[0, 0.1, 0.2].map((d) => (
              <Reveal key={d} delay={d}>
                <Card>
                  <p className="font-mono text-xs">delay {d}s · ease-print · 600ms</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Block>
      </div>
    </Section>
  );
}
