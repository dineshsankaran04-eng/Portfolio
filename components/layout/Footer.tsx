import { site } from "@/content/site";

/* FOOTER (small): the legal/meta strip under every page. The big closing scene is its own section. */
export function Footer() {
  return (
    <footer data-theme="ink" className="border-t border-line">
      <div className="content-max flex flex-col gap-2 py-6 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.copyrightYear} {site.fullName} · {site.location}
        </p>
        <p>Designed &amp; built by {site.shortName}.</p>
      </div>
    </footer>
  );
}
