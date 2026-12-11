import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import DarkVeil from '@/components/ui/DarkVeil';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function StudioBackground() {
  const rootRef = useRef<HTMLDivElement>(null);

  const [showShader, setShowShader] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setShowShader(mqDesktop.matches && !mqMotion.matches);
    mqDesktop.addEventListener('change', update);
    mqMotion.addEventListener('change', update);
    return () => {
      mqDesktop.removeEventListener('change', update);
      mqMotion.removeEventListener('change', update);
    };
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // Scroll-linked ambient light drift across sections
      gsap.to('.studio-light-primary', {
        yPercent: -24,
        xPercent: 10,
        opacity: 0.72,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      });

      gsap.to('.studio-light-violet', {
        yPercent: 22,
        xPercent: -12,
        opacity: 0.85,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      });

      gsap.to('.studio-light-cyan', {
        yPercent: -18,
        xPercent: -8,
        opacity: 0.7,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Layer A: Rich multi-tone studio atmospheric base (charcoal -> midnight navy -> indigo) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(165deg, #060811 0%, #0b1124 28%, #0e0e24 56%, #091224 82%, #05070e 100%)',
        }}
      />

      {/* Layer B: Broad non-circular ambient illumination planes driven by scroll */}
      <div
        className="studio-light-primary absolute -top-[18%] -left-[12%] h-[78vh] w-[78vw] opacity-55"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 35% 35%, rgba(37, 99, 235, 0.24), rgba(14, 165, 233, 0.1) 48%, transparent 76%)',
        }}
      />

      <div
        className="studio-light-violet absolute top-[22%] -right-[14%] h-[82vh] w-[75vw] opacity-55"
        style={{
          background:
            'radial-gradient(ellipse 62% 58% at 62% 45%, rgba(124, 58, 237, 0.22), rgba(79, 70, 229, 0.11) 50%, transparent 78%)',
        }}
      />

      <div
        className="studio-light-cyan absolute -bottom-[16%] left-[12%] h-[72vh] w-[76vw] opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 68% 52% at 50% 60%, rgba(6, 182, 212, 0.18), rgba(59, 130, 246, 0.09) 50%, transparent 78%)',
        }}
      />

      {/* Layer C: ReactBits DarkVeil silky WebGL light veil on desktop */}
      {showShader && (
        <div className="absolute inset-0 opacity-60 mix-blend-screen">
          <DarkVeil
            color="#4f6ef7"
            speed={0.45}
            scale={1.35}
            flow={0.85}
            warp={0.75}
            brightness={0.95}
            sheen={0.5}
            glow={0.65}
            grain={0.04}
            opacity={0.52}
            dpr={1}
          />
        </div>
      )}

      {/* Subtle architectural vignette keeping edges grounded without flattening center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 85% at 50% 45%, transparent 45%, rgba(4, 6, 14, 0.58) 100%)',
        }}
      />
    </div>
  );
}
