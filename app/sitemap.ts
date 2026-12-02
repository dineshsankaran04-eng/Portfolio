import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

/* Generated from content, so new case studies are added to search engines automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    { url: `${site.url}/about` },
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}` })),
  ];
}
