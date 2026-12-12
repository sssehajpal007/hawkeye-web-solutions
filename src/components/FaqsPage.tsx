import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import { MagneticButton } from '@/components/MagneticButton';
import { SectionTransition } from '@/components/SectionTransition';
import { DotPattern } from '@/components/ui/dot-pattern';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { buildWhatsAppUrl, siteConfig } from '@/config/siteConfig';
import { onSpaNavigate, ROUTES } from '@/lib/navigation';
import { cn } from '@/lib/utils';

gsap.registerPlugin(useGSAP);

export function FaqsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.faq-hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.from('.faq-row-item', {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.045,
        ease: 'power3.out',
        delay: 0.14,
      });
    },
    { scope: pageRef }
  );

  const toggleItem = (id: string) => {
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
            'radial-gradient(ellipse 58% 48% at 16% 24%, rgba(59, 130, 246, 0.13), transparent 72%), radial-gradient(ellipse 55% 45% at 82% 72%, rgba(139, 92, 246, 0.1), transparent 72%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4 lg:self-start lg:sticky lg:top-32">
            <div className="faq-hero-stagger inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
              <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-violet-400" />
              FAQs
            </div>
            <h1 className="faq-hero-stagger font-display mt-3 text-3xl leading-[1.08] font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {siteConfig.faq.heading}
            </h1>
            <p className="faq-hero-stagger mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Clear, straightforward answers about pricing, timelines, ownership,
              hosting, maintenance, WhatsApp &amp; AI integrations, and SEO.
            </p>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="faq-hero-stagger mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask a question on WhatsApp
            </a>
          </div>

          {/* Right Expandable FAQ Accordion */}
          <div className="space-y-3.5 lg:col-span-8">
            {siteConfig.faq.items.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-trigger`;
              const numberLabel = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;

              return (
                <div key={item.id} className="faq-row-item">
                  <SpotlightCard
                    spotlightColor={idx % 2 === 0 ? '#38bdf8' : '#8b5cf6'}
                    intensity={isOpen ? 0.14 : 0.09}
                    borderGlow={isOpen ? 0.75 : 0.45}
                    spotlightSize={300}
                    className={cn(
                      'relative overflow-hidden rounded-2xl border p-0 backdrop-blur-xl transition-[border-color] duration-250',
                      isOpen
                        ? 'border-cyan-400/40'
                        : 'border-white/10 hover:border-white/20'
                    )}
                    style={
                      {
                        '--spotlight-card-surface': isOpen
                          ? 'rgba(11, 17, 36, 0.76)'
                          : 'rgba(10, 14, 28, 0.56)',
                        '--spotlight-card-border': isOpen
                          ? 'rgba(56, 189, 248, 0.36)'
                          : 'rgba(255, 255, 255, 0.1)',
                      } as React.CSSProperties
                    }
                  >
                    <h2 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-400 sm:px-6"
                      >
                        <span className="flex items-center gap-4">
                          <span
                            className={cn(
                              'font-mono text-xs font-semibold transition-colors',
                              isOpen ? 'text-cyan-300' : 'text-slate-400'
                            )}
                          >
                            {numberLabel}
                          </span>
                          <span className="font-display text-base font-semibold text-white transition-colors group-hover:text-cyan-200 sm:text-lg">
                            {item.question}
                          </span>
                        </span>
                        <ChevronDown
                          className={cn(
                            'h-5 w-5 shrink-0 text-cyan-300 transition-transform duration-250 ease-out',
                            isOpen && 'rotate-180'
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </h2>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={cn(
                        'grid transition-[grid-template-rows,opacity] duration-250 ease-out',
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-white/8 px-5 pt-4 pb-5 pl-14 text-sm leading-relaxed text-slate-300 sm:px-6 sm:pl-16 sm:text-base">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>

        <SectionTransition compact className="my-10 sm:my-12" />

        {/* Bottom CTA Directing Visitors to /contact */}
        <div className="rounded-3xl border border-cyan-300/20 bg-gradient-to-r from-[#0c1636]/75 via-[#151138]/65 to-[#0a1930]/75 p-7 backdrop-blur-xl sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-300 uppercase">
                Still Have Questions?
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
                Tell us about your project and get a customised answer.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                Share your goals, required features or questions and we will
                respond with clear next steps.
              </p>
            </div>

            <MagneticButton
              href={ROUTES.contact}
              onClick={(e) => onSpaNavigate(e, ROUTES.contact)}
              className="hawkeye-btn-primary rounded-xl px-6 py-3.5 text-sm sm:text-base"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}
