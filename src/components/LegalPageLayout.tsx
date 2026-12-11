import type { ReactNode } from 'react';
import { ArrowLeft, FileText, Shield } from 'lucide-react';
import { navigateTo, ROUTES } from '@/lib/navigation';

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  intro: string;
  icon: 'terms' | 'privacy';
  children: ReactNode;
}

export function LegalPageLayout({
  title,
  lastUpdated,
  intro,
  icon,
  children,
}: LegalPageLayoutProps) {
  const Icon = icon === 'terms' ? FileText : Shield;

  return (
    <article className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-24 lg:pt-48">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 8%, rgba(56, 189, 248, 0.11), transparent 70%), radial-gradient(ellipse 50% 40% at 85% 32%, rgba(139, 92, 246, 0.08), transparent 72%)',
        }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <a
          href={ROUTES.home}
          onClick={(e) => {
            e.preventDefault();
            navigateTo(ROUTES.home);
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/35 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
          Back to Home
        </a>

        <header className="mt-8 rounded-3xl border border-white/12 bg-[#090e21]/78 p-6 backdrop-blur-xl sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-cyan-200 uppercase">
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            Legal Information
          </div>

          <h1 className="font-display mt-5 text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <p className="mt-4 text-sm font-medium text-cyan-200/90">
            <span className="font-semibold text-white">Last Updated:</span>{' '}
            {lastUpdated}
          </p>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300">
            {intro}
          </p>
        </header>

        <div className="mt-8 space-y-6 rounded-3xl border border-white/10 bg-[#080c1d]/75 p-6 backdrop-blur-xl sm:p-10">
          {children}
        </div>
      </div>
    </article>
  );
}

interface LegalSectionProps {
  heading: string;
  children: ReactNode;
}

export function LegalSection({ heading, children }: LegalSectionProps) {
  return (
    <section className="border-b border-white/8 pb-6 last:border-b-0 last:pb-0">
      <h2 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
        {heading}
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
        {children}
      </div>
    </section>
  );
}
