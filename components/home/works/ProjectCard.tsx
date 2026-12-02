import Image from "next/image";
import type { Project } from "@/content/types";
import { CardSymbol } from "./CardSymbol";

/*
  PROJECT CARD: one playing card in the hand.
  Anatomy (like a Figma component): corner rank + product symbol (top-left, and upside-down bottom-right),
  the project illustration in the middle, and a coloured name band. The colour comes from the project's cardColor.
*/
export function ProjectCard({ project, rank }: { project: Project; rank: number }) {
  const num = String(rank).padStart(2, "0");
  const corner = (
    <>
      <span className="works-card-rank">{num}</span>
      <CardSymbol symbol={project.symbol} className="works-card-suit" />
    </>
  );
  return (
    <div className="works-card works-card-face" style={{ "--card": project.cardColor } as React.CSSProperties}>
      <div className="works-card-corner">{corner}</div>
      <div className="works-card-corner works-card-corner-flip" aria-hidden>
        {corner}
      </div>
      <div className="works-card-art">
        {project.illustration && (
          <Image src={project.illustration.src} alt="" fill sizes="220px" quality={85} className="object-contain" draggable={false} />
        )}
      </div>
      <div className="works-card-band">
        <span className="works-card-title">{project.title}</span>
        <span className="works-card-cat">{project.category}</span>
      </div>
    </div>
  );
}

/* CARD BACK: the shared back of the deck. Fills the hand around the real projects. */
export function CardBack() {
  return (
    <div className="works-card works-card-back" aria-hidden>
      <span className="works-card-monogram">D</span>
    </div>
  );
}
