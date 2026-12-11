import { useEffect, useState, type MouseEvent } from 'react';
import { Navbar } from '@/components/Navbar';
import { ScrollProgress } from '@/components/ScrollProgress';
import { StudioBackground } from '@/components/StudioBackground';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ServicesSection } from '@/components/ServicesSection';
import { WhyWebsiteSection } from '@/components/WhyWebsiteSection';
import { PortfolioSection } from '@/components/PortfolioSection';
import { ProcessSection } from '@/components/ProcessSection';
import { FastDeliverySection } from '@/components/FastDeliverySection';
import { FaqSection } from '@/components/FaqSection';
import { QuotationsSection } from '@/components/QuotationsSection';
import { ContactSection } from '@/components/ContactSection';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { Footer } from '@/components/Footer';
import { TermsPage } from '@/components/TermsPage';
import { PrivacyPage } from '@/components/PrivacyPage';
import Noise from '@/components/ui/Noise';
import {
  NAVIGATE_EVENT,
  navigateTo,
  normalizePathname,
  ROUTES,
} from '@/lib/navigation';

export function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : ROUTES.home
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
    if (pathname === ROUTES.terms) {
      document.title = 'Terms & Conditions | Hawkeye Web Solutions';
    } else if (pathname === ROUTES.privacy) {
      document.title = 'Privacy Policy | Hawkeye Web Solutions';
    } else {
      document.title =
        'Hawkeye Web Solutions | Website Design, AI & Digital Solutions';
    }
  }, [pathname]);

  const isLegalPage = pathname === ROUTES.terms || pathname === ROUTES.privacy;

  const handleRootClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!isLegalPage) return;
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
    if (href && href.startsWith('#')) {
      event.preventDefault();
      navigateTo(`${ROUTES.home}${href}`);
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
      <Navbar />

      <main id="main-content" className="relative z-10">
        {pathname === ROUTES.terms ? (
          <TermsPage />
        ) : pathname === ROUTES.privacy ? (
          <PrivacyPage />
        ) : (
          <>
            <HeroSection />
            <AboutSection />
            <ServicesSection />
            <WhyWebsiteSection />
            <PortfolioSection />
            <ProcessSection />
            <FastDeliverySection />
            <FaqSection />
            <QuotationsSection />
            <ContactSection />
          </>
        )}
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
