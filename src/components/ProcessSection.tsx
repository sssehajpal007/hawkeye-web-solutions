import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatedGridPattern } from '@/components/ui/animated-grid-pattern';
import { siteConfig } from '@/config/siteConfig';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.fromTo(
        '.timeline-spine-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 76%',
            end: 'bottom 68%',
            scrub: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.timeline-row').forEach((row) => {
        gsap.from(row, {
          x: -20,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 84%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-transparent via-[#070a18]/50 to-transparent pt-16 pb-14 sm:pt-20 sm:pb-16"
    >
      <AnimatedGridPattern
        numSquares={18}
        maxOpacity={0.1}
        duration={5}
        width={52}
        height={52}
        className="-z-10 fill-violet-300/20 stroke-white/[0.05] [mask-image:radial-gradient(ellipse_65%_65%_at_70%_50%,#000_20%,transparent_95%)]"
      />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Sticky Editorial Intro */}
        <div className="lg:col-span-5 lg:self-start lg:sticky lg:top-28">
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
            <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-violet-400" />
            How It Works
          </div>
          <h2 className="font-display mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {siteConfig.process.heading}
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300">
            A focused four-stage workflow designed to take your business from
            initial requirements to a polished, live online presence.
          </p>
        </div>

        {/* Right Scroll-Driven Connected Vertical Timeline */}
        <div className="timeline-container relative pl-10 sm:pl-14 lg:col-span-7">
          {/* Spine Track */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-3.5 w-[2px] bg-white/10 sm:left-5"
          >
            <div className="timeline-spine-fill h-full w-full origin-top bg-gradient-to-b from-blue-500 via-cyan-300 to-violet-500 shadow-[0_0_14px_rgba(34,211,238,0.8)]" />
          </div>

          <div className="space-y-8 sm:space-y-9">
            {siteConfig.process.steps.map((item, idx) => (
              <div
                key={item.step}
                className="timeline-row group relative border-b border-white/8 pb-7 last:border-b-0 last:pb-0"
              >
                {/* Connected Node Marker */}
                <span className="absolute top-1 -left-10 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-300/45 bg-[#071128] font-display text-xs font-bold text-cyan-200 shadow-[0_0_20px_-2px_rgba(34,211,238,0.55)] transition-transform duration-300 group-hover:scale-110 sm:-left-14 sm:h-10 sm:w-10 sm:text-sm">
                  0{idx + 1}
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-300 uppercase">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {item.title}
                </h3>

                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
