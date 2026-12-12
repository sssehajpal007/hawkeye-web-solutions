import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface SectionTransitionProps {
  compact?: boolean;
  className?: string;
}

/**
 * Unified Gradient Energy Divider used consistently at every section boundary
 * across the website: a thin horizontal cyan-to-white-to-violet beam with a
 * soft central glow fading smoothly toward the edges.
 */
export function SectionTransition({
  compact = false,
  className,
}: SectionTransitionProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.fromTo(
        '.st-beam-core',
        { opacity: 0.5, scaleX: 0.88 },
        {
          opacity: 1,
          scaleX: 1,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative z-20 flex w-full items-center justify-center overflow-hidden select-none',
        compact ? 'h-5' : '-my-5 h-10',
        className
      )}
    >
      <div
        className={cn(
          'relative flex w-full items-center justify-center',
          compact ? 'max-w-full' : 'max-w-7xl px-4 sm:px-6 lg:px-8'
        )}
      >
        {/* Subtle soft radial glow surrounding the central beam */}
        <div
          className="st-beam-core absolute h-8 w-[76%] rounded-full blur-md sm:w-[56%]"
          style={{
            background:
              'radial-gradient(ellipse 50% 65% at 50% 50%, rgba(34, 211, 238, 0.2), rgba(255, 255, 255, 0.08) 28%, rgba(139, 92, 246, 0.14) 54%, transparent 78%)',
          }}
        />

        {/* Thin 1px horizontal line with smooth cyan -> white -> violet gradient fading toward edges */}
        <div
          className="st-beam-core relative h-px w-full"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.28) 22%, rgba(255, 255, 255, 0.78) 50%, rgba(167, 139, 250, 0.34) 78%, transparent 100%)',
          }}
        />

        {/* Restrained central luminous highlight */}
        <div
          className="st-beam-core absolute h-[2px] w-28 rounded-full sm:w-44"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.72) 25%, rgba(255, 255, 255, 0.92) 50%, rgba(167, 139, 250, 0.72) 75%, transparent 100%)',
            boxShadow: '0 0 12px rgba(56, 189, 248, 0.38)',
          }}
        />
      </div>
    </div>
  );
}
