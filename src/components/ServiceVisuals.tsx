import { useRef } from 'react';
import {
  Activity,
  Bot,
  CalendarCheck,
  CheckCircle2,
  FileText,
  Gauge,
  Globe,
  Hash,
  Heart,
  Layers,
  Lock,
  MapPin,
  MessageCircle,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { AnimatedBeam } from '@/components/ui/animated-beam';
import { DotPattern } from '@/components/ui/dot-pattern';
import GlareHover from '@/components/ui/GlareHover';
import { NumberTicker } from '@/components/ui/number-ticker';
import { PreviewBorderBeam } from '@/components/PreviewBorderBeam';
import type { ServiceItem } from '@/config/siteConfig';

function WebDesignVisual() {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070912]">
      <PreviewBorderBeam />
      <GlareHover
        width="100%"
        height="100%"
        borderRadius="1rem"
        borderColor="transparent"
        glareColor="#38bdf8"
        glareOpacity={0.2}
        glareSize={40}
        className="block h-full w-full"
      >
        <div className="relative h-72 w-full overflow-hidden p-4 sm:p-5">
        <DotPattern
          width={20}
          height={20}
          cr={0.9}
          className="text-slate-400/20 [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_90%)]"
        />

        {/* Desktop Browser Window */}
        <div className="relative z-10 w-[86%] rounded-xl border border-white/12 bg-[#0c1120]/95 shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#101629] px-3 py-2 rounded-t-xl">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400/70" />
              <span className="h-2 w-2 rounded-full bg-amber-400/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
            </div>
            <span className="rounded bg-white/[0.05] px-2.5 py-0.5 font-mono text-[9px] text-slate-400">
              https://yourbrand.com
            </span>
            <span className="rounded bg-cyan-400/15 px-1.5 py-0.5 font-mono text-[9px] text-cyan-300">
              1440px
            </span>
          </div>

          <div className="p-3.5">
            {/* Mini Nav */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-gradient-to-br from-blue-500 to-cyan-400" />
                <span className="h-2 w-14 rounded bg-slate-200/80" />
              </div>
              <div className="flex gap-2">
                <span className="h-1.5 w-7 rounded bg-slate-600" />
                <span className="h-1.5 w-7 rounded bg-slate-600" />
                <span className="h-3.5 w-12 rounded-full bg-blue-500/80" />
              </div>
            </div>

            {/* Hero Split Inside Preview */}
            <div className="mt-4 grid grid-cols-12 items-center gap-3">
              <div className="col-span-7 space-y-2">
                <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 text-[8px] font-semibold tracking-wider text-cyan-200 uppercase">
                  Custom Build
                </span>
                <div className="h-3 w-11/12 rounded bg-white/90" />
                <div className="h-3 w-8/12 rounded bg-gradient-to-r from-blue-400 to-cyan-300" />
                <div className="h-1.5 w-full rounded bg-slate-600/80" />
                <div className="flex gap-2 pt-1">
                  <span className="h-5 w-16 rounded-md bg-gradient-to-r from-blue-500 to-cyan-400" />
                  <span className="h-5 w-14 rounded-md border border-white/15 bg-white/5" />
                </div>
              </div>
              <div className="col-span-5 h-24 rounded-xl border border-cyan-400/20 bg-gradient-to-br from-blue-600/25 via-cyan-500/10 to-violet-600/25 p-2">
                <div className="h-full w-full rounded-lg border border-white/10 bg-[#090d1a]/70 p-2 flex flex-col justify-between">
                  <div className="h-2 w-10 rounded bg-cyan-300/60" />
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-8 rounded bg-white/8" />
                    <div className="h-8 rounded bg-cyan-400/15" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping Mobile Frame */}
        <div className="glass-chip absolute right-3.5 bottom-3.5 z-20 w-[112px] rounded-2xl border border-cyan-300/35 bg-[#090e1c]/95 p-2.5 shadow-2xl transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="h-1 w-7 rounded-full bg-slate-600" />
            <span className="font-mono text-[8px] text-cyan-300">390px</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2.5 w-4/5 rounded bg-white/85" />
            <div className="h-2 w-2/3 rounded bg-cyan-300/75" />
            <div className="h-11 rounded-lg border border-white/10 bg-gradient-to-br from-blue-500/30 to-violet-500/25" />
            <div className="grid grid-cols-2 gap-1">
              <div className="h-6 rounded bg-white/8" />
              <div className="h-6 rounded bg-white/8" />
            </div>
            <div className="h-4 w-full rounded-md bg-gradient-to-r from-blue-500 to-cyan-400" />
          </div>
        </div>
        </div>
      </GlareHover>
    </div>
  );
}

function IntegrationsVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const whatsappRef = useRef<HTMLDivElement>(null);
  const mapsRef = useRef<HTMLDivElement>(null);
  const bookingRef = useRef<HTMLDivElement>(null);
  const analyticsRef = useRef<HTMLDivElement>(null);
  const formsRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="relative flex h-72 w-full items-center justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#070912] px-4 py-5 sm:px-6"
    >
      <PreviewBorderBeam />
      <DotPattern
        width={22}
        height={22}
        cr={0.9}
        className="text-slate-500/20"
      />

      {/* Left Column Nodes */}
      <div className="relative z-10 flex flex-col justify-between gap-4">
        <div
          ref={whatsappRef}
          className="glass-chip flex items-center gap-2 rounded-xl border border-emerald-400/30 px-3 py-2 text-xs font-medium text-emerald-200"
        >
          <MessageCircle className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
          WhatsApp
        </div>
        <div
          ref={formsRef}
          className="glass-chip flex items-center gap-2 rounded-xl border border-blue-400/30 px-3 py-2 text-xs font-medium text-blue-200"
        >
          <FileText className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
          Forms
        </div>
        <div
          ref={mapsRef}
          className="glass-chip flex items-center gap-2 rounded-xl border border-cyan-400/30 px-3 py-2 text-xs font-medium text-cyan-200"
        >
          <MapPin className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
          Maps
        </div>
      </div>

      {/* Central Website Core Hub */}
      <div
        ref={centerRef}
        className="glass-chip relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-cyan-300/45 bg-[#0b1224] text-center shadow-[0_0_40px_-6px_rgba(34,211,238,0.5)]"
      >
        <Globe className="h-6 w-6 text-cyan-300" aria-hidden="true" />
        <span className="font-display mt-1 text-[10px] font-semibold tracking-wider text-white uppercase">
          Web Hub
        </span>
      </div>

      {/* Right Column Nodes */}
      <div className="relative z-10 flex flex-col justify-between gap-4">
        <div
          ref={bookingRef}
          className="glass-chip flex items-center gap-2 rounded-xl border border-cyan-400/30 px-3 py-2 text-xs font-medium text-cyan-200"
        >
          <CalendarCheck className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
          Booking
        </div>
        <div
          ref={analyticsRef}
          className="glass-chip flex items-center gap-2 rounded-xl border border-violet-400/30 px-3 py-2 text-xs font-medium text-violet-200"
        >
          <TrendingUp className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
          Analytics
        </div>
        <div
          ref={socialRef}
          className="glass-chip flex items-center gap-2 rounded-xl border border-sky-400/30 px-3 py-2 text-xs font-medium text-sky-200"
        >
          <Share2 className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
          Social
        </div>
      </div>

      {/* MagicUI AnimatedBeams connecting all 6 tools into the Website Hub */}
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={whatsappRef}
        toRef={centerRef}
        curvature={-30}
        duration={3.4}
        gradientStartColor="#34d399"
        gradientStopColor="#22d3ee"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={formsRef}
        toRef={centerRef}
        duration={3.8}
        delay={0.4}
        gradientStartColor="#3b82f6"
        gradientStopColor="#22d3ee"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={mapsRef}
        toRef={centerRef}
        curvature={30}
        duration={3.6}
        delay={0.8}
        gradientStartColor="#38bdf8"
        gradientStopColor="#8b5cf6"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={bookingRef}
        toRef={centerRef}
        curvature={-30}
        reverse
        duration={3.5}
        delay={0.2}
        gradientStartColor="#22d3ee"
        gradientStopColor="#3b82f6"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={analyticsRef}
        toRef={centerRef}
        reverse
        duration={4}
        delay={0.6}
        gradientStartColor="#a855f7"
        gradientStopColor="#22d3ee"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={socialRef}
        toRef={centerRef}
        curvature={30}
        reverse
        duration={3.7}
        delay={1}
        gradientStartColor="#38bdf8"
        gradientStopColor="#a855f7"
      />
    </div>
  );
}

function AiSolutionsVisual() {
  return (
    <div className="relative flex h-72 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#070913] p-4">
      <PreviewBorderBeam />

      {/* Console Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/20 text-violet-300">
            <Bot className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-xs font-semibold text-white">
              AI Assistant Console
            </p>
            <p className="text-[10px] text-slate-400">
              Grounded on Business Info
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/12 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Online
        </span>
      </div>

      {/* Knowledge Context Pills */}
      <div className="flex flex-wrap gap-1.5 pt-2">
        {['Service Catalog', 'Business Hours', 'Enquiry Capture'].map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Chat Sequence */}
      <div className="my-2 space-y-2">
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm border border-white/10 bg-white/[0.07] px-3 py-2 text-[11px] text-slate-100">
          What integrations are included and how can I get a quote?
        </div>
        <div className="mr-auto max-w-[88%] rounded-2xl rounded-bl-sm border border-cyan-400/30 bg-gradient-to-r from-blue-600/25 via-cyan-500/15 to-violet-600/25 px-3 py-2 text-[11px] leading-relaxed text-cyan-50">
          We connect WhatsApp, forms, maps &amp; booking. Share your business
          name and requirements here and we&apos;ll prepare a custom quote.
        </div>
      </div>

      {/* Extracted Enquiry Footer */}
      <div className="flex items-center justify-between rounded-xl border border-cyan-400/20 bg-[#0b1122] px-3 py-2 text-[11px]">
        <span className="flex items-center gap-2 text-slate-300">
          <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
          Enquiry structured for team follow-up
        </span>
        <span className="rounded bg-emerald-400/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
          CAPTURED
        </span>
      </div>
    </div>
  );
}

function PerformanceVisual() {
  return (
    <div className="relative flex h-72 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#070912] p-4 sm:p-5">
      <PreviewBorderBeam />
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="inline-flex items-center gap-2 font-display text-xs font-semibold text-white">
          <Gauge className="h-4 w-4 text-cyan-300" aria-hidden="true" />
          Experience &amp; Speed Telemetry
        </span>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          GPU COMPOSITED
        </span>
      </div>

      {/* Live NumberTicker KPI Row */}
      <div className="grid grid-cols-3 gap-2.5 py-2">
        <div className="rounded-xl border border-white/10 bg-[#0c1120] p-2.5 text-center">
          <div className="font-display text-2xl font-bold text-cyan-300">
            <NumberTicker value={99} className="text-cyan-300" />
          </div>
          <p className="mt-0.5 text-[10px] text-slate-400">Perf Score</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#0c1120] p-2.5 text-center">
          <div className="font-display text-2xl font-bold text-white">
            <NumberTicker value={60} className="text-white" />
            <span className="text-xs font-medium text-slate-400">fps</span>
          </div>
          <p className="mt-0.5 text-[10px] text-slate-400">Motion Pace</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#0c1120] p-2.5 text-center">
          <div className="font-display text-2xl font-bold text-violet-300">
            0.<NumberTicker value={6} className="text-violet-300" />
            <span className="text-xs font-medium text-slate-400">s</span>
          </div>
          <p className="mt-0.5 text-[10px] text-slate-400">First Paint</p>
        </div>
      </div>

      {/* Motion Easing Curve + Interaction Feel */}
      <div className="rounded-xl border border-cyan-400/20 bg-[#0a0f1e] p-3">
        <div className="flex items-center justify-between text-[10px] text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-200">
            <Layers className="h-3 w-3" aria-hidden="true" />
            Transform &amp; Opacity Pipeline
          </span>
          <span className="font-mono">cubic-bezier(0.23, 1, 0.32, 1)</span>
        </div>
        <svg viewBox="0 0 260 44" className="mt-2 h-10 w-full" fill="none">
          <line x1="0" y1="38" x2="260" y2="38" stroke="#1e293b" strokeWidth="1" />
          <path
            d="M4 38 C 44 36, 56 6, 256 6"
            stroke="url(#perfCurve)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="256" cy="6" r="3.5" fill="#22D3EE" />
          <defs>
            <linearGradient id="perfCurve" x1="4" y1="38" x2="256" y2="6">
              <stop stopColor="#3B82F6" />
              <stop offset="0.55" stopColor="#22D3EE" />
              <stop offset="1" stopColor="#A855F7" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function SeoVisual() {
  return (
    <div className="relative flex h-72 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#070912] p-4 sm:p-5">
      <PreviewBorderBeam />
      {/* SERP Preview Card */}
      <div className="rounded-xl border border-white/12 bg-[#0c1120] p-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <Search className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span className="font-mono">https://yourbusiness.com</span>
          </div>
          <span className="rounded bg-emerald-400/15 px-2 py-0.5 text-[9px] font-semibold text-emerald-300">
            Indexed
          </span>
        </div>
        <p className="font-display mt-1.5 text-sm font-semibold text-blue-300">
          Your Business Name · Services, Reviews &amp; Direct Booking
        </p>
        <p className="mt-1 text-[11px] leading-snug text-slate-400">
          Structured metadata, semantic headings and local search visibility
          configured for Google Search Console.
        </p>
      </div>

      {/* Search Console Visibility Dashboard */}
      <div className="grid grid-cols-12 items-end gap-3 rounded-xl border border-cyan-400/20 bg-[#0a0f1f] p-3.5">
        <div className="col-span-6 space-y-1.5">
          <span className="text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
            Search Console
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-bold text-white">
              <NumberTicker value={100} className="text-white" />%
            </span>
            <span className="text-[11px] text-emerald-300">Valid Pages</span>
          </div>
          <div className="flex flex-wrap gap-1 pt-0.5">
            {['Sitemap', 'Schema', 'Local SEO'].map((pill) => (
              <span
                key={pill}
                className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[9px] text-slate-300"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        <div className="col-span-6 flex h-16 items-end justify-end gap-1.5">
          {[32, 46, 55, 68, 76, 88, 100].map((height, i) => (
            <span
              key={height}
              className="w-3 rounded-t bg-gradient-to-t from-blue-600 via-cyan-400 to-violet-400 transition-transform duration-300 group-hover:scale-y-110"
              style={{
                height: `${height}%`,
                transitionDelay: `${i * 35}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function MaintenanceVisual() {
  return (
    <div className="relative flex h-72 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#070912] p-4 sm:p-5">
      <PreviewBorderBeam />
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="inline-flex items-center gap-2 font-display text-xs font-semibold text-white">
          <Activity className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          Website Health &amp; Monitoring
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/12 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          <Lock className="h-2.5 w-2.5" aria-hidden="true" />
          SSL · OK
        </span>
      </div>

      {/* Monitoring Heartbeat Wave */}
      <div className="rounded-xl border border-white/10 bg-[#0b1020] px-3 py-2.5">
        <div className="flex items-center justify-between text-[10px] text-slate-400">
          <span>Response Monitoring</span>
          <span className="font-mono text-emerald-300">Operational</span>
        </div>
        <svg viewBox="0 0 260 30" className="mt-1.5 h-7 w-full" fill="none">
          <path
            d="M2 18 H46 L56 8 L66 24 L76 14 L84 18 H148 L158 6 L168 25 L178 13 L186 18 H258"
            stroke="#34D399"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Maintenance Queue */}
      <div className="space-y-1.5">
        {[
          { label: 'Content & Image Updates', status: 'Synced' },
          { label: 'Bug Fix & Browser Check', status: 'Verified' },
          { label: 'Security & Uptime Alerting', status: 'Active' },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-xl border border-white/8 bg-[#0c1120] px-3 py-2 text-xs"
          >
            <span className="flex items-center gap-2 text-slate-200">
              <ShieldCheck
                className="h-3.5 w-3.5 text-cyan-300"
                aria-hidden="true"
              />
              {item.label}
            </span>
            <span className="font-mono text-[10px] text-emerald-300">
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SocialMediaVisual() {
  return (
    <div className="relative flex h-72 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#070912] p-4">
      <PreviewBorderBeam />
      <DotPattern
        width={20}
        height={20}
        cr={0.85}
        className="text-slate-500/20"
      />

      {/* Left: Educational Carousel Stack */}
      <div className="glass-panel relative z-10 -mr-5 flex h-48 w-38 -rotate-6 flex-col justify-between rounded-2xl border border-violet-400/30 bg-[#0e1326]/95 p-3 shadow-xl transition-transform duration-500 group-hover:-rotate-10">
        <div className="flex items-center justify-between text-[9px] font-semibold text-violet-200">
          <span>CAROUSEL</span>
          <span className="font-mono text-slate-400">01/05</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-2.5 w-4/5 rounded bg-white/85" />
          <div className="h-2 w-2/3 rounded bg-violet-300/75" />
          <div className="mt-2 h-16 rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/25 to-blue-500/20 p-2">
            <div className="h-2 w-10 rounded bg-cyan-300/70" />
            <div className="mt-1.5 h-1.5 w-14 rounded bg-slate-300/60" />
          </div>
        </div>
        <div className="flex items-center justify-center gap-1">
          <span className="h-1 w-3 rounded-full bg-cyan-300" />
          <span className="h-1 w-1 rounded-full bg-slate-600" />
          <span className="h-1 w-1 rounded-full bg-slate-600" />
        </div>
      </div>

      {/* Center/Right: Instagram & Facebook Creative Post Frame */}
      <div className="glass-chip relative z-20 flex h-56 w-48 flex-col justify-between rounded-2xl border border-cyan-300/35 bg-[#0b1020]/95 p-3 shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-5 w-5 rounded-full bg-gradient-to-tr from-blue-500 via-cyan-400 to-violet-500" />
            <span className="font-display text-[10px] font-semibold text-white">
              Brand Post
            </span>
          </div>
          <span className="rounded bg-cyan-400/15 px-1.5 py-0.5 text-[9px] font-medium text-cyan-200">
            IG · FB
          </span>
        </div>

        {/* Visual Creative Canvas */}
        <div className="relative my-2 flex flex-1 flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-blue-600/35 via-cyan-500/20 to-violet-600/35 p-3">
          <span className="self-start rounded-full border border-white/20 bg-black/30 px-2 py-0.5 text-[8px] font-semibold tracking-wider text-cyan-200 uppercase">
            Festive &amp; Promo
          </span>
          <div>
            <div className="h-3 w-4/5 rounded bg-white/90" />
            <div className="mt-1.5 h-2 w-3/5 rounded bg-cyan-200/80" />
          </div>
        </div>

        {/* Caption & Hashtag Preview */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <div className="flex items-center gap-2">
              <Heart className="h-3 w-3 text-rose-400" aria-hidden="true" />
              <MessageCircle className="h-3 w-3" aria-hidden="true" />
            </div>
            <CheckCircle2 className="h-3 w-3 text-cyan-300" aria-hidden="true" />
          </div>
          <div className="flex items-center gap-1 text-[10px] text-cyan-200/90">
            <Hash className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate">Captions + Hashtags ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServiceVisual({ serviceId }: { serviceId: ServiceItem['id'] }) {
  switch (serviceId) {
    case 'web-design-development':
      return <WebDesignVisual />;
    case 'website-integrations':
      return <IntegrationsVisual />;
    case 'ai-solutions':
      return <AiSolutionsVisual />;
    case 'experience-performance':
      return <PerformanceVisual />;
    case 'seo':
      return <SeoVisual />;
    case 'maintenance-support':
      return <MaintenanceVisual />;
    case 'social-media-content':
      return <SocialMediaVisual />;
  }
}
