import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/content/projects";
import { getCaseStudy } from "@/content/case-studies";
import { Section } from "@/components/shared/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { CaseBody } from "@/components/case-study/CaseBody";
import { ConsciousToggle } from "@/components/case-study/ConsciousToggle";
import { caseHref, worksHref } from "@/content/site";

/*
  CASE STUDY PAGE: /projects/<slug>. One page per project in content/projects.ts.
  Shows the full story, with a toggle for the short "conscious version". Next/previous project at the bottom.
*/
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.tagline } : {};
}

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  const study = getCaseStudy(slug);
  if (!project || !study) notFound();

  const ordered = [...projects].sort((a, b) => a.order - b.order);
  const next = ordered[(ordered.findIndex((p) => p.slug === slug) + 1) % ordered.length];

  return (
    <>
      <Section name="case-study" theme="parchment">
        <article className="content-max pb-20 pt-10 md:pt-16">
          <header className="reading-width mx-auto">
            <Eyebrow>
              {project.category}
              {project.isConceptual ? " · Concept" : ""}
            </Eyebrow>
            <h1 className="mt-4 text-display">{project.title}</h1>
            <p className="mt-4 text-body-lg text-fg-muted">{project.tagline}</p>
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm">
              <div>
                <dt className="text-label font-semibold uppercase tracking-[0.12em] text-fg-muted">Role</dt>
                <dd>{project.role}</dd>
              </div>
              {project.year && (
                <div>
                  <dt className="text-label font-semibold uppercase tracking-[0.12em] text-fg-muted">Year</dt>
                  <dd>{project.year}</dd>
                </div>
              )}
              {project.isConceptual && (
                <div>
                  <dt className="text-label font-semibold uppercase tracking-[0.12em] text-fg-muted">Type</dt>
                  <dd>Self-initiated concept</dd>
                </div>
              )}
            </dl>
          </header>
          <div className="mt-10">
            <ConsciousToggle
              minutes={study.readMinutes}
              full={<CaseBody blocks={study.full} />}
              short={<CaseBody blocks={study.short} />}
            />
          </div>
        </article>
      </Section>
      <Section name="case-next" theme="crimson">
        <div className="content-max flex flex-wrap items-center justify-between gap-6 py-14">
          <div>
            <Eyebrow>Next card</Eyebrow>
            <p className="mt-3 font-display text-h2">{next.title}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={caseHref(next.slug)}>Read it</Button>
            <Button href={worksHref} variant="secondary">
              Back to the desk
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
