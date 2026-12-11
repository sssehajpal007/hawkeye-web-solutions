import { siteConfig } from '@/config/siteConfig';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

export function BrandLogo({ className, compact = false }: BrandLogoProps) {
  if (siteConfig.agency.logoImageUrl) {
    return (
      <span className={cn('inline-flex items-center gap-2.5', className)}>
        <img
          src={siteConfig.agency.logoImageUrl}
          alt={siteConfig.agency.name}
          className="h-9 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className={cn('inline-flex items-center gap-3 select-none', className)}>
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-300/25 bg-gradient-to-br from-blue-600/25 via-sky-500/15 to-cyan-400/20 shadow-[0_0_20px_-4px_rgba(34,211,238,0.45)]">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M5 18C8.8 11.8 13.4 9 18 9C22.6 9 27.2 11.8 31 18C27.2 24.2 22.6 27 18 27C13.4 27 8.8 24.2 5 18Z"
            stroke="url(#hwEye)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="18"
            cy="18"
            r="5"
            stroke="#38BDF8"
            strokeWidth="1.75"
          />
          <circle cx="18" cy="18" r="2.2" fill="#22D3EE" />
          <defs>
            <linearGradient
              id="hwEye"
              x1="5"
              y1="18"
              x2="31"
              y2="18"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#3B82F6" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
          Hawkeye
        </span>
        {!compact && (
          <span className="text-[10px] font-medium tracking-[0.2em] text-cyan-300/80 uppercase">
            Web Solutions
          </span>
        )}
      </span>
    </span>
  );
}
