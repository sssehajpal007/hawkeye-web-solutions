import { useReducedMotion } from 'motion/react';

/**
 * Shared synchronised border light sweep used across every representation/preview box.
 * Uses a single shared CSS @keyframes timeline (.border-beam-sync) so every instance
 * stays locked in identical duration, easing, direction, and phase.
 */
export function PreviewBorderBeam() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] border border-cyan-400/25"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 rounded-[inherit]"
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] border-(length:--border-beam-width) border-transparent mask-[linear-gradient(transparent,transparent),linear-gradient(#000,#000)] mask-intersect [mask-clip:padding-box,border-box]"
        style={{ '--border-beam-width': '1.4px' } as React.CSSProperties}
      >
        <div
          className="border-beam-sync absolute aspect-square bg-linear-to-l from-[#67e8f9] via-[#8b5cf6] to-transparent"
          style={{ width: '135px' }}
        />
      </div>
    </div>
  );
}
