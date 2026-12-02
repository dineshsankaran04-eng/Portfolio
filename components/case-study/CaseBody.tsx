import Image from "next/image";
import type { CaseBlock } from "@/content/types";

/*
  CASE BODY: turns a list of content blocks (content/case-studies.ts) into the article.
  Text sits in a readable column; images break out wider. **bold** in the copy becomes <strong>.
*/
function rich(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
  );
}

export function CaseBody({ blocks }: { blocks: CaseBlock[] }) {
  return (
    <div className="mt-12 space-y-12">
      {blocks.map((b, i) => (
        <section key={i} className="space-y-5">
          {(b.heading || b.body || b.list || b.quote) && (
            <div className="reading-width mx-auto space-y-4">
              {b.heading && <h2 className="text-h3">{b.heading}</h2>}
              {b.quote && (
                <blockquote className="border-l-4 border-accent pl-5 font-display text-h3 italic leading-snug">“{b.quote}”</blockquote>
              )}
              {b.body?.map((p, j) => (
                <p key={j} className="text-body-lg">
                  {rich(p)}
                </p>
              ))}
              {b.list && (
                <ul className="list-disc space-y-2 pl-6 text-body-lg marker:text-accent">
                  {b.list.map((li, j) => (
                    <li key={j}>{rich(li)}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {b.image && (
            <figure className="mx-auto max-w-5xl">
              <Image
                src={b.image.src}
                alt={b.image.alt}
                width={b.image.width}
                height={b.image.height}
                sizes="(max-width: 1024px) 100vw, 64rem"
                quality={85}
                className="mx-auto h-auto max-h-[80vh] w-auto rounded-[var(--radius-card)] border border-line"
              />
            </figure>
          )}
        </section>
      ))}
    </div>
  );
}
