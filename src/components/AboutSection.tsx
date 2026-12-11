import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Bot, Cpu, Layers, MessageSquare } from 'lucide-react';
import { AnimatedGridPattern } from '@/components/ui/animated-grid-pattern';
import { PreviewBorderBeam } from '@/components/PreviewBorderBeam';
import { siteConfig } from '@/config/siteConfig';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.about-editorial-item', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.to('.about-layer-back', {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
        gsap.to('.about-layer-front', {
          y: 24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080b18]/35 py-16 sm:py-20"
    >
      {/* Architectural AnimatedGridPattern masked softly behind the schematic */}
      <AnimatedGridPattern
        numSquares={22}
        maxOpacity={0.14}
        duration={4.5}
        width={48}
        height={48}
        className="-z-10 fill-cyan-300/20 stroke-white/[0.06] [mask-image:radial-gradient(ellipse_65%_65%_at_72%_50%,#000_20%,transparent_95%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 55% 60% at 15% 45%, rgba(37, 99, 235, 0.14), transparent 70%)',
        }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left: Asymmetric Editorial Narrative (no generic card wrapper) */}
        <div className="about-editorial-item lg:col-span-5">
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
            <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-violet-400" />
            About Hawkeye
          </div>

          <h2 className="font-display mt-5 text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
            {siteConfig.about.heading}
          </h2>

          <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
            {siteConfig.about.description}
          </p>

          <p className="mt-5 border-l-2 border-violet-400/50 pl-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            {siteConfig.about.supportingStatement}
          </p>

          {/* Editorial hairline discipline strip */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <p className="font-display text-sm font-semibold text-white">
                Design Craft
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Visual clarity &amp; hierarchy
              </p>
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-cyan-300">
                AI &amp; Tools
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Smart practical workflows
              </p>
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-violet-300">
                Engineering
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Fast &amp; mobile ready
              </p>
            </div>
          </div>
        </div>

        {/* Right: Futuristic Layered Technical Blueprint */}
        <div className="about-editorial-item relative lg:col-span-7">
          <div className="relative mx-auto max-w-2xl py-6">
            {/* Back parallax technical grid layer */}
            <div className="about-layer-back tech-dots-bg absolute inset-x-4 top-0 bottom-0 -z-10 rounded-3xl border border-white/8 bg-[#050b1c]/60" />

            {/* Mid-layer: Responsive Architecture Frame */}
            <div className="glass-panel relative overflow-hidden rounded-3xl border border-white/12 p-5 sm:p-7">
              <PreviewBorderBeam />
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-xs font-semibold tracking-wider text-white uppercase">
                      Web &amp; AI Architecture
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Responsive UI · Intelligent Integrations
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-[11px] font-medium text-violet-200">
                  Web + AI Stack
                </span>
              </div>

              {/* Technical Schematic Grid */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-12">
                {/* Left Viewport Blueprint */}
                <div className="rounded-2xl border border-white/10 bg-[#050a18]/90 p-4 sm:col-span-7">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1.5 text-cyan-300">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      Responsive Layout
                    </span>
                    <span className="font-mono text-slate-500">
                      1440px → 390px
                    </span>
                  </div>

                  {/* Animated wireframe layout */}
                  <div className="mt-4 space-y-2.5">
                    <div className="h-3 w-1/3 rounded-full bg-gradient-to-r from-blue-500/60 to-cyan-400/60" />
                    <div className="h-7 w-full rounded-lg border border-white/8 bg-white/[0.03]" />
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-16 rounded-lg border border-cyan-400/20 bg-cyan-400/8" />
                      <div className="h-16 rounded-lg border border-blue-400/20 bg-blue-400/8" />
                      <div className="h-16 rounded-lg border border-violet-400/20 bg-violet-400/8" />
                    </div>
                  </div>
                </div>

                {/* Right AI Signal Node */}
                <div className="flex flex-col justify-between rounded-2xl border border-violet-400/25 bg-gradient-to-b from-violet-500/12 to-[#050a18]/90 p-4 sm:col-span-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-violet-200">
                    <Bot className="h-4 w-4 text-violet-300" aria-hidden="true" />
                    AI Assistant Layer
                  </div>
                  <div className="my-3 space-y-2">
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] text-slate-300">
                      Service Q&amp;A Routing
                    </div>
                    <div className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1.5 text-[11px] text-cyan-200">
                      Enquiry Capture Active
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>Business-Trained</span>
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Front parallax floating bar */}
            <div className="about-layer-front glass-chip mt-4 ml-auto flex max-w-sm items-center justify-between gap-4 rounded-2xl px-4 py-3 sm:-mt-6 sm:mr-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/15 text-emerald-300">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold text-white">
                    Direct Conversion Touchpoints
                  </p>
                  <p className="text-[11px] text-slate-400">
                    WhatsApp · Booking · Maps · Forms
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] text-cyan-300">LIVE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
