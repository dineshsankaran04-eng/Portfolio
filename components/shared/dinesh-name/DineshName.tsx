"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LETTERS, VB, letterMarkup, sharedDefs, star } from "./letters";
import "./dinesh-name.css";

/*
  DINESH NAME: the interactive comic wordmark (Dinesh's own design, ported to React).
  - Hover, Tab to, or tap a letter: it squashes, pops its subject out of the letter, and the caption explains it.
  - autoplay: pops each letter once when first scrolled into view (skipped for reduced motion,
    stops as soon as the visitor interacts).
  - backdrop: wraps it in the black comic section (speed lines + grain). Off in the hero, on in the footer.
  - idPrefix: must be unique per instance on a page (SVG ids).
*/

const CAP0: [string, string] = ["Six letters. Six sides of me.", "Hover over a letter to say hi."];

export function DineshName({
  backdrop = false,
  autoplay = true,
  idPrefix = "dn",
  className,
}: {
  backdrop?: boolean;
  autoplay?: boolean;
  idPrefix?: string;
  className?: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [centers, setCenters] = useState<number[]>([]);
  const wordRef = useRef<HTMLDivElement>(null);
  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const clearTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const autoplayStop = useRef<(() => void) | null>(null);

  const markup = useMemo(() => LETTERS.map((L) => letterMarkup(L, idPrefix)), [idPrefix]);
  const defs = useMemo(() => sharedDefs(idPrefix), [idPrefix]);

  // Geometry: pivot point, starburst and ring around each letter's centre (measured from the drawn outline)
  useEffect(() => {
    const cs: number[] = [];
    svgRefs.current.forEach((svg) => {
      if (!svg) return;
      const hit = svg.querySelector<SVGPathElement>(".dn-hit");
      if (!hit) return;
      const b = hit.getBBox();
      const cx = b.x + b.width / 2;
      const cy = b.y + b.height / 2;
      const R = Math.max(b.width, b.height) * 0.66;
      svg.style.transformOrigin = `${((cx + 20) / 920) * 100}% ${((cy + 40) / 360) * 100}%`;
      svg.querySelector(".dn-star path")?.setAttribute("d", star(cx, cy, 16, R, R * 0.7));
      const ring = svg.querySelector(".dn-ring");
      ring?.setAttribute("cx", String(cx));
      ring?.setAttribute("cy", String(cy));
      ring?.setAttribute("r", String(R * 0.7));
      cs.push((cx + 20) / 920);
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- measured from the DOM once after mount
    setCenters(cs);
  }, []);

  const shake = useCallback(() => {
    const w = wordRef.current;
    if (!w) return;
    w.classList.remove("shake");
    void w.offsetWidth; // restart the CSS animation
    w.classList.add("shake");
  }, []);

  const activate = useCallback(
    (i: number) => {
      clearTimeout(clearTimer.current);
      setActive((a) => {
        if (a !== i) shake();
        return i;
      });
    },
    [shake],
  );
  const clear = useCallback(() => setActive(null), []);
  const clearSoon = useCallback((ms = 120) => {
    clearTimeout(clearTimer.current);
    clearTimer.current = setTimeout(() => setActive(null), ms);
  }, []);
  const userAct = () => autoplayStop.current?.();

  // Tap outside the word clears the active letter
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (wordRef.current && !wordRef.current.contains(e.target as Node)) clear();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [clear]);

  // One-time intro: pop each letter once when the word scrolls into view
  useEffect(() => {
    if (!autoplay || !wordRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        let i = 0;
        const step = () => {
          if (i >= LETTERS.length) {
            setActive(null);
            autoplayStop.current = null;
            return;
          }
          activate(i++);
          t = setTimeout(step, 1000);
        };
        autoplayStop.current = () => {
          clearTimeout(t);
          autoplayStop.current = null;
        };
        t = setTimeout(step, 500);
      },
      { threshold: 0.6 },
    );
    io.observe(wordRef.current);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, [autoplay, activate]);

  const L = active !== null ? LETTERS[active] : null;
  const cap = L ? L.cap : CAP0;

  return (
    <div
      className={["dn-hero", backdrop && "dn-backdrop", L && "has-active", className].filter(Boolean).join(" ")}
      style={{ "--cap": L?.accent } as React.CSSProperties}
      aria-label="Dinesh"
      role="group"
    >
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs dangerouslySetInnerHTML={{ __html: defs }} />
      </svg>

      <div
        className="dn-glow"
        aria-hidden="true"
        style={{ "--ga": L?.accent ?? "transparent", "--gx": active !== null && centers[active] ? `${centers[active] * 100}%` : "50%" } as React.CSSProperties}
      />

      <div
        ref={wordRef}
        className={["dn-word", L && "has-active"].filter(Boolean).join(" ")}
        onPointerLeave={(e) => e.pointerType !== "touch" && clearSoon()}
        onPointerOver={(e) => {
          // hovering the gap between letters clears the highlight
          if (e.pointerType !== "touch" && !(e.target as Element).closest(".dn-l")) clearSoon();
        }}
      >
        {LETTERS.map((Lt, i) => {
          const dx = active === null || i === active ? 0 : i < active ? -(1.8 - (active - i - 1) * 0.3) : 1.8 - (i - active - 1) * 0.3;
          return (
            <svg
              key={Lt.k}
              ref={(el) => {
                svgRefs.current[i] = el;
              }}
              className={["dn-l", active === i && "is-active"].filter(Boolean).join(" ")}
              viewBox={VB}
              tabIndex={0}
              role="img"
              aria-label={`${Lt.cap[0]}: ${Lt.cap[1]}`}
              data-k={Lt.k}
              style={
                {
                  "--accent": Lt.accent,
                  "--rim": Lt.rim,
                  "--burst": Lt.burst,
                  "--fy": `${Lt.pop.fy}px`,
                  "--fs": Lt.pop.fs,
                  "--fr": `${Lt.pop.fr}deg`,
                  "--dx": `${dx}%`,
                } as React.CSSProperties
              }
              onPointerOver={(e) => {
                if (e.pointerType === "touch") return;
                userAct();
                activate(i);
              }}
              onPointerDown={(e) => {
                if (e.pointerType === "mouse") return;
                userAct();
                if (active !== i) activate(i);
                else clear();
              }}
              onFocus={() => {
                userAct();
                activate(i);
              }}
              onBlur={() => clearSoon(60)}
              dangerouslySetInnerHTML={{ __html: markup[i] }}
            />
          );
        })}
      </div>

      <p className="dn-caption" aria-live="polite">
        <span key={`k-${active}`} className="dn-cap-k" style={L ? { color: L.accent } : undefined}>
          {cap[0]}
        </span>
        <span key={`t-${active}`} className="dn-cap-t">
          {cap[1]}
        </span>
      </p>
    </div>
  );
}
