import { Section } from "@/components/shared/Section";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Section name="not-found" theme="crimson">
      <div className="content-max section-pad flex min-h-[60vh] flex-col items-start justify-center gap-6">
        <p className="font-mono text-label uppercase tracking-[0.12em]">Platform 404</p>
        <h1 className="text-display">This train doesn&apos;t stop here.</h1>
        <Button href="/">Back to the concourse</Button>
      </div>
    </Section>
  );
}
