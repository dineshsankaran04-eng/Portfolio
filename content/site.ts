/*
  SITE-WIDE INFO: name, role, links. Edit here, it updates everywhere.
  Values marked TODO are waiting on Dinesh (see docs/CONTENT_AND_ASSET_CHECKLIST.md).
*/

export const site = {
  shortName: "Dinesh",
  fullName: "Dinesh Kumar S",
  role: "UX Designer & Product Builder",
  employer: "Syncfusion",
  location: "Chennai, India",
  copyrightYear: "2026",
  description:
    "Dinesh Kumar S is a UX Designer at Syncfusion in Chennai who designs useful digital experiences and enjoys building independent products.",
  url: "https://example.com", // TODO: domain (Q7)
  resume: "/resume.pdf", // TODO: add the PDF to /public
  email: "", // TODO (F6)
  socials: [
    // TODO (F6): add real links, e.g. { label: "LinkedIn", href: "https://linkedin.com/in/…" }
  ] as { label: string; href: string }[],
};

/* Homepage sections, in order. Navigation reads this list. */
export const homeSections = [
  { id: "works", label: "Works" },
  { id: "decisions", label: "Decisions" },
  { id: "explorations", label: "Explorations" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

/* The shareable one-page preview (scripts/build-preview.sh) can only link within the homepage. */
export const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export const navLinks: { href: string; label: string }[] = isPreview
  ? [
      { href: "#works", label: "Works" },
      { href: "#decisions", label: "Decisions" },
      { href: "#explorations", label: "Explorations" },
      { href: "#about", label: "About" },
    ]
  : [
      { href: "/#works", label: "Works" },
      { href: "/#decisions", label: "Decisions" },
      { href: "/#explorations", label: "Explorations" },
      { href: "/about", label: "About" },
    ];

export const contactHref = isPreview ? "#contact" : "/#contact";

/*
  Links to a case study. In the shareable preview every page is a plain file, so links point at the file
  (case pages get <base href="../../"> in scripts/make-relative.py, so the same link works from any page).
*/
export const caseHref = (slug: string, version?: "short") =>
  isPreview
    ? `projects/${slug}/index.html${version ? `?version=${version}` : ""}`
    : `/projects/${slug}${version ? `?version=${version}` : ""}`;

export const worksHref = isPreview ? "index.html#works" : "/#works";
