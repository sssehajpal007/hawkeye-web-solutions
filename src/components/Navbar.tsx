import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NavbarPrecisionEdge } from '@/components/NavbarPrecisionEdge';
import { siteConfig } from '@/config/siteConfig';
import { normalizePathname, onSpaNavigate, ROUTES } from '@/lib/navigation';
import { cn } from '@/lib/utils';

interface NavbarProps {
  currentPath: string;
}

interface SilhouetteMetrics {
  width: number;
  lobeWidth: number;
  lobeHeight: number;
  barHeight: number;
  curveWidth: number;
  radius: number;
  logoSize: number;
}

function buildNavbarPath(m: SilhouetteMetrics): string {
  const { width, lobeWidth, lobeHeight, barHeight, curveWidth, radius } = m;
  const w = Math.max(lobeWidth + curveWidth + 80, width);
  const r = Math.min(radius, barHeight / 2 - 1);
  const rl = Math.min(radius + 4, lobeHeight / 2 - 1);
  const xCurveStart = lobeWidth;
  const xCurveEnd = lobeWidth + curveWidth;
  const c1x = xCurveStart + curveWidth * 0.45;
  const c2x = xCurveStart + curveWidth * 0.55;

  return [
    `M ${rl} 0.75`,
    `L ${w - r} 0.75`,
    `A ${r} ${r} 0 0 1 ${w - 0.75} ${r}`,
    `L ${w - 0.75} ${barHeight - r}`,
    `A ${r} ${r} 0 0 1 ${w - r} ${barHeight - 0.75}`,
    `L ${xCurveEnd} ${barHeight - 0.75}`,
    `C ${c2x} ${barHeight - 0.75}, ${c1x} ${lobeHeight - 0.75}, ${xCurveStart} ${lobeHeight - 0.75}`,
    `L ${rl} ${lobeHeight - 0.75}`,
    `A ${rl} ${rl} 0 0 1 0.75 ${lobeHeight - rl}`,
    `L 0.75 ${rl}`,
    `A ${rl} ${rl} 0 0 1 ${rl} 0.75`,
    'Z',
  ].join(' ');
}

function getResponsiveMetrics(viewportWidth: number, navWidth: number): SilhouetteMetrics {
  if (viewportWidth >= 1024) {
    return {
      width: navWidth,
      lobeWidth: 200,
      lobeHeight: 136,
      barHeight: 60,
      curveWidth: 48,
      radius: 20,
      logoSize: 180,
    };
  }
  if (viewportWidth >= 640) {
    return {
      width: navWidth,
      lobeWidth: 164,
      lobeHeight: 114,
      barHeight: 56,
      curveWidth: 38,
      radius: 18,
      logoSize: 148,
    };
  }
  return {
    width: navWidth,
    lobeWidth: 140,
    lobeHeight: 98,
    barHeight: 52,
    curveWidth: 30,
    radius: 16,
    logoSize: 126,
  };
}

export function Navbar({ currentPath }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);
  const [metrics, setMetrics] = useState<SilhouetteMetrics>(() =>
    getResponsiveMetrics(
      typeof window !== 'undefined' ? window.innerWidth : 1280,
      1216
    )
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    const el = navRef.current;
    if (!el) return;

    const update = () => {
      setMetrics(getResponsiveMetrics(window.innerWidth, el.clientWidth));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const activePath = normalizePathname(currentPath);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const pathD = buildNavbarPath(metrics);

  return (
    <header
      className={cn(
        'pointer-events-none fixed inset-x-0 top-0 z-50 transition-[padding] duration-300',
        scrolled ? 'py-2.5' : 'py-4'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="pointer-events-none relative flex items-start justify-between"
          style={{ minHeight: `${metrics.lobeHeight}px` }}
        >
          {/* Single continuous clipped glass backdrop across the entire asymmetrical silhouette */}
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-0 left-0 w-full transition-[background-color,backdrop-filter] duration-300',
              scrolled
                ? 'bg-[#080d22]/86 backdrop-blur-xl'
                : 'bg-[#080d22]/52 backdrop-blur-lg'
            )}
            style={{
              height: `${metrics.lobeHeight}px`,
              clipPath: `path('${pathD}')`,
              WebkitClipPath: `path('${pathD}')`,
            }}
          />

          {/* Subtle atmospheric inner glass tint across the custom silhouette */}
          <svg
            aria-hidden="true"
            width={metrics.width}
            height={metrics.lobeHeight}
            viewBox={`0 0 ${metrics.width} ${metrics.lobeHeight}`}
            className={cn(
              'pointer-events-none absolute top-0 left-0 h-auto w-full overflow-visible transition-[filter] duration-300',
              scrolled
                ? 'drop-shadow-[0_18px_40px_rgba(0,0,0,0.65)]'
                : 'drop-shadow-[0_12px_32px_rgba(37,99,235,0.16)]'
            )}
          >
            <defs>
              <linearGradient
                id="hawkeyeNavTint"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.08" />
                <stop offset="50%" stopColor="#6366f1" stopOpacity="0.03" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path d={pathD} fill="url(#hawkeyeNavTint)" />
          </svg>

          {/* Multi-layer Precision Energy Edge border */}
          <NavbarPrecisionEdge
            pathD={pathD}
            width={metrics.width}
            height={metrics.lobeHeight}
            scrolled={scrolled}
            reducedMotion={Boolean(prefersReducedMotion)}
          />

          {/* Left expanded region housing the 1:1 original transparent Hawkeye logo */}
          <a
            href={ROUTES.home}
            onClick={(e) => onSpaNavigate(e, ROUTES.home, handleNavClick)}
            aria-label={siteConfig.agency.name}
            className="pointer-events-auto relative z-10 flex shrink-0 items-center justify-center rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            style={{
              width: `${metrics.lobeWidth}px`,
              height: `${metrics.lobeHeight}px`,
            }}
          >
            <img
              src="/brand/hawkeye-logo-original-transparent.png"
              alt="Hawkeye Web Solutions"
              width={1024}
              height={1024}
              decoding="async"
              className="aspect-square max-w-none shrink-0 translate-y-[2px] object-contain"
              style={{
                width: `${metrics.logoSize}px`,
                height: `${metrics.logoSize}px`,
              }}
            />
          </a>

          {/* Right horizontal navigation bar */}
          <div
            className="pointer-events-auto relative z-10 flex flex-1 items-center justify-end gap-4 pr-3 sm:pr-5 lg:justify-between lg:pr-5"
            style={{
              height: `${metrics.barHeight}px`,
              paddingLeft: `${Math.max(16, metrics.curveWidth * 0.65)}px`,
            }}
          >
            {/* Desktop navigation */}
            <div className="hidden items-center gap-1 lg:flex">
              {siteConfig.navigation.map((item) => {
                const isActive = activePath === normalizePathname(item.href);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => onSpaNavigate(e, item.href, handleNavClick)}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'group relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400',
                      isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-3.5 bottom-1.5 h-px origin-left bg-gradient-to-r from-blue-400 to-cyan-300 transition-transform duration-200 ease-out',
                        isActive
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100'
                      )}
                    />
                  </a>
                );
              })}
            </div>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href={ROUTES.contact}
                onClick={(e) => onSpaNavigate(e, ROUTES.contact, handleNavClick)}
                className="hawkeye-btn-primary rounded-xl px-4 py-2 text-sm"
              >
                Get a Quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Mobile & Tablet toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-cyan-400 lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile drawer */}
        <div
          id="mobile-menu"
          className={cn(
            'overflow-hidden transition-[max-height,opacity,transform] duration-300 ease-out lg:hidden',
            mobileOpen
              ? 'pointer-events-auto mt-2 max-h-[440px] translate-y-0 opacity-100'
              : 'pointer-events-none max-h-0 -translate-y-2 opacity-0'
          )}
          aria-hidden={!mobileOpen}
        >
          <div className="rounded-2xl border border-white/15 bg-[#060d20]/96 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.92)] backdrop-blur-2xl">
            <div className="flex flex-col gap-1">
              {siteConfig.navigation.map((item) => {
                const isActive = activePath === normalizePathname(item.href);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => onSpaNavigate(e, item.href, handleNavClick)}
                    aria-current={isActive ? 'page' : undefined}
                    tabIndex={mobileOpen ? 0 : -1}
                    className={cn(
                      'rounded-xl px-4 py-3 text-base font-medium transition-colors',
                      isActive
                        ? 'border border-cyan-400/30 bg-cyan-400/12 text-white'
                        : 'text-slate-200 hover:bg-white/8 hover:text-white'
                    )}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
            <div className="mt-3 border-t border-white/10 pt-3">
              <a
                href={ROUTES.contact}
                onClick={(e) => onSpaNavigate(e, ROUTES.contact, handleNavClick)}
                tabIndex={mobileOpen ? 0 : -1}
                className="hawkeye-btn-primary w-full rounded-xl px-5 py-3 text-sm"
              >
                Get a Quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
