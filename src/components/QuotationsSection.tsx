import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { MagneticButton } from '@/components/MagneticButton';
import { DotPattern } from '@/components/ui/dot-pattern';
import { siteConfig } from '@/config/siteConfig';
import { onSpaNavigate, ROUTES } from '@/lib/navigation';

export function QuotationsSection() {
  return (
    <section
      id="quotations"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#111333]/55 via-[#090d20]/42 to-transparent py-14 sm:py-18"
    >
      <DotPattern
        width={24}
        height={24}
        cr={0.9}
        className="-z-10 text-violet-300/20 [mask-image:radial-gradient(ellipse_62%_70%_at_50%_40%,#000_20%,transparent_95%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 65% 60% at 50% 15%, rgba(139, 92, 246, 0.18), rgba(14, 165, 233, 0.08) 50%, transparent 78%)',
        }}
      />

      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
          Custom Quotations
        </span>

        <h2 className="font-display mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {siteConfig.quotations.heading}
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {siteConfig.quotations.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {siteConfig.quotations.highlights.map((highlight) => (
            <div
              key={highlight}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-200"
            >
              <CheckCircle2
                className="h-4 w-4 text-cyan-300"
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <MagneticButton
            href={ROUTES.contact}
            onClick={(e) => onSpaNavigate(e, ROUTES.contact)}
            className="hawkeye-btn-primary rounded-xl px-8 py-4 text-sm sm:text-base"
          >
            {siteConfig.quotations.ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
