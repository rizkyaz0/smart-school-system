/**
 * Fixed top + bottom "vignette": a masked backdrop-blur + gradient fade to the
 * background colour. Long content softly blurs/fades at the top/bottom edges
 * so the eye stays focused on the centre. Offset past the sidebar on desktop;
 * sits below the header/bottom-nav (z-30) so those stay crisp.
 */
export default function ScrollVignette() {
  const bottomMask =
    'linear-gradient(to top, black 0%, black 35%, transparent 100%)';
  const topMask =
    'linear-gradient(to bottom, black 0%, black 35%, transparent 100%)';

  return (
    <>
      {/* ── Top blur layer (strongest at the top, fades downward) ── */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-24 lg:left-[120px]"
        style={{
          backdropFilter: 'blur(5px)',
          WebkitBackdropFilter: 'blur(5px)',
          maskImage: topMask,
          WebkitMaskImage: topMask,
        }}
      />
      {/* Top colour fade layer (vignette toward the lavender background) */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-24 bg-gradient-to-b from-background via-background/60 to-transparent lg:left-[120px]"
      />

      {/* ── Bottom blur layer (strongest at the bottom, fades upward) ── */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-24 lg:left-[120px]"
        style={{
          backdropFilter: 'blur(5px)',
          WebkitBackdropFilter: 'blur(5px)',
          maskImage: bottomMask,
          WebkitMaskImage: bottomMask,
        }}
      />
      {/* Bottom colour fade layer (vignette toward the lavender background) */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-24 bg-gradient-to-t from-background via-background/60 to-transparent lg:left-[120px]"
      />
    </>
  );
}
