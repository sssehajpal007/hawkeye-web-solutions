import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  Bot,
  Code2,
  Compass,
  Gauge,
  LifeBuoy,
  Palette,
  Search,
  Target,
  Workflow,
} from 'lucide-react';
import { MagneticButton } from '@/components/MagneticButton';
import Aurora from '@/components/ui/Aurora';
import { DotPattern } from '@/components/ui/dot-pattern';
import { Particles } from '@/components/ui/particles';
import { siteConfig } from '@/config/siteConfig';
import { onSpaNavigate, ROUTES } from '@/lib/navigation';

const HeroNeuralCore = lazy(() => import('@/components/HeroNeuralCore'));

gsap.registerPlugin(useGSAP, ScrollTrigger);

const chipIcons = {
  strategy: Target,
  uiux: Palette,
  webdev: Code2,
  ai: Bot,
  seo: Search,
  performance: Gauge,
  automation: Workflow,
  support: LifeBuoy,
} as const;

const orbitalPlacements = [
  'top-[2%] left-1/2 -translate-x-1/2',
  'top-[16%] right-[0%] sm:-right-2',
  'top-1/2 -right-2 -translate-y-1/2 sm:-right-6',
  'bottom-[16%] right-[0%] sm:-right-2',
  'bottom-[2%] left-1/2 -translate-x-1/2',
  'bottom-[16%] left-[0%] sm:-left-2',
  'top-1/2 -left-2 -translate-y-1/2 sm:-left-6',
  'top-[16%] left-[0%] sm:-left-2',
];

const orbitalColors = [
  'text-cyan-300 border-cyan-400/25',
  'text-violet-300 border-violet-400/25',
  'text-blue-300 border-blue-400/25',
  'text-cyan-200 border-cyan-400/25',
  'text-sky-300 border-sky-400/25',
  'text-emerald-300 border-emerald-400/25',
  'text-indigo-300 border-indigo-400/25',
  'text-violet-200 border-violet-400/25',
];

function HeroStaticCore() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute h-[76%] w-[76%] rounded-full border border-cyan-400/25 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.28),rgba(139,92,246,0.16)_48%,transparent_72%)] shadow-[0_0_90px_-10px_rgba(34,211,238,0.35)]" />
      <div className="animate-spin-very-slow absolute h-[88%] w-[88%] rounded-full border border-dashed border-cyan-300/25" />
      <div
        className="animate-spin-very-slow absolute h-[64%] w-[64%] rounded-full border border-violet-400/30"
        style={{ animationDirection: 'reverse' }}
      />
      <svg
        viewBox="0 0 220 220"
        className="h-[56%] w-[56%] opacity-85"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="110"
          cy="110"
          r="76"
          stroke="#38BDF8"
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        <polygon
          points="110,34 176,72 176,148 110,186 44,148 44,72"
          stroke="#8B5CF6"
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />
        <polygon
          points="110,56 158,110 110,164 62,110"
          stroke="#22D3EE"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const visualGroupRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrollProgressRef = useRef(0);

  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [enable3D, setEnable3D] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const sync = () => {
      setReducedMotion(mqMotion.matches);
      setEnable3D(mqDesktop.matches && !mqMotion.matches);
    };
    mqMotion.addEventListener('change', sync);
    mqDesktop.addEventListener('change', sync);
    return () => {
      mqMotion.removeEventListener('change', sync);
      mqDesktop.removeEventListener('change', sync);
    };
  }, []);

  useGSAP(
    () => {
      if (reducedMotion) return;

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', duration: 0.7 },
      });

      tl.from('.hero-title', { y: 22, opacity: 0, duration: 0.7 }, 0)
        .from('.hero-subtitle', { y: 16, opacity: 0, duration: 0.6 }, 0.12)
        .from(
          '.hero-cta-group > *',
          { y: 12, opacity: 0, stagger: 0.08, duration: 0.5 },
          0.2
        )
        .from(
          '.hero-core-inner',
          { scale: 0.94, opacity: 0, duration: 0.8 },
          0.08
        )
        .from(
          '.hero-chip',
          { y: 10, scale: 0.94, opacity: 0, stagger: 0.045, duration: 0.48 },
          0.26
        );

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.to('.hero-scroll-layer', {
          y: 40,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      const pointerQuery = window.matchMedia(
        '(hover: hover) and (pointer: fine)'
      );
      if (!pointerQuery.matches || !heroRef.current) {
        return () => mm.revert();
      }

      const heroEl = heroRef.current;
      const orbTarget = visualGroupRef.current;
      const moveOrbX = orbTarget
        ? gsap.quickTo(orbTarget, 'x', { duration: 0.65, ease: 'power2.out' })
        : null;
      const moveOrbY = orbTarget
        ? gsap.quickTo(orbTarget, 'y', { duration: 0.65, ease: 'power2.out' })
        : null;

      const chipMovers = chipRefs.current.map((chip, idx) => {
        if (!chip) return null;
        const depth = idx % 2 === 0 ? 14 : 22;
        return {
          x: gsap.quickTo(chip, 'x', { duration: 0.75, ease: 'power2.out' }),
          y: gsap.quickTo(chip, 'y', { duration: 0.75, ease: 'power2.out' }),
          depth,
        };
      });

      const onPointerMove = (e: PointerEvent) => {
        const rect = heroEl.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        moveOrbX?.(nx * 20);
        moveOrbY?.(ny * 16);

        chipMovers.forEach((mover, idx) => {
          if (!mover) return;
          const dir = idx % 2 === 0 ? -1 : 1;
          mover.x(nx * mover.depth * dir);
          mover.y(ny * mover.depth * dir);
        });
      };

      const onPointerLeave = () => {
        moveOrbX?.(0);
        moveOrbY?.(0);
        chipMovers.forEach((mover) => {
          mover?.x(0);
          mover?.y(0);
        });
      };

      heroEl.addEventListener('pointermove', onPointerMove, { passive: true });
      heroEl.addEventListener('pointerleave', onPointerLeave, { passive: true });

      return () => {
        mm.revert();
        heroEl.removeEventListener('pointermove', onPointerMove);
        heroEl.removeEventListener('pointerleave', onPointerLeave);
      };
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex items-center overflow-hidden pt-32 pb-14 sm:pt-36 sm:pb-16 lg:min-h-[86vh] lg:pt-36 lg:pb-16"
    >
      {/* Hero Atmosphere: ReactBits Aurora (Desktop/Tablet) + Mobile CSS Aurora + DotPattern + Particles */}
      {enable3D ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[85%] overflow-hidden opacity-85 [mask-image:linear-gradient(to_bottom,#000_55%,transparent_100%)]"
        >
          <Aurora
            colorStops={['#1d4ed8', '#6d28d9', '#0891b2']}
            amplitude={1.15}
            blend={0.62}
            height={0.56}
            layers={2}
            speed={0.55}
            glow={0.75}
            brightness={1.05}
            opacity={0.72}
            paused={reducedMotion}
            dpr={1.25}
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[78%] [mask-image:linear-gradient(to_bottom,#000_50%,transparent_100%)]"
          style={{
            background:
              'radial-gradient(ellipse 90% 60% at 30% 10%, rgba(37, 99, 235, 0.28), transparent 65%), radial-gradient(ellipse 85% 55% at 75% 18%, rgba(124, 58, 237, 0.25), transparent 65%), radial-gradient(ellipse 70% 50% at 50% 42%, rgba(8, 145, 178, 0.16), transparent 70%)',
          }}
        />
      )}

      <DotPattern
        width={28}
        height={28}
        cr={1}
        className="-z-10 text-slate-300/18 [mask-image:radial-gradient(ellipse_78%_68%_at_58%_45%,#000_25%,transparent_100%)]"
      />

      {!reducedMotion && (
        <Particles
          className="pointer-events-none absolute inset-0 -z-10 hidden sm:block"
          quantity={48}
          ease={75}
          staticity={55}
          size={0.6}
          color="#bae6fd"
        />
      )}

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
        {/* Left column: Expressive Typography + Magnetic CTAs */}
        <div className="relative z-10 lg:col-span-6">
          <h1 className="hero-title font-display text-4xl leading-[1.04] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.55rem] xl:text-[4rem]">
            Your Business Deserves a{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              Powerful Digital Presence.
            </span>
          </h1>

          <p className="hero-subtitle mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            We build stunning websites, intelligent AI solutions and engaging
            digital experiences that help businesses stand out and connect with
            customers.
          </p>

          <div className="hero-cta-group mt-7 flex flex-wrap items-center gap-4">
            <MagneticButton
              href={ROUTES.contact}
              onClick={(e) => onSpaNavigate(e, ROUTES.contact)}
              className="hawkeye-btn-primary rounded-xl px-6 py-3.5 text-sm sm:text-base"
            >
              {siteConfig.hero.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              href={ROUTES.ourWork}
              onClick={(e) => onSpaNavigate(e, ROUTES.ourWork)}
              className="hawkeye-btn-secondary rounded-xl px-6 py-3.5 text-sm sm:text-base"
            >
              <Compass className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              {siteConfig.hero.secondaryCta}
            </MagneticButton>
          </div>

          <div className="hero-subtitle mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs font-medium tracking-wider text-slate-400 uppercase">
            <span>Web Architecture</span>
            <span className="text-cyan-400/60" aria-hidden="true">
              /
            </span>
            <span>AI Assistants</span>
            <span className="text-violet-400/60" aria-hidden="true">
              /
            </span>
            <span>Motion &amp; 3D UX</span>
          </div>
        </div>

        {/* Right column: 3D Neural Core + 8 Balanced Orbital Capability Labels */}
        <div className="hero-scroll-layer relative z-10 flex flex-col items-center justify-center lg:col-span-6">
          <div
            ref={visualGroupRef}
            className="hero-core-inner relative flex aspect-square w-full max-w-[360px] items-center justify-center sm:max-w-[520px] lg:max-w-[540px]"
          >
            {/* Outer subtle orbital ring guiding the 8 capability pills */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[9%] hidden rounded-full border border-white/[0.07] sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-12 rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.18),rgba(139,92,246,0.12)_48%,transparent_72%)] blur-2xl"
            />

            {/* Lazy-loaded Three.js 3D Neural Core across all viewports (with static fallback when reduced motion is requested) */}
            <div className="relative h-[86%] w-[86%]">
              {!reducedMotion ? (
                <Suspense fallback={<HeroStaticCore />}>
                  <HeroNeuralCore scrollProgressRef={scrollProgressRef} />
                </Suspense>
              ) : (
                <HeroStaticCore />
              )}
            </div>

            {/* Official Hawk/Eye Emblem integrated cleanly at the centre of the sphere */}
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.28)_0%,rgba(59,130,246,0.14)_45%,transparent_72%)] blur-xl sm:h-44 sm:w-44"
              />
              <img
                src={siteConfig.agency.emblemUrl}
                alt="Hawkeye emblem"
                width={566}
                height={325}
                decoding="async"
                className="relative h-auto w-[31%] object-contain drop-shadow-[0_0_20px_rgba(34,211,238,0.5)] sm:w-[32%]"
              />
            </div>

            {/* 8 Balanced Orbital Capability Labels (Tablet & Desktop) */}
            {siteConfig.hero.floatingChips.map((chip, index) => {
              const Icon =
                chipIcons[chip.id as keyof typeof chipIcons] ?? Target;
              return (
                <div
                  key={chip.id}
                  ref={(el) => {
                    chipRefs.current[index] = el;
                  }}
                  className={`hero-chip glass-chip absolute z-20 hidden items-center gap-2 rounded-full border px-3 py-1.5 backdrop-blur-xl sm:inline-flex ${
                    orbitalPlacements[index] ?? ''
                  } ${orbitalColors[index] ?? ''} ${
                    index % 2 === 0
                      ? 'animate-float-slow'
                      : 'animate-float-delayed'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-display text-xs font-medium whitespace-nowrap text-slate-100">
                    {chip.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Mobile 8-label balanced grid directly beneath the sphere (< 640px) */}
          <div className="mt-3 grid w-full max-w-sm grid-cols-2 gap-2 sm:hidden">
            {siteConfig.hero.floatingChips.map((chip, index) => {
              const Icon =
                chipIcons[chip.id as keyof typeof chipIcons] ?? Target;
              return (
                <div
                  key={chip.id}
                  className={`hero-chip glass-chip flex items-center gap-2 rounded-xl border px-3 py-2 ${
                    orbitalColors[index] ?? ''
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-display truncate text-xs font-medium text-slate-100">
                    {chip.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle bottom hairline fade into About */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent"
      />
    </section>
  );
}
