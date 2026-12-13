import { Mail } from 'lucide-react';
import { SectionTransition } from '@/components/SectionTransition';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { buildWhatsAppUrl, siteConfig } from '@/config/siteConfig';
import { onSpaNavigate, ROUTES } from '@/lib/navigation';

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V4.96c-.28-.04-1.23-.12-2.34-.12-2.31 0-3.9 1.41-3.9 4v2.16H7.8v3h2.66v8h3.04Z" />
    </svg>
  );
}

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      <SectionTransition />
      <footer className="relative z-10 bg-gradient-to-b from-[#04050c]/70 to-[#04050c]/92 pt-12 pb-8 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Agency Brand & Tagline */}
          <div className="lg:col-span-4">
            <a
              href={ROUTES.home}
              onClick={(e) => onSpaNavigate(e, ROUTES.home)}
              aria-label={siteConfig.agency.name}
              className="inline-block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <img
                src="/brand/hawkeye-logo-original-transparent.png"
                alt={siteConfig.agency.name}
                width={1024}
                height={1024}
                decoding="async"
                className="aspect-square h-36 w-36 object-contain sm:h-40 sm:w-40"
              />
            </a>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              {siteConfig.agency.tagline}
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-500">
              Modern websites, intelligent integrations, AI chatbot solutions,
              UI/UX craft, SEO foundations and social media creatives.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-slate-300 uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => onSpaNavigate(e, item.href)}
                    className="text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-slate-300 uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.services.items.map((service) => (
                <li key={service.id}>
                  <a
                    href={ROUTES.services}
                    onClick={(e) => onSpaNavigate(e, ROUTES.services)}
                    className="text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-slate-300 uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-3 text-slate-300 transition-colors hover:text-cyan-200 active:scale-[0.98]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-cyan-300"
                    aria-hidden="true"
                  />
                  <span className="break-all">{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-slate-300 transition-colors hover:text-sky-200 active:scale-[0.98]"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0 text-sky-300" />
                  <span>{siteConfig.contact.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-slate-300 transition-colors hover:text-blue-200 active:scale-[0.98]"
                >
                  <FacebookIcon className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>{siteConfig.contact.facebookHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with us on WhatsApp"
                  className="group inline-flex items-center gap-3 text-slate-300 transition-[color,transform] duration-200 hover:text-emerald-300 active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-emerald-400 transition-transform duration-200 group-hover:scale-110" />
                  <span>WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {siteConfig.agency.copyrightYear} {siteConfig.agency.name}.
            All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={ROUTES.terms}
              onClick={(e) => onSpaNavigate(e, ROUTES.terms)}
              className="text-slate-400 transition-colors hover:text-cyan-300"
            >
              Terms &amp; Conditions
            </a>
            <a
              href={ROUTES.privacy}
              onClick={(e) => onSpaNavigate(e, ROUTES.privacy)}
              className="text-slate-400 transition-colors hover:text-cyan-300"
            >
              Privacy Policy
            </a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">
              &middot;
            </span>
            <p className="text-slate-500">Precision. Technology. Creativity.</p>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
