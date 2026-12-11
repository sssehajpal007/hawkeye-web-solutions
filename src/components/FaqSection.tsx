import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '@/config/siteConfig';
import { cn } from '@/lib/utils';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    siteConfig.faq.items[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative bg-transparent py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 55% 55% at 15% 30%, rgba(59, 130, 246, 0.1), transparent 72%)',
        }}
      />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-4 lg:self-start lg:sticky lg:top-28">
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
            <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-violet-400" />
            FAQ
          </div>
          <h2 className="font-display mt-4 text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-4xl">
            {siteConfig.faq.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Clear answers on project pricing, timelines, mobile support,
            hosting, WhatsApp &amp; AI integrations.
          </p>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ask a question on WhatsApp
          </a>
        </div>

        {/* Right Hairline-Divided Accordion Rows (no repetitive glass boxes) */}
        <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
          {siteConfig.faq.items.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-trigger`;

            return (
              <div key={item.id} className="transition-colors">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-400 sm:py-6"
                  >
                    <span className="flex items-center gap-4">
                      <span
                        className={cn(
                          'font-mono text-xs font-semibold transition-colors',
                          isOpen ? 'text-cyan-300' : 'text-slate-500'
                        )}
                      >
                        0{idx + 1}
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
                </h3>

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
                    <p className="pb-6 pl-9 text-sm leading-relaxed text-slate-300 sm:pl-10 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
