"use client";

import { useState } from "react";
import type { Project } from "@/content/types";
import { FeaturedProject } from "./FeaturedProject";
import { CardFan } from "./CardFan";
import { caseHref } from "@/content/site";
import { PageLink } from "@/components/ui/PageLink";

/*
  WORKS DESK: the wooden desk that holds everything, and the one place that knows which project is selected.
  The print (FeaturedProject), the arrows, the hand (CardFan) and the "conscious version" stamp all follow it.
  ← → keys work anywhere on the desk; arrows wrap around, dragging stops at the ends.
*/
export function WorksDesk({ projects, shortMinutes }: { projects: Project[]; shortMinutes: Record<string, number> }) {
  const [selected, setSelected] = useState(0);
  const n = projects.length;
  const step = (dir: 1 | -1) => setSelected((s) => (s + dir + n) % n);
  const project = projects[selected];

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else return;
    e.preventDefault();
  };

  return (
    <div className="works-desk" onKeyDown={onKeyDown}>
      <div className="works-stage">
        <ArrowButton dir={-1} onClick={() => step(-1)} />
        <div className="works-print-slot">
          <FeaturedProject project={project} readMinutes={shortMinutes[project.slug]} />
        </div>
        <ArrowButton dir={1} onClick={() => step(1)} />
      </div>

      <CardFan projects={projects} selected={selected} onSelect={setSelected} />

      {/* The round "coaster" on the desk, as in the board reference (desktop) */}
      <PageLink href={caseHref(project.slug, "short")} className="works-stamp">
        <span className="works-stamp-small">Don&apos;t have time to read?</span>
        <span className="works-stamp-big">Read the conscious version</span>
      </PageLink>

      <p className="sr-only" aria-live="polite">
        Showing {project.title}, {selected + 1} of {n}.
      </p>
    </div>
  );
}

function ArrowButton({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="works-arrow" aria-label={dir === 1 ? "Next project" : "Previous project"}>
      <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        {dir === 1 ? <path d="M8 24h32M28 12l12 12-12 12" /> : <path d="M40 24H8M20 12 8 24l12 12" />}
      </svg>
    </button>
  );
}
