"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { duration, ease } from "@/components/motion/tokens";

/*
  CONSCIOUS TOGGLE: switches a case study between the full story and the short "conscious version".
  - Opens on the short version when the link says ?version=short (the desk's "Don't have time to read?" stamp).
  - The choice is remembered for this browser session, then the page scrolls back to the top of the article.
  Both versions are rendered on the server and passed in, so search engines and no-JS readers get the full text.
*/
const KEY = "case-version";

export function ConsciousToggle({
  full,
  short,
  minutes,
}: {
  full: React.ReactNode;
  short: React.ReactNode;
  minutes: { full: number; short: number };
}) {
  const [version, setVersion] = useState<"full" | "short">("full");
  const reduce = useReducedMotion();

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("version");
    const saved = sessionStorage.getItem(KEY);
    const v = fromUrl === "short" || fromUrl === "full" ? fromUrl : saved;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the browser-only URL/session once on load
    if (v === "short" || v === "full") setVersion(v);
  }, []);

  const choose = (v: "full" | "short") => {
    if (v === version) return;
    setVersion(v);
    sessionStorage.setItem(KEY, v);
    document.getElementById("case-body")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <>
      <div id="case-body" className="scroll-mt-28" />
      <div
        role="radiogroup"
        aria-label="Reading length"
        className="sticky top-20 z-10 mx-auto flex w-fit gap-1 rounded-full border border-line bg-surface/95 p-1 shadow-[0_6px_20px_-10px_rgb(0_0_0/0.4)] backdrop-blur"
      >
        {(["full", "short"] as const).map((v) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={version === v}
            onClick={() => choose(v)}
            className="min-h-11 whitespace-nowrap rounded-full px-3.5 text-[0.8rem] font-semibold sm:px-5 sm:text-sm transition-colors aria-checked:bg-accent aria-checked:text-accent-fg"
          >
            {v === "full" ? `Full story · ${minutes.full} min` : `Conscious · ${minutes.short} min`}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={version}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : duration.base, ease: ease.ink }}
        >
          {version === "full" ? full : short}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
