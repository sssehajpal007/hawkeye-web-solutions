import { useEffect, useRef } from 'react';
import { siteConfig } from '@/config/siteConfig';
import { onSpaNavigate, ROUTES } from '@/lib/navigation';
import { cn } from '@/lib/utils';

interface TickerItem {
  readonly label: string;
  readonly filled: boolean;
}

interface TickerRowProps {
  items: readonly TickerItem[];
  direction: 'rtl' | 'ltr';
  desktopPxPerSec: number;
  mobilePxPerSec: number;
  filledGradientClass: string;
}

function TickerRow({
  items,
  direction,
  desktopPxPerSec,
  mobilePxPerSec,
  filledGradientClass,
}: TickerRowProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstHalfRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const half = firstHalfRef.current;
    if (!track || !half) return;

    const updateDuration = () => {
      const halfWidth = half.getBoundingClientRect().width;
      if (halfWidth <= 0) return;

      const isMobile = window.innerWidth < 768;
      const targetSpeed = isMobile ? mobilePxPerSec : desktopPxPerSec;
      const durationSec = Math.max(24, halfWidth / targetSpeed);
      track.style.setProperty('--ticker-duration', `${durationSec.toFixed(2)}s`);
    };

    updateDuration();

    // Re-sync cleanly once Google Fonts (Space Grotesk 700) finish loading
    let active = true;
    document.fonts?.ready?.then(() => {
      if (active) updateDuration();
    });

    const ro = new ResizeObserver(updateDuration);
    ro.observe(half);
    window.addEventListener('resize', updateDuration, { passive: true });

    return () => {
      active = false;
      ro.disconnect();
      window.removeEventListener('resize', updateDuration);
    };
  }, [desktopPxPerSec, mobilePxPerSec]);

  const trackClass =
    direction === 'rtl' ? 'ticker-track-rtl' : 'ticker-track-ltr';

  const renderGroup = (copyIdx: number) => (
    <div
      key={copyIdx}
      ref={copyIdx === 0 ? firstHalfRef : undefined}
      aria-hidden={copyIdx === 1}
      className="flex shrink-0 items-center"
    >
      {items.map((item, itemIdx) => {
        const isCyanDiamond = itemIdx % 2 === 0;
        return (
          <div
            key={`${copyIdx}-${itemIdx}-${item.label}`}
            className="flex shrink-0 items-center"
          >
            <a
              href={ROUTES.services}
              onClick={(e) => onSpaNavigate(e, ROUTES.services)}
              tabIndex={copyIdx === 1 ? -1 : undefined}
              className={cn(
                'font-display inline-block px-5 text-[clamp(1.875rem,4.3vw,3.875rem)] leading-[1.08] font-bold tracking-tight whitespace-nowrap uppercase transition-opacity duration-200 hover:opacity-90 sm:px-7 lg:px-8',
                item.filled ? filledGradientClass : 'text-outline-silver'
              )}
            >
              {item.label}
            </a>

            {/* Alternating Cyan / Soft Violet diamond separator */}
            <span
              aria-hidden="true"
              className={cn(
                'mx-1 inline-block h-2 w-2 shrink-0 rotate-45 sm:h-2.5 sm:w-2.5',
                isCyanDiamond
                  ? 'bg-cyan-400/70 shadow-[0_0_10px_rgba(34,211,238,0.45)]'
                  : 'bg-violet-400/65 shadow-[0_0_10px_rgba(167,139,250,0.45)]'
              )}
            />
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="ticker-row relative flex w-full overflow-hidden select-none">
      <div
        ref={trackRef}
        className={`flex w-max shrink-0 items-center ${trackClass}`}
      >
        {renderGroup(0)}
        {renderGroup(1)}
      </div>
    </div>
  );
}

export function CapabilitiesTickerSection() {
  return (
    <section
      aria-label="Agency capabilities overview"
      className="relative overflow-hidden bg-gradient-to-b from-transparent via-[#080a12]/82 to-transparent py-10 sm:py-13 lg:py-15"
    >
      {/* Clean edge horizon fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#080A10] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#080A10] to-transparent sm:w-28"
      />

      <div className="space-y-4 sm:space-y-5 lg:space-y-5">
        <TickerRow
          items={siteConfig.tickerRows.rowOne}
          direction="rtl"
          desktopPxPerSec={50.4}
          mobilePxPerSec={36}
          filledGradientClass="bg-gradient-to-r from-white via-cyan-200 to-sky-400 bg-clip-text text-transparent"
        />
        <TickerRow
          items={siteConfig.tickerRows.rowTwo}
          direction="ltr"
          desktopPxPerSec={43.2}
          mobilePxPerSec={32.4}
          filledGradientClass="bg-gradient-to-r from-slate-100 via-slate-300 to-violet-300 bg-clip-text text-transparent"
        />
      </div>
    </section>
  );
}
