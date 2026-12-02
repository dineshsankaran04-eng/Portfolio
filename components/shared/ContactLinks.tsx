import { site } from "@/content/site";
import { Button, ArrowUpRight, ArrowDown } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";

/* CONTACT LINKS: email, socials and resume from content/site.ts. One source, used on Home and About. */
export function ContactLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {site.email && (
        <Button href={`mailto:${site.email}`} icon={<ArrowUpRight />}>
          {site.email}
        </Button>
      )}
      {site.socials.map((s) => (
        <Button key={s.href} href={s.href} variant="secondary" icon={<ArrowUpRight />}>
          {s.label}
        </Button>
      ))}
      <Button href={site.resume} variant="secondary" icon={<ArrowDown />}>
        Download resume
      </Button>
    </div>
  );
}
