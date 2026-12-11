import { useEffect, useId, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

interface NavbarPrecisionEdgeProps {
  pathD: string;
  width: number;
  height: number;
  scrolled: boolean;
  reducedMotion: boolean;
}

interface PerimeterPoint {
  x: number;
  y: number;
}

interface RegionalSpan {
  id: string;
  d: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  colorEdge: string;
  colorPeak: string;
  minOpacity: number;
  maxOpacity: number;
  duration: number;
  delay: number;
}

interface EdgeGeometry {
  points: PerimeterPoint[];
  regions: RegionalSpan[];
}

const SVG_PAD = 14;

// Four broad overlapping monotonic zones covering top rail, right cap,
// bottom return, and expanded logo lobe without abrupt cutoffs.
const REGION_CONFIGS = [
  {
    id: 'top-rail',
    startU: 0.02,
    spanU: 0.28,
    colorEdge: '#38bdf8',
    colorPeak: '#e0f2fe',
    minOpacity: 0.16,
    maxOpacity: 0.56,
    duration: 5.8,
    delay: 0.4,
  },
  {
    id: 'right-cap',
    startU: 0.24,
    spanU: 0.24,
    colorEdge: '#6366f1',
    colorPeak: '#bae6fd',
    minOpacity: 0.14,
    maxOpacity: 0.48,
    duration: 6.6,
    delay: 2.1,
  },
  {
    id: 'bottom-rail',
    startU: 0.42,
    spanU: 0.26,
    colorEdge: '#38bdf8',
    colorPeak: '#bae6fd',
    minOpacity: 0.16,
    maxOpacity: 0.52,
    duration: 6.1,
    delay: 1.2,
  },
  {
    id: 'logo-lobe',
    startU: 0.62,
    spanU: 0.4,
    colorEdge: '#6366f1',
    colorPeak: '#e0f2fe',
    minOpacity: 0.18,
    maxOpacity: 0.54,
    duration: 5.5,
    delay: 2.9,
  },
] as const;

function samplePerimeterPoints(pathD: string): PerimeterPoint[] {
  if (typeof document === 'undefined' || !pathD) return [];

  const svgNS = 'http://www.w3.org/2000/svg';
  const measurePath = document.createElementNS(svgNS, 'path');
  measurePath.setAttribute('d', pathD);

  const totalLen = measurePath.getTotalLength();
  if (!Number.isFinite(totalLen) || totalLen <= 0) return [];

  const count = 180;
  const pts: PerimeterPoint[] = new Array(count);

  for (let i = 0; i < count; i++) {
    const pt = measurePath.getPointAtLength((i / count) * totalLen);
    pts[i] = { x: pt.x, y: pt.y };
  }

  return pts;
}

function buildEdgeGeometry(pathD: string): EdgeGeometry {
  const points = samplePerimeterPoints(pathD);
  const n = points.length;
  if (n < 12) return { points: [], regions: [] };

  const regions: RegionalSpan[] = REGION_CONFIGS.map((cfg) => {
    const startIdx = Math.round(cfg.startU * n) % n;
    const stepCount = Math.max(8, Math.round(cfg.spanU * n));

    let d = '';
    let firstPt = points[startIdx];
    let lastPt = firstPt;

    for (let k = 0; k <= stepCount; k++) {
      const pt = points[(startIdx + k) % n];
      if (k === 0) firstPt = pt;
      if (k === stepCount) lastPt = pt;
      d +=
        k === 0
          ? `M ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`
          : ` L ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`;
    }

    return {
      id: cfg.id,
      d,
      x1: Number(firstPt.x.toFixed(2)),
      y1: Number(firstPt.y.toFixed(2)),
      x2: Number(lastPt.x.toFixed(2)),
      y2: Number(lastPt.y.toFixed(2)),
      colorEdge: cfg.colorEdge,
      colorPeak: cfg.colorPeak,
      minOpacity: cfg.minOpacity,
      maxOpacity: cfg.maxOpacity,
      duration: cfg.duration,
      delay: cfg.delay,
    };
  });

  return { points, regions };
}

export function NavbarPrecisionEdge({
  pathD,
  width,
  height,
  scrolled,
  reducedMotion,
}: NavbarPrecisionEdgeProps) {
  const rawId = useId().replace(/:/g, '');
  const svgRef = useRef<SVGSVGElement>(null);
  const sheenGradRef = useRef<SVGRadialGradientElement>(null);
  const sheenPathRef = useRef<SVGPathElement>(null);
  const outerAuraRef = useRef<SVGPathElement>(null);
  const animationsRef = useRef<gsap.core.Animation[]>([]);

  const geometry = useMemo(() => buildEdgeGeometry(pathD), [pathD]);

  useGSAP(
    () => {
      const svg = svgRef.current;
      const pts = geometry.points;
      if (!svg || pts.length === 0) return;

      const anims: gsap.core.Animation[] = [];
      const mm = gsap.matchMedia();

      const applyStaticFallback = () => {
        gsap.set('.precision-region-stroke', { opacity: 0.3 });
        if (outerAuraRef.current) {
          gsap.set(outerAuraRef.current, { opacity: 0.14 });
        }
        if (sheenPathRef.current) {
          gsap.set(sheenPathRef.current, { opacity: 0 });
        }
      };

      mm.add('(prefers-reduced-motion: reduce)', applyStaticFallback);

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (reducedMotion) {
          applyStaticFallback();
          return;
        }

        // Slow, staggered luminance breathing across the four broad perimeter zones
        const regionEls = gsap.utils.toArray<SVGPathElement>(
          '.precision-region-stroke',
          svg
        );
        regionEls.forEach((el, index) => {
          const cfg = geometry.regions[index];
          if (!cfg) return;

          gsap.set(el, { opacity: cfg.minOpacity });
          const tween = gsap.to(el, {
            opacity: cfg.maxOpacity,
            duration: cfg.duration,
            delay: cfg.delay,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
          anims.push(tween);
        });

        // Subtle outer optical aura breathing
        if (outerAuraRef.current) {
          gsap.set(outerAuraRef.current, { opacity: 0.11 });
          const auraTween = gsap.to(outerAuraRef.current, {
            opacity: 0.2,
            duration: 6.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
          anims.push(auraTween);
        }

        // Occasional refined optical light-intensity transition gliding smoothly along the edge
        const sheenGrad = sheenGradRef.current;
        const sheenPath = sheenPathRef.current;
        if (sheenGrad && sheenPath) {
          const state = { u: 0.08 };
          const n = pts.length;

          const updateGradientCenter = () => {
            const fIdx = (((state.u % 1) + 1) % 1) * n;
            const i0 = Math.floor(fIdx) % n;
            const i1 = (i0 + 1) % n;
            const frac = fIdx - Math.floor(fIdx);
            const cx = pts[i0].x + (pts[i1].x - pts[i0].x) * frac;
            const cy = pts[i0].y + (pts[i1].y - pts[i0].y) * frac;
            const valX = cx.toFixed(1);
            const valY = cy.toFixed(1);
            sheenGrad.setAttribute('cx', valX);
            sheenGrad.setAttribute('cy', valY);
            sheenGrad.setAttribute('fx', valX);
            sheenGrad.setAttribute('fy', valY);
          };

          updateGradientCenter();
          gsap.set(sheenPath, { opacity: 0 });

          const sheenTl = gsap.timeline({
            repeat: -1,
            delay: 0.8,
            repeatDelay: 3.6,
          });

          sheenTl
            .to(
              state,
              {
                u: 1.08,
                duration: 9.2,
                ease: 'power1.inOut',
                onUpdate: updateGradientCenter,
              },
              0
            )
            .to(
              sheenPath,
              {
                opacity: 0.88,
                duration: 2.1,
                ease: 'sine.out',
              },
              0
            )
            .to(
              sheenPath,
              {
                opacity: 0,
                duration: 2.4,
                ease: 'sine.in',
              },
              6.8
            );

          anims.push(sheenTl);
        }
      });

      animationsRef.current = anims;

      return () => {
        animationsRef.current = [];
        mm.revert();
      };
    },
    { scope: svgRef, dependencies: [geometry, reducedMotion], revertOnUpdate: true }
  );

  useEffect(() => {
    const onVisibility = () => {
      const paused = document.hidden;
      animationsRef.current.forEach((anim) => anim.paused(paused));
    };

    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  if (width <= 0 || height <= 0 || !pathD) return null;

  const totalW = width + SVG_PAD * 2;
  const totalH = height + SVG_PAD * 2;
  // Keep radial sheen strictly smaller than barHeight (52-60px) so a highlight
  // on the top rail never bleeds onto the opposite bottom rail.
  const sheenRadius = Math.max(28, Math.min(44, Math.round(height * 0.33)));

  const clipId = `precision-clip-${rawId}`;
  const baseGradId = `precision-base-${rawId}`;
  const innerGradId = `precision-inner-${rawId}`;
  const outerGradId = `precision-outer-${rawId}`;
  const sheenGradId = `precision-sheen-${rawId}`;

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      width={totalW}
      height={totalH}
      viewBox={`${-SVG_PAD} ${-SVG_PAD} ${totalW} ${totalH}`}
      className="pointer-events-none absolute top-0 left-0 overflow-visible"
      style={{
        width: `${totalW}px`,
        height: `${totalH}px`,
        transform: `translate(${-SVG_PAD}px, ${-SVG_PAD}px)`,
      }}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={pathD} />
        </clipPath>

        {/* Crisp cool cyan-white machined base border */}
        <linearGradient id={baseGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop
            offset="0%"
            stopColor="#bae6fd"
            stopOpacity={scrolled ? 0.56 : 0.48}
          />
          <stop
            offset="32%"
            stopColor="#7dd3fc"
            stopOpacity={scrolled ? 0.44 : 0.36}
          />
          <stop
            offset="68%"
            stopColor="#a5b4fc"
            stopOpacity={scrolled ? 0.36 : 0.3}
          />
          <stop
            offset="100%"
            stopColor="#bae6fd"
            stopOpacity={scrolled ? 0.5 : 0.42}
          />
        </linearGradient>

        {/* Subtle top-lit sapphire-glass inner chamfer catchlight */}
        <linearGradient id={innerGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity={0.34} />
          <stop offset="55%" stopColor="#7dd3fc" stopOpacity={0.14} />
          <stop offset="100%" stopColor="#818cf8" stopOpacity={0.08} />
        </linearGradient>

        {/* Restrained cyan-indigo outer edge illumination */}
        <linearGradient id={outerGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.95} />
          <stop offset="52%" stopColor="#6366f1" stopOpacity={0.65} />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.85} />
        </linearGradient>

        {/* Smooth regional luminance gradients with transparent ends */}
        {geometry.regions.map((region) => (
          <linearGradient
            key={region.id}
            id={`precision-region-${rawId}-${region.id}`}
            gradientUnits="userSpaceOnUse"
            x1={region.x1}
            y1={region.y1}
            x2={region.x2}
            y2={region.y2}
          >
            <stop offset="0%" stopColor={region.colorEdge} stopOpacity={0} />
            <stop offset="28%" stopColor={region.colorEdge} stopOpacity={0.55} />
            <stop offset="50%" stopColor={region.colorPeak} stopOpacity={0.95} />
            <stop offset="72%" stopColor={region.colorEdge} stopOpacity={0.55} />
            <stop offset="100%" stopColor={region.colorEdge} stopOpacity={0} />
          </linearGradient>
        ))}

        {/* Occasional travelling optical intensity sheen with seamless radial falloff */}
        <radialGradient
          ref={sheenGradRef}
          id={sheenGradId}
          gradientUnits="userSpaceOnUse"
          cx={0}
          cy={0}
          fx={0}
          fy={0}
          r={sheenRadius}
        >
          <stop offset="0%" stopColor="#f0f9ff" stopOpacity={0.85} />
          <stop offset="32%" stopColor="#7dd3fc" stopOpacity={0.52} />
          <stop offset="68%" stopColor="#6366f1" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Layer 1: Restrained outer optical illumination */}
      <path
        ref={outerAuraRef}
        d={pathD}
        fill="none"
        stroke={`url(#${outerGradId})`}
        strokeWidth={4.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.14}
      />

      {/* Layer 2: Narrow interior glass-edge bevel highlight clipped strictly inside pathD */}
      <g clipPath={`url(#${clipId})`}>
        <path
          d={pathD}
          fill="none"
          stroke={`url(#${innerGradId})`}
          strokeWidth={2.6}
          strokeLinejoin="round"
        />
      </g>

      {/* Layer 3: Crisp muted cyan-white base border (always legible) */}
      <path
        d={pathD}
        fill="none"
        stroke={`url(#${baseGradId})`}
        strokeWidth={1.15}
        strokeLinejoin="round"
      />

      {/* Layer 4: Smoothly modulated perimeter luminance regions */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {geometry.regions.map((region) => (
          <path
            key={region.id}
            d={region.d}
            stroke={`url(#precision-region-${rawId}-${region.id})`}
            strokeWidth={1.35}
            className="precision-region-stroke"
          />
        ))}
      </g>

      {/* Layer 5: Occasional optical sheen catching the precision edge */}
      <path
        ref={sheenPathRef}
        d={pathD}
        fill="none"
        stroke={`url(#${sheenGradId})`}
        strokeWidth={1.55}
        strokeLinejoin="round"
        opacity={0}
      />
    </svg>
  );
}
