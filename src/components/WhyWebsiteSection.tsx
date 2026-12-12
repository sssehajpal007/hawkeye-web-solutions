import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Clock, Compass, MessageSquareMore, ShieldCheck } from 'lucide-react';
import { DotPattern } from '@/components/ui/dot-pattern';
import { siteConfig } from '@/config/siteConfig';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const journeyOrder = [
  {
    stage: '01 · Discovery',
    flowLabel: 'Business discovery',
    benefitId: 'reach',
    icon: Compass,
    accent: 'border-blue-400/35 text-blue-300 bg-blue-500/15',
  },
  {
    stage: '02 · First Impression',
    flowLabel: 'Website visit',
    benefitId: 'credibility',
    icon: ShieldCheck,
    accent: 'border-cyan-400/35 text-cyan-300 bg-cyan-500/15',
  },
  {
    stage: '03 · 24/7 Exploration',
    flowLabel: 'Customer explores services',
    benefitId: 'available',
    icon: Clock,
    accent: 'border-sky-400/35 text-sky-300 bg-sky-500/15',
  },
  {
    stage: '04 · Conversion',
    flowLabel: 'Customer contacts the business',
    benefitId: 'enquiries',
    icon: MessageSquareMore,
    accent: 'border-violet-400/35 text-violet-300 bg-violet-500/15',
  },
] as const;

export function WhyWebsiteSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.journey-node', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.journey-track',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.fromTo(
        '.journey-progress-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.journey-track',
            start: 'top 82%',
            end: 'bottom 55%',
            scrub: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-transparent via-[#0a1026]/48 to-transparent py-16 backdrop-blur-[2px] sm:py-20"
    >
      <DotPattern
        width={24}
        height={24}
        cr={0.95}
        className="-z-10 text-cyan-300/20 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_25%,transparent_95%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 45%, rgba(56, 189, 248, 0.11), transparent 72%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
            Digital Customer Journey
          </div>
          <h2 className="font-display mt-3 text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            {siteConfig.whyWebsite.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
            {siteConfig.whyWebsite.subheadline}
          </p>
        </div>

        {/* Connected Customer Journey Flow */}
        <div className="journey-track relative mt-11">
          {/* Desktop Animated Flow Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 right-14 left-14 hidden h-[2px] bg-white/10 lg:block"
          >
            <div className="journey-progress-line h-full w-full origin-left bg-gradient-to-r from-blue-500 via-cyan-300 to-violet-500 shadow-[0_0_16px_rgba(34,211,238,0.7)]" />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {journeyOrder.map((step, idx) => {
              const benefit = siteConfig.whyWebsite.benefits.find(
                (b) => b.id === step.benefitId
              );
              if (!benefit) return null;
              const Icon = step.icon;

              return (
                <div
                  key={benefit.id}
                  className="journey-node group relative flex flex-col"
                >
                  {/* Node Anchor */}
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                    <span
                      className={`relative z-10 flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl border backdrop-blur-xl transition-transform duration-300 group-hover:scale-105 ${step.accent}`}
                    >
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>

                    <div>
                      <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-cyan-300/90 uppercase">
                        {step.stage}
                      </span>
                      <p className="font-display text-sm font-medium text-slate-300">
                        {step.flowLabel}
                      </p>
                    </div>
                  </div>

                  {/* Editorial Description Block (no generic card box) */}
                  <div className="mt-5 border-l border-white/12 pl-4 transition-colors duration-300 group-hover:border-cyan-400/50">
                    <h3 className="font-display text-xl font-bold text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {benefit.description}
                    </p>
                  </div>

                  {idx < journeyOrder.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="mt-4 hidden font-mono text-xs text-slate-600 lg:hidden"
                    >
                      ↓
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
