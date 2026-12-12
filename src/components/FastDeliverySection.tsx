import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Zap } from 'lucide-react';
import { MagneticButton } from '@/components/MagneticButton';
import { siteConfig } from '@/config/siteConfig';
import { onSpaNavigate, ROUTES } from '@/lib/navigation';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function FastDeliverySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.delivery-numeral', {
        scale: 0.9,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-14 sm:py-18"
    >
      {/* Atmospheric Horizon Lighting with smooth vertical edge feathering */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#0c1636]/72 via-[#151138]/62 to-[#0a1930]/72 [mask-image:linear-gradient(to_bottom,transparent_0%,#000_16%,#000_84%,transparent_100%)]"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 65% at 28% 50%, rgba(34, 211, 238, 0.16), transparent 70%), radial-gradient(ellipse 50% 60% at 80% 50%, rgba(139, 92, 246, 0.16), transparent 70%)',
          }}
        />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Precision Timer-Inspired Concentric Ring Visual */}
        <div className="delivery-numeral flex justify-center lg:col-span-5">
          <div className="relative flex h-68 w-68 items-center justify-center sm:h-76 sm:w-76">
            {/* Outer rotating calibration ring */}
            <svg
              viewBox="0 0 280 280"
              className="animate-spin-very-slow absolute inset-0 h-full w-full"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="140"
                cy="140"
                r="130"
                stroke="url(#timerRing)"
                strokeWidth="1.5"
                strokeDasharray="8 10"
              />
              <circle
                cx="140"
                cy="140"
                r="110"
                stroke="#38BDF8"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <defs>
                <linearGradient id="timerRing" x1="0" y1="0" x2="280" y2="280">
                  <stop stopColor="#3B82F6" />
                  <stop offset="0.5" stopColor="#22D3EE" />
                  <stop offset="1" stopColor="#A855F7" />
                </linearGradient>
              </defs>
            </svg>

            <div className="relative flex w-full flex-col items-center justify-center text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-[10px] font-semibold tracking-[0.22em] text-cyan-200 uppercase">
                <Zap className="h-3 w-3" aria-hidden="true" />
                Standard Builds
              </span>
              <span className="font-display mt-2 inline-block bg-gradient-to-b from-white via-cyan-100 to-cyan-400 bg-clip-text px-3 text-7xl leading-[1.06] font-bold tracking-tight text-transparent sm:text-8xl">
                {siteConfig.fastDelivery.hours}
              </span>
              <span className="mt-1 font-mono text-xs tracking-[0.24em] text-slate-300 uppercase">
                Hours
              </span>
            </div>
          </div>
        </div>

        {/* Expressive Copy + Eligibility Note */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
            Rapid Turnaround
          </div>

          <h2 className="font-display mt-3 text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {siteConfig.fastDelivery.headline}
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {siteConfig.fastDelivery.description}
          </p>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3.5 text-center md:flex-row md:flex-wrap md:items-center md:justify-start md:gap-4 md:text-left">
            <MagneticButton
              href={ROUTES.contact}
              onClick={(e) => onSpaNavigate(e, ROUTES.contact)}
              className="hawkeye-btn-primary rounded-xl px-7 py-3.5 text-sm sm:text-base"
            >
              {siteConfig.fastDelivery.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <span className="text-xs text-slate-400">
              Subject to content, approvals &amp; project scope
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
