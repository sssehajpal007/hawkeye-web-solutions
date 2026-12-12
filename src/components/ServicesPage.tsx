import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  Globe,
  Plug,
  Search,
  Share2,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { MagneticButton } from '@/components/MagneticButton';
import { SectionTransition } from '@/components/SectionTransition';
import { ServiceVisual } from '@/components/ServiceVisuals';
import { TiltSurface } from '@/components/TiltSurface';
import { DotPattern } from '@/components/ui/dot-pattern';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { siteConfig, type ServiceItem } from '@/config/siteConfig';
import { onSpaNavigate, ROUTES } from '@/lib/navigation';
import { cn } from '@/lib/utils';

gsap.registerPlugin(useGSAP);

const serviceIcons: Record<ServiceItem['iconKey'], typeof Globe> = {
  globe: Globe,
  plug: Plug,
  bot: Bot,
  sparkles: Sparkles,
  search: Search,
  wrench: Wrench,
  share: Share2,
};

export function ServicesPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.services-hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.from('.service-accordion-card', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.055,
        ease: 'power3.out',
        delay: 0.15,
      });
    },
    { scope: pageRef }
  );

  // Staggered reveal inside the currently expanded capability module
  useGSAP(
    () => {
      if (!openId) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const panel = document.getElementById(`${openId}-panel`);
      if (!panel) return;
      const items = panel.querySelectorAll('.service-panel-reveal');
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    },
    { scope: pageRef, dependencies: [openId] }
  );

  const toggleModule = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      ref={pageRef}
      className="relative overflow-hidden pt-36 pb-16 sm:pt-42 sm:pb-20 lg:pt-44"
    >
      <DotPattern
        width={28}
        height={28}
        cr={0.95}
        className="-z-10 text-cyan-300/18 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_18%,#000_25%,transparent_95%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 65% 42% at 78% 14%, rgba(14, 165, 233, 0.14), transparent 72%), radial-gradient(ellipse 60% 42% at 18% 55%, rgba(124, 58, 237, 0.12), transparent 72%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <header className="grid grid-cols-1 items-end gap-6 pb-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="services-hero-stagger inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
              <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-violet-400" />
              Technology &amp; Capabilities
            </div>
            <h1 className="services-hero-stagger font-display mt-3 text-3xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              {siteConfig.services.heading}
            </h1>
          </div>
          <div className="services-hero-stagger space-y-3 lg:col-span-5">
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {siteConfig.services.subheadline}
            </p>
            <p className="font-mono text-xs tracking-wider text-cyan-300/85 uppercase">
              Select any module to expand deliverables &amp; preview
            </p>
          </div>
        </header>

        <SectionTransition compact className="mt-2 mb-6" />

        {/* 7 Expandable Capability Modules (all collapsed initially) */}
        <div className="space-y-4">
          {siteConfig.services.items.map((service, idx) => {
            const isOpen = openId === service.id;
            const Icon = serviceIcons[service.iconKey] ?? Globe;
            const buttonId = `${service.id}-trigger`;
            const panelId = `${service.id}-panel`;
            const spotlightColor = idx % 2 === 0 ? '#38bdf8' : '#a855f7';

            return (
              <div key={service.id} className="service-accordion-card">
                <SpotlightCard
                  spotlightColor={spotlightColor}
                  intensity={isOpen ? 0.16 : 0.12}
                  borderGlow={isOpen ? 0.85 : 0.55}
                  spotlightSize={340}
                  className={cn(
                    'relative overflow-hidden rounded-3xl border p-0 backdrop-blur-xl transition-[border-color,box-shadow] duration-300',
                    isOpen
                      ? 'border-cyan-400/45 shadow-[0_22px_60px_-24px_rgba(34,211,238,0.35)]'
                      : 'border-white/10 hover:border-white/20'
                  )}
                  style={
                    {
                      '--spotlight-card-surface': isOpen
                        ? 'rgba(11, 17, 36, 0.78)'
                        : 'rgba(10, 14, 28, 0.58)',
                      '--spotlight-card-border': isOpen
                        ? 'rgba(56, 189, 248, 0.42)'
                        : 'rgba(255, 255, 255, 0.1)',
                    } as React.CSSProperties
                  }
                >
                  {/* Active Top Edge Illumination Sweep */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 transition-transform duration-500 ease-out',
                      isOpen ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    )}
                  />

                  <h2 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleModule(service.id)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-400 sm:px-8 sm:py-6"
                    >
                      <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                        <span
                          className={cn(
                            'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 sm:h-12 sm:w-12',
                            isOpen
                              ? 'border-cyan-400/45 bg-cyan-400/15 text-cyan-200 shadow-[0_0_24px_-6px_rgba(34,211,238,0.65)]'
                              : 'border-white/12 bg-white/[0.04] text-slate-300 group-hover:border-cyan-400/35 group-hover:text-cyan-200'
                          )}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span
                              className={cn(
                                'font-mono text-xs font-semibold tracking-[0.18em] transition-colors',
                                isOpen ? 'text-cyan-300' : 'text-slate-400'
                              )}
                            >
                              {service.number}
                            </span>
                            {service.id === 'seo' && (
                              <span className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-200 uppercase">
                                SEO
                              </span>
                            )}
                          </div>
                          <span className="font-display mt-0.5 block text-lg font-bold tracking-tight text-white transition-colors group-hover:text-cyan-100 sm:text-2xl">
                            {service.title}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="hidden font-mono text-[11px] tracking-wider text-slate-400 uppercase sm:inline">
                          {isOpen ? 'Collapse' : 'Explore'}
                        </span>
                        <span
                          className={cn(
                            'flex h-9 w-9 items-center justify-center rounded-xl border transition-colors duration-200',
                            isOpen
                              ? 'border-cyan-400/40 bg-cyan-400/15 text-cyan-200'
                              : 'border-white/12 bg-white/[0.04] text-slate-300 group-hover:border-cyan-400/30 group-hover:text-white'
                          )}
                        >
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 transition-transform duration-300 ease-out',
                              isOpen && 'rotate-180'
                            )}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </button>
                  </h2>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-white/10 px-5 pt-6 pb-7 sm:px-8 sm:pt-7 sm:pb-9">
                        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                          <div className="lg:col-span-7">
                            <p className="service-panel-reveal max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                              {service.description}
                            </p>

                            {service.note && (
                              <p className="service-panel-reveal mt-4 max-w-2xl rounded-2xl border border-violet-400/25 bg-violet-500/10 p-3.5 text-xs leading-relaxed text-violet-100 sm:text-sm">
                                {service.note}
                              </p>
                            )}

                            <ul className="service-panel-reveal mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                              {service.features.map((feature) => (
                                <li
                                  key={feature}
                                  className="flex items-start gap-2.5 text-sm text-slate-200"
                                >
                                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
                                    <Check
                                      className="h-3 w-3"
                                      aria-hidden="true"
                                    />
                                  </span>
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="service-panel-reveal mt-7">
                              <a
                                href={ROUTES.contact}
                                onClick={(e) => onSpaNavigate(e, ROUTES.contact)}
                                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                              >
                                Request a quote for {service.title}
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                              </a>
                            </div>
                          </div>

                          <div className="service-panel-reveal lg:col-span-5">
                            {isOpen && (
                              <TiltSurface maxTilt={4}>
                                <ServiceVisual serviceId={service.id} />
                              </TiltSurface>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>

        <SectionTransition compact className="my-10 sm:my-12" />

        {/* Bottom CTA Banner */}
        <div className="rounded-3xl border border-cyan-300/20 bg-gradient-to-r from-[#0c1636]/75 via-[#151138]/65 to-[#0a1930]/75 p-7 backdrop-blur-xl sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-300 uppercase">
                Customised Project Scope
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
                Need a tailored combination of services?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                Tell us what your business needs and we will prepare a clear,
                customised quotation without hidden charges.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton
                href={ROUTES.contact}
                onClick={(e) => onSpaNavigate(e, ROUTES.contact)}
                className="hawkeye-btn-primary rounded-xl px-6 py-3.5 text-sm sm:text-base"
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton
                href={ROUTES.ourWork}
                onClick={(e) => onSpaNavigate(e, ROUTES.ourWork)}
                className="hawkeye-btn-secondary rounded-xl px-6 py-3.5 text-sm sm:text-base"
              >
                Explore Our Work
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
