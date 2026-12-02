/* SKIP LINK: hidden until a keyboard user presses Tab, then lets them jump past the navigation */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only z-[100] rounded-full bg-ink-900 px-5 py-3 font-semibold text-parchment-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      Skip to content
    </a>
  );
}
