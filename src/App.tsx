import { useEffect, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from '@/components/Navbar';
import { ScrollProgress } from '@/components/ScrollProgress';
import { StudioBackground } from '@/components/StudioBackground';
import { HeroSection } from '@/components/HeroSection';
import { CapabilitiesTickerSection } from '@/components/CapabilitiesTickerSection';
import { WhyWebsiteSection } from '@/components/WhyWebsiteSection';
import { ProcessSection } from '@/components/ProcessSection';
import { GrowthTerrainSection } from '@/components/GrowthTerrainSection';
import { QuotationsSection } from '@/components/QuotationsSection';
import { SectionTransition } from '@/components/SectionTransition';
import { ServicesPage } from '@/components/ServicesPage';
import { OurWorkPage } from '@/components/OurWorkPage';
import { FaqsPage } from '@/components/FaqsPage';
import { ContactPage } from '@/components/ContactPage';
import { Footer } from '@/components/Footer';
import { TermsPage } from '@/components/TermsPage';
import { PrivacyPage } from '@/components/PrivacyPage';
import Noise from '@/components/ui/Noise';
import { siteConfig } from '@/config/siteConfig';
import {
  NAVIGATE_EVENT,
  navigateTo,
  normalizePathname,
  ROUTES,
  SITE_ORIGIN,
} from '@/lib/navigation';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined'
      ? normalizePathname(window.location.pathname)
      : ROUTES.home
  );

  useEffect(() => {
    const syncPath = () => {
      setPathname(normalizePathname(window.location.pathname));
    };

    window.addEventListener('popstate', syncPath);
    window.addEventListener(NAVIGATE_EVENT, syncPath);
    return () => {
      window.removeEventListener('popstate', syncPath);
      window.removeEventListener(NAVIGATE_EVENT, syncPath);
    };
  }, []);

  useEffect(() => {
    const meta = siteConfig.pageMeta[pathname] ?? siteConfig.pageMeta['/'];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }

    const canonicalPath = siteConfig.pageMeta[pathname] ? pathname : '/';
    const canonicalHref =
      canonicalPath === '/'
        ? `${SITE_ORIGIN}/`
        : `${SITE_ORIGIN}${canonicalPath}`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', canonicalHref);
    }

    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }

    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  const handleRootClick = (event: MouseEvent<HTMLDivElement>) => {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const anchor = (event.target as HTMLElement | null)?.closest('a');
    const href = anchor?.getAttribute('href');
    if (href && href.startsWith('#') && pathname !== ROUTES.home) {
      event.preventDefault();
      navigateTo(`${ROUTES.home}${href}`);
    }
  };

  const renderPageContent = () => {
    switch (pathname) {
      case ROUTES.services:
        return <ServicesPage />;
      case ROUTES.ourWork:
        return <OurWorkPage />;
      case ROUTES.faqs:
        return <FaqsPage />;
      case ROUTES.contact:
        return <ContactPage />;
      case ROUTES.terms:
        return <TermsPage />;
      case ROUTES.privacy:
        return <PrivacyPage />;
      case ROUTES.home:
      default:
        return (
          <>
            <HeroSection />
            <SectionTransition />
            <CapabilitiesTickerSection />
            <SectionTransition />
            <WhyWebsiteSection />
            <SectionTransition />
            <ProcessSection />
            <SectionTransition />
            <div className="hidden lg:block">
              <GrowthTerrainSection />
              <SectionTransition />
            </div>
            <QuotationsSection />
          </>
        );
    }
  };

  return (
    <div
      onClick={handleRootClick}
      className="relative min-h-screen bg-[#060811] text-slate-100"
    >
      {/* Multi-layered fixed studio atmosphere (Atmospheric base + Scroll-linked light planes + ReactBits DarkVeil) */}
      <StudioBackground />

      {/* Subtle static film-grain overlay across the entire viewport */}
      <Noise
        fixed
        fps={0}
        opacity={0.04}
        contrast={0.55}
        blendMode="soft-light"
        zIndex={35}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-xl focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar currentPath={pathname} />

      <main id="main-content" className="relative z-10">
        {renderPageContent()}
      </main>

      <Footer />
    </div>
  );
}

export default App;
