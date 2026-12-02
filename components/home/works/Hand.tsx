/*
  HAND (stand-in): a simple code-drawn thumb that holds the cards from below, like the board reference.
  It will be swapped for the engraved hand illustration (asset W10) without touching the layout.
*/
export function Hand() {
  return (
    <svg className="works-hand" viewBox="0 0 160 200" aria-hidden>
      {/* palm, mostly below the desk edge */}
      <path d="M8 200c6-46 26-78 72-78s66 32 72 78z" fill="var(--works-skin-shade)" stroke="var(--color-ink-900)" strokeWidth="2.4" />
      {/* thumb pressing the selected card */}
      <path
        d="M58 150V44c0-14 10-24 22-24s22 10 22 24v106z"
        fill="var(--works-skin)"
        stroke="var(--color-ink-900)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* nail */}
      <path d="M68 46c0-9 5-15 12-15s12 6 12 15v10c-7 3-17 3-24 0z" fill="var(--color-parchment-50)" stroke="var(--color-ink-900)" strokeWidth="1.6" />
      {/* knuckle creases + engraving hatch */}
      <path d="M66 96c9 3 19 3 28 0M68 104c8 2 16 2 24 0" fill="none" stroke="var(--color-ink-900)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M94 60v80M98 64v74" stroke="var(--color-ink-900)" strokeOpacity=".28" strokeWidth="1.2" />
    </svg>
  );
}
