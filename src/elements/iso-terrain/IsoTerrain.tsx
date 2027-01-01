'use client';

import { useEffect, useRef, useState } from 'react';

export interface IsoTerrainProps {
  className?: string;
  accentColor?: string;
  groundColor?: string;
  strokeColor?: string;
  creaseColor?: string;
}

const COLS = 7;
const ROWS = 7;
const CENTER = 3;
const TW = 22;
const TH = 12;
const CX = 200;
const CY = 198;

function restHeight(r: number, c: number): number {
  const d1 = Math.hypot(r - 2.1, c - 2.0);
  const d2 = Math.hypot(r - 4.5, c - 4.4);
  return 16 + Math.exp(-d1 * d1 * 0.36) * 58 + Math.exp(-d2 * d2 * 0.42) * 44;
}

function iso(c: number, r: number, z: number): [number, number] {
  const x = CX + (c - r) * TW;
  const y = CY + (c + r - (COLS - 1)) * TH - z;
  return [x, y];
}

function roundedPoly(pts: [number, number][], radius: number): string {
  const n = pts.length;
  let d = '';
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const curr = pts[i];
    const next = pts[(i + 1) % n];
    const v1x = prev[0] - curr[0];
    const v1y = prev[1] - curr[1];
    const l1 = Math.hypot(v1x, v1y) || 1;
    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const l2 = Math.hypot(v2x, v2y) || 1;
    const rr = Math.min(radius, l1 * 0.25, l2 * 0.25);
    const p1x = curr[0] + (v1x / l1) * rr;
    const p1y = curr[1] + (v1y / l1) * rr;
    const p2x = curr[0] + (v2x / l2) * rr;
    const p2y = curr[1] + (v2y / l2) * rr;
    d += i === 0 ? `M${p1x.toFixed(2)},${p1y.toFixed(2)}` : ` L${p1x.toFixed(2)},${p1y.toFixed(2)}`;
    d += ` Q${curr[0].toFixed(2)},${curr[1].toFixed(2)} ${p2x.toFixed(2)},${p2y.toFixed(2)}`;
  }
  return `${d} Z`;
}

export function IsoTerrain({
  className = '',
  accentColor = '#ff4d1a',
  groundColor = '#0c0c0c',
  strokeColor = '#f8f8f6',
  creaseColor = 'rgba(248, 248, 246, 0.24)',
}: IsoTerrainProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const hullRefs = useRef<(SVGPathElement | null)[]>([]);
  const creaseRefs = useRef<(SVGPathElement | null)[]>([]);
  const [readout, setReadout] = useState('REST · 2, 2');

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const count = ROWS * COLS;
    const heights = new Float32Array(count);
    const vels = new Float32Array(count);
    const targets = new Float32Array(count);
    const delays = new Float32Array(count);
    const restH = new Float32Array(count);

    // Precompute rest-pose hit centers
    const hitCenters: [number, number][] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        const h = restHeight(r, c);
        restH[i] = h;
        heights[i] = h;
        targets[i] = h;
        hitCenters.push(iso(c, r, h));
      }
    }

    let activeIdx = 2 * COLS + 2;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let time = 0;
    let changeAt = 0;

    const paintCell = (i: number, active: boolean) => {
      const r = Math.floor(i / COLS);
      const c = i % COLS;
      const h = Math.min(118, Math.max(8, heights[i]));
      const inset = 0.08;
      const c0 = c + inset;
      const c1 = c + 1 - inset;
      const r0 = r + inset;
      const r1 = r + 1 - inset;

      const tN = iso(c0, r0, h);
      const tE = iso(c1, r0, h);
      const tS = iso(c1, r1, h);
      const tW = iso(c0, r1, h);
      const bE = iso(c1, r0, 0);
      const bS = iso(c1, r1, 0);
      const bW = iso(c0, r1, 0);

      const hull = hullRefs.current[i];
      if (hull) {
        hull.setAttribute('d', roundedPoly([tN, tE, bE, bS, bW, tW], 2.4));
        hull.setAttribute('stroke', active ? accentColor : strokeColor);
        hull.setAttribute('stroke-width', active ? '1.9' : '1.1');
      }
      const crease = creaseRefs.current[i];
      if (crease) {
        crease.setAttribute(
          'd',
          `M${tW[0].toFixed(2)},${tW[1].toFixed(2)} L${tS[0].toFixed(2)},${tS[1].toFixed(2)} L${tE[0].toFixed(2)},${tE[1].toFixed(2)} M${tS[0].toFixed(2)},${tS[1].toFixed(2)} L${bS[0].toFixed(2)},${bS[1].toFixed(2)}`,
        );
        crease.setAttribute('stroke', active ? accentColor : creaseColor);
      }
    };

    const setFocus = (nextIdx: number) => {
      if (nextIdx === activeIdx && nextIdx >= 0) return;
      activeIdx = nextIdx;
      changeAt = time;
      const ar = nextIdx >= 0 ? Math.floor(nextIdx / COLS) : CENTER;
      const ac = nextIdx >= 0 ? nextIdx % COLS : CENTER;

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const i = r * COLS + c;
          if (nextIdx < 0) {
            targets[i] = restH[i];
            delays[i] = Math.hypot(r - CENTER, c - CENTER) * 0.025;
          } else {
            const dist = Math.hypot(r - ar, c - ac);
            targets[i] = Math.min(112, restH[i] + Math.exp(-dist * dist * 0.48) * 52);
            delays[i] = dist * 0.032;
          }
        }
      }

      if (nextIdx < 0) {
        setReadout('REST · TWIN DUNE');
      } else {
        setReadout(`PEAK · ${ar}, ${ac}`);
      }

      if (reduce) {
        for (let i = 0; i < count; i++) {
          heights[i] = targets[i];
          paintCell(i, i === (activeIdx >= 0 ? activeIdx : 2 * COLS + 2));
        }
      } else {
        wake();
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.034, Math.max(0.001, (now - last) / 1000));
      last = now;
      time += dt;

      let moving = false;
      const k = 150;
      const damp = 18;
      const focal = activeIdx >= 0 ? activeIdx : 2 * COLS + 2;

      for (let i = 0; i < count; i++) {
        if (time - changeAt < delays[i]) {
          moving = true;
          continue;
        }
        const diff = targets[i] - heights[i];
        const acc = diff * k - vels[i] * damp;
        vels[i] += acc * dt;
        heights[i] += vels[i] * dt;
        if (Math.abs(diff) > 0.08 || Math.abs(vels[i]) > 0.08) {
          moving = true;
        } else {
          heights[i] = targets[i];
          vels[i] = 0;
        }
        paintCell(i, i === focal);
      }

      if (moving) {
        raf = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const toSvg = (e: PointerEvent): [number, number] => {
      const rect = svg.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 400;
      const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 320;
      return [x, y];
    };

    const onMove = (e: PointerEvent) => {
      const [px, py] = toSvg(e);
      let best = -1;
      let bestD = 26;
      for (let i = 0; i < count; i++) {
        const d = Math.hypot(px - hitCenters[i][0], py - hitCenters[i][1]);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
      setFocus(best);
    };

    const onLeave = () => {
      setFocus(-1);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) wake();
      },
      { threshold: 0.01 },
    );
    io.observe(svg);

    svg.addEventListener('pointermove', onMove, { passive: true });
    svg.addEventListener('pointerleave', onLeave, { passive: true });

    for (let i = 0; i < count; i++) {
      paintCell(i, i === 2 * COLS + 2);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      svg.removeEventListener('pointermove', onMove);
      svg.removeEventListener('pointerleave', onLeave);
    };
  }, [accentColor, groundColor, strokeColor, creaseColor]);

  const cells = Array.from({ length: ROWS * COLS }, (_, i) => i);

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-4 ${className}`.trim()}
      style={{ backgroundColor: groundColor }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 400 320"
        className="h-auto max-h-[82%] w-full max-w-[560px] touch-none select-none"
        aria-label="Isometric dune terrain"
      >
        {cells.map((i) => (
          <g key={i}>
            <path ref={(el) => { hullRefs.current[i] = el; }} fill={groundColor} strokeLinejoin="round" />
            <path ref={(el) => { creaseRefs.current[i] = el; }} fill="none" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </svg>
      <span className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color: strokeColor }}>
        {readout}
      </span>
    </div>
  );
}
