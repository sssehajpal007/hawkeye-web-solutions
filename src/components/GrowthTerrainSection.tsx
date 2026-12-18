import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { cn } from '@/lib/utils';

interface PillarItem {
  readonly id: string;
  readonly tag: string;
  readonly subtitle: string;
  readonly description: string;
  readonly u: number;
  readonly v: number;
  readonly restHeight: number;
  readonly activeHeight: number;
  readonly dimmedHeight: number;
  readonly isDestination?: boolean;
}

const PILLARS: readonly PillarItem[] = [
  {
    id: 'build',
    tag: 'BUILD',
    subtitle: 'No website yet.',
    description:
      'We design and launch your first website, engineered for speed and search.',
    u: 0.07,
    v: 0.52,
    restHeight: 16,
    activeHeight: 66,
    dimmedHeight: 10,
  },
  {
    id: 'fix',
    tag: 'FIX',
    subtitle: "A website that isn't working.",
    description:
      "We rebuild what's slow, outdated or failing to convert visitors.",
    u: 0.355,
    v: 0.52,
    restHeight: 42,
    activeHeight: 96,
    dimmedHeight: 22,
  },
  {
    id: 'grow',
    tag: 'GROW',
    subtitle: 'Ready for more.',
    description:
      'We take a working site further with AI integrations, automation and reach.',
    u: 0.64,
    v: 0.52,
    restHeight: 88,
    activeHeight: 146,
    dimmedHeight: 46,
  },
  {
    id: 'above',
    tag: 'WHERE WE TAKE YOU',
    subtitle: 'Above.',
    description: 'Wherever you start, we take you above.',
    u: 0.925,
    v: 0.52,
    restHeight: 180,
    activeHeight: 224,
    dimmedHeight: 122,
    isDestination: true,
  },
];

// 41 x 11 = 451 isometric terrain columns matching the tilted base grid
const COLS = 41;
const ROWS = 11;
const SVG_W = 1000;
const SVG_H = 452;

// Wide isometric base plate centered inside 1000x452 viewBox, shifted up to sit cleanly below the header
const OX = 180;
const OY = 304;
const UX = 766;
const UY = 54;
const VX = -126;
const VY = 74;

const SIGMA_U2 = 2 * 0.068 * 0.068;
const SIGMA_V2 = 2 * 0.34 * 0.34;

// Precomputed stroke ramp blending Hawkeye ice-cyan and soft violet by elevation
const STROKE_RAMP = [
  'rgba(56, 189, 248, 0.28)',
  'rgba(56, 189, 248, 0.42)',
  'rgba(56, 189, 248, 0.56)',
  'rgba(103, 232, 249, 0.68)',
  'rgba(125, 211, 252, 0.78)',
  'rgba(165, 243, 252, 0.86)',
  'rgba(196, 181, 253, 0.90)',
  'rgba(224, 242, 254, 0.96)',
] as const;

interface CellMeta {
  bx0: number;
  by0: number;
  bx1: number;
  by1: number;
  bx2: number;
  by2: number;
  bx3: number;
  by3: number;
  weights: [number, number, number, number];
  ripple: number;
}

function projectIso(u: number, v: number): [number, number] {
  return [OX + u * UX + v * VX, OY + u * UY + v * VY];
}

function buildPlatePath(): string {
  const padU = 0.024;
  const padV = 0.08;
  const [p0x, p0y] = projectIso(-padU, -padV);
  const [p1x, p1y] = projectIso(1 + padU, -padV);
  const [p2x, p2y] = projectIso(1 + padU, 1 + padV);
  const [p3x, p3y] = projectIso(-padU, 1 + padV);
  return `M${p0x.toFixed(1)},${p0y.toFixed(1)}L${p1x.toFixed(1)},${p1y.toFixed(1)}L${p2x.toFixed(1)},${p2y.toFixed(1)}L${p3x.toFixed(1)},${p3y.toFixed(1)}Z`;
}

function buildCells(): CellMeta[] {
  const stepU = 1 / COLS;
  const stepV = 1 / ROWS;
  const halfU = stepU * 0.37;
  const halfV = stepV * 0.35;
  const cells: CellMeta[] = [];

  for (let row = 0; row < ROWS; row++) {
    const vc = (row + 0.5) * stepV;
    for (let col = 0; col < COLS; col++) {
      const uc = (col + 0.5) * stepU;

      const [bx0, by0] = projectIso(uc - halfU, vc - halfV);
      const [bx1, by1] = projectIso(uc + halfU, vc - halfV);
      const [bx2, by2] = projectIso(uc + halfU, vc + halfV);
      const [bx3, by3] = projectIso(uc - halfU, vc + halfV);

      const weights: [number, number, number, number] = [0, 0, 0, 0];
      for (let k = 0; k < PILLARS.length; k++) {
        const du = uc - PILLARS[k].u;
        const dv = vc - PILLARS[k].v;
        weights[k] = Math.exp(-(du * du) / SIGMA_U2 - (dv * dv) / SIGMA_V2);
      }

      // Subtle organic micro-step variation so columns read as rich stacked data towers
      const ripple =
        1 +
        0.09 * Math.sin(col * 1.45 + row * 1.1) +
        0.05 * Math.cos(col * 0.8 - row * 1.7);

      cells.push({
        bx0,
        by0,
        bx1,
        by1,
        bx2,
        by2,
        bx3,
        by3,
        weights,
        ripple,
      });
    }
  }

  return cells;
}

function formatPrismPath(c: CellMeta, h: number): string {
  const ty0 = (c.by0 - h).toFixed(1);
  const ty1 = (c.by1 - h).toFixed(1);
  const ty2 = (c.by2 - h).toFixed(1);
  const ty3 = (c.by3 - h).toFixed(1);

  const x0 = c.bx0.toFixed(1);
  const x1 = c.bx1.toFixed(1);
  const x2 = c.bx2.toFixed(1);
  const x3 = c.bx3.toFixed(1);
  const by1 = c.by1.toFixed(1);
  const by2 = c.by2.toFixed(1);
  const by3 = c.by3.toFixed(1);

  // Outer hexagonal silhouette + interior top/vertical edge lines
  return `M${x0},${ty0}L${x1},${ty1}L${x1},${by1}L${x2},${by2}L${x3},${by3}L${x3},${ty3}ZM${x3},${ty3}L${x2},${ty2}L${x1},${ty1}M${x2},${ty2}L${x2},${by2}`;
}

function strokeForHeight(h: number): string {
  const idx = Math.min(
    STROKE_RAMP.length - 1,
    Math.max(0, Math.floor((h / 240) * STROKE_RAMP.length))
  );
  return STROKE_RAMP[idx];
}

export function GrowthTerrainSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageCardRef = useRef<HTMLDivElement>(null);
  const svgStageRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);

  const cells = useMemo(() => buildCells(), []);
  const platePath = useMemo(() => buildPlatePath(), []);
  const peakBases = useMemo(
    () => PILLARS.map((p) => projectIso(p.u, p.v)),
    []
  );

  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const activeIdxRef = useRef<number | null>(null);
  const cursorBoostRef = useRef<number>(0);
  const heightsRef = useRef<number[]>(PILLARS.map((p) => p.restHeight));
  const targetHeightsRef = useRef<number[]>(PILLARS.map((p) => p.restHeight));
  const isVisibleRef = useRef<boolean>(true);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const syncTargets = useCallback((nextActive: number | null, boost: number) => {
    activeIdxRef.current = nextActive;
    cursorBoostRef.current = boost;
    for (let k = 0; k < PILLARS.length; k++) {
      if (nextActive === null) {
        targetHeightsRef.current[k] = PILLARS[k].restHeight;
      } else if (nextActive === k) {
        targetHeightsRef.current[k] =
          PILLARS[k].activeHeight + boost * (PILLARS[k].isDestination ? 22 : 28);
      } else {
        targetHeightsRef.current[k] = PILLARS[k].dimmedHeight;
      }
    }
  }, []);

  const paintFrame = useCallback(
    (heights: readonly number[]) => {
      for (let i = 0; i < cells.length; i++) {
        const pathEl = pathRefs.current[i];
        if (!pathEl) continue;
        const c = cells[i];
        const rawH =
          heights[0] * c.weights[0] +
          heights[1] * c.weights[1] +
          heights[2] * c.weights[2] +
          heights[3] * c.weights[3];
        const h = Math.max(4, rawH * c.ripple);
        pathEl.setAttribute('d', formatPrismPath(c, h));
        pathEl.setAttribute('stroke', strokeForHeight(h));
      }

      for (let k = 0; k < PILLARS.length; k++) {
        const li = itemRefs.current[k];
        if (!li) continue;
        const [px, py] = peakBases[k];
        const yf = Math.max(0.08, Math.min(0.86, (py - heights[k]) / SVG_H));
        li.style.setProperty('--xp', `${((px / SVG_W) * 100).toFixed(2)}%`);
        li.style.setProperty('--yf', yf.toFixed(4));
      }
    },
    [cells, peakBases]
  );

  // Initial draw & reduced-motion snap
  useEffect(() => {
    if (reducedMotion) {
      const snap = targetHeightsRef.current.slice();
      heightsRef.current = snap;
      paintFrame(snap);
    } else {
      paintFrame(heightsRef.current);
    }
  }, [paintFrame, reducedMotion, activeIdx]);

  // Smooth spring interpolation loop paused automatically when off-screen
  useEffect(() => {
    if (reducedMotion) return;

    const section = sectionRef.current;
    if (!section) return;

    const step = (now: number) => {
      rafRef.current = 0;
      if (!isVisibleRef.current || document.hidden) return;

      const dt = Math.min(
        0.05,
        Math.max(0.001, (now - (lastTimeRef.current || now)) / 1000)
      );
      lastTimeRef.current = now;

      const curr = heightsRef.current;
      const target = targetHeightsRef.current;
      const factor = 1 - Math.exp(-dt * 9.5);
      let moved = false;

      for (let k = 0; k < PILLARS.length; k++) {
        const diff = target[k] - curr[k];
        if (Math.abs(diff) > 0.08) {
          curr[k] += diff * factor;
          moved = true;
        } else if (curr[k] !== target[k]) {
          curr[k] = target[k];
          moved = true;
        }
      }

      if (moved) {
        paintFrame(curr);
      }

      rafRef.current = requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (!rafRef.current && isVisibleRef.current && !document.hidden) {
        lastTimeRef.current = performance.now();
        rafRef.current = requestAnimationFrame(step);
      }
    };

    const observer = new IntersectionObserver((entries) => {
      isVisibleRef.current = entries.some((entry) => entry.isIntersecting);
      if (isVisibleRef.current) {
        startLoop();
      }
    });
    observer.observe(section);

    const onVisibility = () => {
      if (!document.hidden && isVisibleRef.current) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    startLoop();

    return () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [paintFrame, reducedMotion]);

  const activatePillar = useCallback(
    (idx: number | null, boost = 0.55) => {
      setActiveIdx((prev) => (prev === idx ? prev : idx));
      syncTargets(idx, boost);
      if (reducedMotion) {
        const snap = targetHeightsRef.current.slice();
        heightsRef.current = snap;
        paintFrame(snap);
      }
    },
    [paintFrame, reducedMotion, syncTargets]
  );

  const handleStagePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const stage = svgStageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const xNorm = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const yNorm = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

    // Only capture continuous terrain sweep when pointer is inside/over the stage band
    if (e.clientY < rect.top - 40) return;

    let closest = 0;
    let bestDist = Infinity;
    for (let k = 0; k < PILLARS.length; k++) {
      const peakXNorm = peakBases[k][0] / SVG_W;
      const dist = Math.abs(xNorm - peakXNorm);
      if (dist < bestDist) {
        bestDist = dist;
        closest = k;
      }
    }

    // Cursor Y modulation lifts the active peak dynamically as pointer moves vertically near the terrain
    const boost = Math.max(0, 1 - Math.abs(yNorm - 0.58) * 1.45);
    activatePillar(closest, boost);
  };

  return (
    <section
      id="growth-stages"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-transparent via-[#070b18]/60 to-transparent py-14 sm:py-16 lg:py-18"
    >
      {/* Subtle atmospheric illumination behind the terrain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 72% 58%, rgba(56, 189, 248, 0.13), rgba(139, 92, 246, 0.08) 48%, transparent 78%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching reference hierarchy & Hawkeye typography */}
        <header className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
            <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-violet-400" />
            Growth Trajectory
            <span className="h-px w-8 bg-gradient-to-r from-violet-400 to-cyan-400" />
          </div>

          <h2 className="font-display mt-3 text-3xl leading-[1.08] font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            Wherever you start, we take you{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              above.
            </span>
          </h2>

          <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
            Tell us where your business is today. We&apos;ll take it from there.
          </p>
        </header>

        {/* Interactive Isometric Terrain & 4-Pillar Stage */}
        <div
          ref={stageCardRef}
          onPointerMove={handleStagePointerMove}
          onPointerLeave={() => activatePillar(null, 0)}
          data-active={activeIdx !== null ? String(activeIdx) : undefined}
          className="relative mx-auto mt-8 flex w-full flex-col gap-6 lg:mt-4 lg:block lg:aspect-[1000/452]"
        >
          {/* Floating Peak-Locked Labels (lg+) / Clean Interactive Accent List (< lg) */}
          <ol className="order-1 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:pointer-events-none lg:absolute lg:inset-0 lg:z-20 lg:block">
            {PILLARS.map((pillar, idx) => {
              const isActive = activeIdx === idx;
              const isDimmed = activeIdx !== null && activeIdx !== idx;
              const [initPx, initPy] = peakBases[idx];
              const initYf = (initPy - pillar.restHeight) / SVG_H;

              return (
                <li
                  key={pillar.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  style={
                    {
                      '--xp': `${((initPx / SVG_W) * 100).toFixed(2)}%`,
                      '--yf': initYf.toFixed(4),
                    } as React.CSSProperties
                  }
                  className={cn(
                    'transition-opacity duration-250 lg:pointer-events-auto lg:absolute lg:left-[var(--xp)] lg:top-[calc(100%*var(--yf))] lg:-translate-x-1/2 lg:-translate-y-full',
                    isDimmed ? 'lg:opacity-50' : 'opacity-100'
                  )}
                >
                  <div
                    className={cn(
                      'flex flex-col border-l-2 pl-4 transition-colors duration-200 lg:items-center lg:border-l-0 lg:pl-0 lg:text-center',
                      pillar.isDestination || isActive
                        ? 'border-cyan-300/75'
                        : 'border-white/20'
                    )}
                  >
                    <button
                      type="button"
                      onPointerEnter={(e) => {
                        if (e.pointerType === 'mouse') {
                          activatePillar(idx, 0.72);
                        }
                      }}
                      onFocus={() => activatePillar(idx, 0.72)}
                      onBlur={() => activatePillar(null, 0)}
                      onClick={() =>
                        activatePillar(isActive ? null : idx, 0.8)
                      }
                      aria-pressed={isActive}
                      className="group w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 lg:w-[184px] lg:text-center xl:w-[224px]"
                    >
                      <span
                        className={cn(
                          'font-display block text-base font-bold tracking-[0.11em] uppercase transition-colors duration-200 lg:text-[15px] xl:text-lg',
                          pillar.isDestination
                            ? 'text-cyan-300'
                            : isActive
                              ? 'text-cyan-200'
                              : 'text-white'
                        )}
                      >
                        {pillar.tag}
                      </span>
                      <span className="font-display mt-1 block text-sm font-bold text-slate-100 xl:text-[15px]">
                        {pillar.subtitle}
                      </span>
                      <span
                        className={cn(
                          'mt-1 block text-xs leading-relaxed xl:text-[12.5px]',
                          pillar.isDestination
                            ? 'font-medium text-cyan-100/95'
                            : 'text-slate-300/85'
                        )}
                      >
                        {pillar.description}
                      </span>
                    </button>

                    {/* Desktop hairline stem & target ring pixel-locked straight onto peak */}
                    <div
                      aria-hidden="true"
                      className="hidden flex-col items-center lg:flex"
                    >
                      <span
                        className={cn(
                          'mt-2 h-6 w-px transition-colors duration-200 xl:h-8',
                          pillar.isDestination || isActive
                            ? 'bg-gradient-to-b from-cyan-300/85 to-cyan-200/45'
                            : 'bg-gradient-to-b from-white/45 to-white/20'
                        )}
                      />
                      <span
                        className={cn(
                          'relative -mb-[9px] flex h-[18px] w-[18px] items-center justify-center rounded-full border transition-all duration-200',
                          pillar.isDestination || isActive
                            ? 'scale-110 border-cyan-300 bg-cyan-400/20 shadow-[0_0_12px_rgba(34,211,238,0.55)]'
                            : 'border-white/75 bg-[#070b18]/65'
                        )}
                      >
                        <span
                          className={cn(
                            'h-1 w-1 rounded-full',
                            pillar.isDestination || isActive
                              ? 'bg-cyan-200'
                              : 'bg-white'
                          )}
                        />
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Isometric SVG Column Terrain Stage */}
          <div
            ref={svgStageRef}
            className="order-2 relative w-full lg:h-full"
          >
            <div className="relative aspect-[1000/452] w-full lg:h-full">
              <svg
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                preserveAspectRatio="xMidYMid meet"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                {/* Tilted isometric base plate outline */}
                <path
                  d={platePath}
                  fill="rgba(7, 11, 24, 0.35)"
                  stroke="rgba(56, 189, 248, 0.38)"
                  strokeWidth="1"
                />

                {/* 451 Isometric solid-wireframe data columns painted back-to-front */}
                <g>
                  {cells.map((c, idx) => {
                    const initH = Math.max(
                      4,
                      (PILLARS[0].restHeight * c.weights[0] +
                        PILLARS[1].restHeight * c.weights[1] +
                        PILLARS[2].restHeight * c.weights[2] +
                        PILLARS[3].restHeight * c.weights[3]) *
                        c.ripple
                    );
                    return (
                      <path
                        key={idx}
                        ref={(el) => {
                          pathRefs.current[idx] = el;
                        }}
                        d={formatPrismPath(c, initH)}
                        fill="rgba(10, 14, 28, 0.92)"
                        stroke={strokeForHeight(initH)}
                        strokeWidth="0.9"
                        strokeLinejoin="miter"
                      />
                    );
                  })}
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
