import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Check } from 'lucide-react';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { TiltSurface } from '@/components/TiltSurface';
import { ServiceVisual } from '@/components/ServiceVisuals';
import { siteConfig } from '@/config/siteConfig';
import { cn } from '@/lib/utils';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.utils.toArray<HTMLElement>('.service-showcase-row').forEach((row) => {
        gsap.from(row, {
          y: 36,
          opacity: 0,
          duration: 0.75,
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
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/8 bg-gradient-to-b from-transparent via-[#090d1f]/42 to-transparent py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 65% 40% at 80% 20%, rgba(14, 165, 233, 0.12), transparent 70%), radial-gradient(ellipse 60% 42% at 20% 72%, rgba(124, 58, 237, 0.13), transparent 70%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Left-aligned editorial section header */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-white/10 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
              <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-violet-400" />
              Technology &amp; Capabilities
            </div>
            <h2 className="font-display mt-3 text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {siteConfig.services.heading}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-slate-300 lg:col-span-5">
            {siteConfig.services.subheadline}
          </p>
        </div>

        {/* 7 Distinct Interactive Service Showcases */}
        <div className="mt-10 space-y-6 lg:space-y-7">
          {siteConfig.services.items.map((service, idx) => {
            const visualFirst = idx % 2 === 1;

            return (
              <div key={service.id} className="service-showcase-row">
                <SpotlightCard
                  spotlightColor={idx % 2 === 0 ? '#38bdf8' : '#a855f7'}
                  intensity={0.14}
                  borderGlow={0.65}
                  spotlightSize={340}
                  className="group rounded-3xl border border-white/10 p-6 backdrop-blur-xl sm:p-8 lg:p-10"
                  style={
                    {
                      '--spotlight-card-surface': 'rgba(10, 14, 28, 0.58)',
                      '--spotlight-card-border': 'rgba(255, 255, 255, 0.1)',
                    } as React.CSSProperties
                  }
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    {/* Text + Approved Service List */}
                    <div
                      className={cn(
                        'lg:col-span-7',
                        visualFirst && 'lg:order-2'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-display text-sm font-bold tracking-[0.2em] text-cyan-300">
                          {service.number}
                        </span>
                        <span className="h-px w-10 bg-white/15" />
                        <span className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                          Capability Module
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {service.title}
                      </h3>

                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                        {service.description}
                      </p>

                      {service.note && (
                        <p className="mt-4 max-w-2xl rounded-2xl border border-violet-400/25 bg-violet-500/10 p-3.5 text-xs leading-relaxed text-violet-100 sm:text-sm">
                          {service.note}
                        </p>
                      )}

                      <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-sm text-slate-200"
                          >
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Dedicated Interactive Visual Stage */}
                    <div
                      className={cn(
                        'lg:col-span-5',
                        visualFirst && 'lg:order-1'
                      )}
                    >
                      <TiltSurface maxTilt={4}>
                        <ServiceVisual serviceId={service.id} />
                      </TiltSurface>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
