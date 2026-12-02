"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { nameLetters, type NameIcon } from "@/content/name";
import "./name-lettering.css";

/*
  NAME LETTERING: the interactive DINESH wordmark, drawn entirely in code (SVG). No image files.
  - Idle: monochrome comic letters, each with an object inside (headphones, coffee, laptop, bulb, camera, mountain).
  - Hover / keyboard focus / tap a letter: it pops up in its own colour with burst lines and "pop" marks,
    and the caption below says what it stands for.
  - tone="light" (parchment letters, for dark/navy backgrounds like the hero) or "dark" (charcoal, like the board).
  - teach: plays through the letters once when first seen, to show they're interactive. Skipped for reduced motion.
  Used in the hero and the closing footer. Edit the words in content/name.ts.
  Spec: docs/ANIMATION_SPECIFICATION.md §4.2
*/

const H = 240; // letter height in SVG units
const GAP = 24;

// Letter silhouettes: chunky comic block letters with notches (like the board), in local coords.
const SHAPES: Record<string, { w: number; d: string; icon: { x: number; y: number; s: number }; pops: "left" | "right" }> = {
  D: { w: 190, d: "M0 0H122L190 62V178L122 240H0Z", icon: { x: 90, y: 124, s: 1.7 }, pops: "left" },
  I: { w: 84, d: "M0 0H84V240H0Z", icon: { x: 42, y: 132, s: 1.0 }, pops: "right" },
  N: { w: 184, d: "M0 0H72L112 84V0H184V240H112L72 156V240H0Z", icon: { x: 92, y: 124, s: 1.45 }, pops: "right" },
  E: { w: 158, d: "M0 0H158V62H72V92H140V148H72V178H158V240H0Z", icon: { x: 58, y: 120, s: 1.3 }, pops: "right" },
  S: { w: 172, d: "M34 0H172V60H72V90H138L172 124V206L138 240H0V180H100V150H34L0 116V34Z", icon: { x: 86, y: 122, s: 1.4 }, pops: "right" },
  H: { w: 184, d: "M0 0H68V88H116V0H184V240H116V152H68V240H0Z", icon: { x: 92, y: 148, s: 1.6 }, pops: "right" },
};

const TILT = [-2.5, 1.5, -1, 2, -2, 1.5];
const LIFT = [0, -6, 4, -4, 2, -8];

// Icons drawn in a 100×100 box centred on (50,50)
function Icon({ name }: { name: NameIcon }) {
  switch (name) {
    case "headphones":
      return (
        <>
          <path d="M18 62V52a32 32 0 0 1 64 0v10" className="nl-stroke" fill="none" />
          <rect x="8" y="54" width="20" height="32" rx="8" className="nl-shape" />
          <rect x="72" y="54" width="20" height="32" rx="8" className="nl-shape" />
        </>
      );
    case "coffee":
      return (
        <>
          <path d="M40 34q-6-9 1-18M56 34q-6-9 1-18" className="nl-stroke" fill="none" />
          <path d="M22 42h56v30q0 18-18 18H40q-18 0-18-18Z" className="nl-shape" />
          <path d="M78 50q14 0 14 12t-14 12" className="nl-stroke" fill="none" />
        </>
      );
    case "laptop":
      return (
        <>
          <rect x="18" y="22" width="64" height="44" rx="4" className="nl-shape" />
          <path d="M6 72h88l-7 10H13Z" className="nl-shape" />
          <path d="M41 36l-8 8 8 8M59 36l8 8-8 8M54 33l-8 22" className="nl-stroke nl-thin" fill="none" />
        </>
      );
    case "bulb":
      return (
        <>
          <path d="M50 12a24 24 0 0 1 14 43.5V66H36V55.5A24 24 0 0 1 50 12Z" className="nl-shape" />
          <path d="M38 74h24M41 82h18M43 48l7-9 7 9" className="nl-stroke nl-thin" fill="none" />
        </>
      );
    case "camera":
      return (
        <>
          <path d="M33 34l7-11h20l7 11" className="nl-shape" />
          <rect x="10" y="34" width="80" height="50" rx="7" className="nl-shape" />
          <circle cx="50" cy="59" r="18" className="nl-shape" />
          <circle cx="50" cy="59" r="9" className="nl-stroke nl-thin" fill="none" />
          <rect x="72" y="40" width="10" height="6" rx="1.5" className="nl-stroke nl-thin" fill="none" />
        </>
      );
    case "mountain":
      return (
        <>
          <path d="M4 88 40 30l14 20 10-14 32 52Z" className="nl-shape" />
          <path d="M40 30l9 13-6-2-6 6-5-5Z" className="nl-stroke nl-thin nl-snow" />
          <path d="M40 30V6" className="nl-stroke" fill="none" />
          <path d="M40 6l16 6-16 6Z" className="nl-flag" />
        </>
      );
  }
}

// Radial burst lines behind the icon (comic "speed lines")
const BURST = Array.from({ length: 18 }, (_, i) => {
  const a = (i / 18) * Math.PI * 2;
  return `M${Math.cos(a) * 40} ${Math.sin(a) * 40}L${Math.cos(a) * 320} ${Math.sin(a) * 320}`;
}).join("");

export function NameLettering({
  tone = "light",
  teach = false,
  className,
  id = "name",
}: {
  tone?: "light" | "dark";
  teach?: boolean;
  className?: string;
  id?: string; // unique per page instance (SVG ids must be unique)
}) {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  // "Teach" once: briefly light up each letter when the wordmark first scrolls into view
  useEffect(() => {
    if (!teach || reduce || !rootRef.current) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        nameLetters.forEach((_, i) => timers.push(setTimeout(() => setActive(i), 700 + i * 380)));
        timers.push(setTimeout(() => setActive(null), 700 + nameLetters.length * 380));
      },
      { threshold: 0.6 },
    );
    io.observe(rootRef.current);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [teach, reduce]);

  // Layout: x position of each letter
  const xs: number[] = [];
  let x = 20;
  nameLetters.forEach((l) => {
    xs.push(x);
    x += SHAPES[l.char].w + GAP;
  });
  const width = x - GAP + 30;
  const current = active !== null ? nameLetters[active] : null;

  return (
    <div ref={rootRef} className={["name-lettering", className].filter(Boolean).join(" ")} data-tone={tone}>
      <svg viewBox={`0 0 ${width} ${H + 120}`} className="nl-svg" role="group" aria-label="DINESH. Each letter reveals something about me.">
        <defs>
          <pattern id={`${id}-dots`} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
            <circle cx="4.5" cy="4.5" r="1.6" className="nl-dot" />
          </pattern>
          {nameLetters.map((l) => (
            <clipPath key={l.char} id={`${id}-clip-${l.char}`}>
              <path d={SHAPES[l.char].d} />
            </clipPath>
          ))}
        </defs>

        <g transform={`translate(0 70) skewX(-6)`}>
          {nameLetters.map((l, i) => {
            const s = SHAPES[l.char];
            const isActive = active === i;
            const pops =
              s.pops === "left"
                ? "M-6 18-30 2M8 -2-6-26M26-6 24-34"
                : `M${s.w - 26}-6 ${s.w - 24}-34M${s.w - 8}-2 ${s.w + 6}-26M${s.w + 6} 18 ${s.w + 30} 2`;
            return (
              <g key={l.char} transform={`translate(${xs[i] + 30} ${LIFT[i]}) rotate(${TILT[i]} ${s.w / 2} ${H / 2})`}>
                <g
                  className="nl-letter"
                  data-active={isActive || undefined}
                  style={{ "--nl-color": l.color } as React.CSSProperties}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                  aria-label={`${l.char}: ${l.theme}`}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setActive((a) => (a === i ? null : a))}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive((a) => (a === i ? null : a))}
                  onClick={(e) => {
                    if ((e.nativeEvent as PointerEvent).pointerType !== "mouse") setActive((a) => (a === i ? null : i));
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActive((a) => (a === i ? null : i));
                    }
                  }}
                >
                  <path d={s.d} className="nl-shadow" transform="translate(7 9)" />
                  <g clipPath={`url(#${id}-clip-${l.char})`}>
                    <rect x="-20" y="-20" width={s.w + 40} height={H + 40} className="nl-fill" />
                    <path d={BURST} transform={`translate(${s.icon.x} ${s.icon.y})`} className="nl-burst" />
                    <rect x="-20" y="-20" width={s.w + 40} height={H + 40} fill={`url(#${id}-dots)`} className="nl-halftone" />
                    <g className="nl-icon" transform={`translate(${s.icon.x - 50 * s.icon.s} ${s.icon.y - 50 * s.icon.s}) scale(${s.icon.s})`}>
                      <Icon name={l.icon} />
                    </g>
                  </g>
                  <path d={s.d} className="nl-outline" />
                  <path d={pops} className="nl-pops" />
                </g>
              </g>
            );
          })}
        </g>
      </svg>
      <p className="nl-caption" aria-live="polite">
        {current ? (
          <>
            <span className="nl-caption-theme" style={{ color: current.color }}>
              {current.char} · {current.theme}
            </span>{" "}
            {current.line}
          </>
        ) : (
          <span className="nl-caption-hint">Hover over a letter</span>
        )}
      </p>
    </div>
  );
}
