import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Info,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import { MagneticButton } from '@/components/MagneticButton';
import { SectionTransition } from '@/components/SectionTransition';
import { TiltSurface } from '@/components/TiltSurface';
import { DotPattern } from '@/components/ui/dot-pattern';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { siteConfig, type PortfolioProject } from '@/config/siteConfig';
import { onSpaNavigate, ROUTES } from '@/lib/navigation';
import { cn } from '@/lib/utils';

gsap.registerPlugin(useGSAP);

export function OurWorkPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>(
    'desktop'
  );

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.work-hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.from('.portfolio-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.15,
      });
    },
    { scope: pageRef }
  );

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const openPreview = (project: PortfolioProject) => {
    setPreviewDevice('desktop');
    setSelectedProject(project);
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
        className="-z-10 text-violet-300/18 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_18%,#000_25%,transparent_95%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 78% 18%, rgba(139, 92, 246, 0.14), transparent 70%), radial-gradient(ellipse 60% 48% at 22% 80%, rgba(37, 99, 235, 0.14), transparent 72%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <header className="flex flex-col justify-between gap-5 pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="work-hero-stagger inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
              <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-violet-400" />
              Website Demo Gallery
            </div>
            <h1 className="work-hero-stagger font-display mt-3 text-3xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              {siteConfig.portfolio.heading}
            </h1>
            <p className="work-hero-stagger mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
              {siteConfig.portfolio.subheadline}
            </p>
          </div>

          <div className="work-hero-stagger flex max-w-md items-start gap-2.5 rounded-2xl border border-cyan-400/20 bg-cyan-400/8 px-4 py-3 text-xs leading-relaxed text-cyan-100/90">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"
              aria-hidden="true"
            />
            <span>{siteConfig.portfolio.demoNotice}</span>
          </div>
        </header>

        <SectionTransition compact className="mt-2 mb-8" />

        {/* Responsive Demo Gallery Grid */}
        <div className="portfolio-grid grid grid-cols-1 items-stretch gap-7 md:grid-cols-2">
          {siteConfig.portfolio.projects.map((project, idx) => (
            <div key={project.id} className="portfolio-card h-full">
              <TiltSurface maxTilt={3.5} className="h-full">
                <SpotlightCard
                  spotlightColor={idx % 2 === 0 ? '#38bdf8' : '#a855f7'}
                  intensity={0.16}
                  borderGlow={0.7}
                  spotlightSize={320}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 p-0 backdrop-blur-xl"
                  style={
                    {
                      '--spotlight-card-surface': 'rgba(10, 14, 28, 0.64)',
                      '--spotlight-card-border': 'rgba(255, 255, 255, 0.1)',
                    } as React.CSSProperties
                  }
                >
                  {/* Browser Window Thumbnail Frame */}
                  <div className="relative border-b border-white/10 bg-[#050a19] p-4 pb-6 sm:p-5 sm:pb-7">
                    <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-[#0b1429] px-3 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/60" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/60" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
                      </div>
                      <div className="truncate rounded-md bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-400">
                        {project.displayUrl}
                      </div>
                      {project.isDemo && (
                        <span className="shrink-0 rounded-full border border-cyan-300/30 bg-cyan-400/12 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-cyan-200 uppercase">
                          {project.demoLabel}
                        </span>
                      )}
                    </div>

                    <div className="relative">
                      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#040814]">
                        <img
                          src={project.desktopImage}
                          alt={project.desktopAlt}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                        />
                      </div>

                      {project.mobileImage && (
                        <div className="pointer-events-none absolute -right-1 -bottom-3 w-[23%] min-w-[78px] max-w-[116px] overflow-hidden rounded-2xl border-2 border-slate-700/90 bg-[#040814] shadow-[0_18px_36px_rgba(0,0,0,0.85)] transition-transform duration-300 ease-out group-hover:-translate-y-1 sm:right-2 sm:-bottom-4">
                          <img
                            src={project.mobileImage}
                            alt={
                              project.mobileAlt ??
                              `${project.title} mobile view`
                            }
                            loading="lazy"
                            className="aspect-[1/2] w-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Metadata & Actions */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                        {project.category}
                      </span>

                      <h2 className="font-display mt-2 text-2xl font-bold text-white">
                        {project.title}
                      </h2>

                      <p className="mt-2.5 min-h-[3.75rem] text-sm leading-relaxed text-slate-300">
                        {project.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                        >
                          View Live Demo
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openPreview(project)}
                          className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                        >
                          View Live Demo
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}

                      <a
                        href={ROUTES.contact}
                        onClick={(e) => onSpaNavigate(e, ROUTES.contact)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/35 hover:bg-white/10"
                      >
                        Build Similar
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </TiltSurface>
            </div>
          ))}
        </div>

        <SectionTransition compact className="my-10 sm:my-12" />

        {/* Bottom Custom Website CTA */}
        <div className="rounded-3xl border border-white/12 bg-[#0a1026]/70 p-7 backdrop-blur-xl sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-300 uppercase">
                Custom Demo &amp; Build Enquiries
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
                Looking for a concept tailored to your industry?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                We craft tailored websites for clinics, restaurants, real estate
                firms, professional services and modern brands.
              </p>
            </div>

            <MagneticButton
              href={ROUTES.contact}
              onClick={(e) => onSpaNavigate(e, ROUTES.contact)}
              className="hawkeye-btn-primary rounded-xl px-6 py-3.5 text-sm sm:text-base"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Interactive Demo Concept Preview Modal (for unlinked demo concepts) */}
      {selectedProject &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020612]/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="glass-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-cyan-300/25 bg-[#071024]/95 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#071024] px-5 py-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3
                      id="demo-modal-title"
                      className="font-display text-lg font-bold text-white"
                    >
                      {selectedProject.title}
                    </h3>
                    <span className="rounded-full border border-cyan-300/30 bg-cyan-400/12 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-cyan-200 uppercase">
                      {selectedProject.demoLabel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {selectedProject.category}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {selectedProject.mobileImage && (
                    <div className="inline-flex rounded-xl border border-white/10 bg-white/5 p-1">
                      <button
                        type="button"
                        onClick={() => setPreviewDevice('desktop')}
                        className={cn(
                          'inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
                          previewDevice === 'desktop'
                            ? 'bg-cyan-400/20 text-cyan-200'
                            : 'text-slate-400 hover:text-white'
                        )}
                      >
                        <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                        Desktop
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewDevice('mobile')}
                        className={cn(
                          'inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
                          previewDevice === 'mobile'
                            ? 'bg-cyan-400/20 text-cyan-200'
                            : 'text-slate-400 hover:text-white'
                        )}
                      >
                        <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                        Mobile
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close preview modal"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto bg-[#040814] p-5 sm:p-6">
                {previewDevice === 'desktop' ? (
                  <img
                    src={selectedProject.desktopImage}
                    alt={selectedProject.desktopAlt}
                    className="mx-auto w-full rounded-2xl border border-white/10 object-contain"
                  />
                ) : (
                  <img
                    src={
                      selectedProject.mobileImage ??
                      selectedProject.desktopImage
                    }
                    alt={
                      selectedProject.mobileAlt ?? selectedProject.desktopAlt
                    }
                    className="mx-auto max-h-[60vh] w-auto rounded-3xl border-2 border-slate-700 object-contain"
                  />
                )}
                <p className="mt-4 text-center text-sm text-slate-300">
                  {selectedProject.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#071024] px-5 py-3.5">
                <span className="text-xs text-slate-400">
                  Want a custom website tailored to your brand?
                </span>
                <a
                  href={ROUTES.contact}
                  onClick={(e) =>
                    onSpaNavigate(e, ROUTES.contact, () =>
                      setSelectedProject(null)
                    )
                  }
                  className="hawkeye-btn-primary rounded-xl px-4 py-2 text-xs sm:text-sm"
                >
                  Request a Free Quote
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
