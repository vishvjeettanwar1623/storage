'use client';

import { useEffect, useRef, useState } from 'react';

export interface IsoStepsProps {
  className?: string;
  accentColor?: string;
  groundColor?: string;
  strokeColor?: string;
  creaseColor?: string;
}

const COUNT = 8;
const BASE_FOCAL = 5;

export function IsoSteps({
  className = '',
  accentColor = '#ff4d1a',
  groundColor = '#0c0c0c',
  strokeColor = '#f8f8f6',
  creaseColor = 'rgba(248, 248, 246, 0.24)',
}: IsoStepsProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const hullRefs = useRef<(SVGPathElement | null)[]>([]);
  const creaseRefs = useRef<(SVGPathElement | null)[]>([]);
  const [readout, setReadout] = useState('LANDING · STEP 06 / 08');

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const offsets = new Float32Array(COUNT);
    const vels = new Float32Array(COUNT);
    const targets = new Float32Array(COUNT);
    const delays = new Float32Array(COUNT);

    let activeIdx = BASE_FOCAL;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let time = 0;
    let changeAt = 0;

    // Precompute rest-pose step centers for stable hit testing
    const restCenters: [number, number][] = Array.from({ length: COUNT }, (_, i) => [
      118 + i * 24,
      238 - i * 22,
    ]);

    const paintStep = (i: number, active: boolean) => {
      const lift = offsets[i];
      const cx = restCenters[i][0];
      const cy = restCenters[i][1] - lift;
      const w = 44;
      const d = 22;
      const h = 11;

      const tN = [cx, cy - d];
      const tE = [cx + w, cy];
      const tS = [cx, cy + d];
      const tW = [cx - w, cy];
      const bE = [cx + w, cy + h];
      const bS = [cx, cy + d + h];
      const bW = [cx - w, cy + h];

      const hull = hullRefs.current[i];
      if (hull) {
        hull.setAttribute(
          'd',
          `M${tN[0]},${tN[1]} L${tE[0]},${tE[1]} L${bE[0]},${bE[1]} L${bS[0]},${bS[1]} L${bW[0]},${bW[1]} L${tW[0]},${tW[1]} Z`,
        );
        hull.setAttribute('stroke', active ? accentColor : strokeColor);
        hull.setAttribute('stroke-width', active ? '2' : '1.15');
      }
      const crease = creaseRefs.current[i];
      if (crease) {
        crease.setAttribute(
          'd',
          `M${tW[0]},${tW[1]} L${tS[0]},${tS[1]} L${tE[0]},${tE[1]} M${tS[0]},${tS[1]} L${bS[0]},${bS[1]}`,
        );
        crease.setAttribute('stroke', active ? accentColor : creaseColor);
      }
    };

    const setFocus = (nextIdx: number) => {
      activeIdx = nextIdx;
      changeAt = time;
      const focal = nextIdx >= 0 ? nextIdx : BASE_FOCAL;

      for (let i = 0; i < COUNT; i++) {
        const dist = Math.abs(i - focal);
        targets[i] = i === focal ? 12 : Math.max(0, 4 - dist * 2);
        delays[i] = dist * 0.035;
      }

      setReadout(
        nextIdx < 0
          ? `LANDING · STEP 0${BASE_FOCAL + 1} / 0${COUNT}`
          : `ACTIVE · STEP 0${nextIdx + 1} / 0${COUNT}`,
      );

      if (reduce) {
        for (let i = 0; i < COUNT; i++) {
          offsets[i] = targets[i];
          paintStep(i, i === focal);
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
      const focal = activeIdx >= 0 ? activeIdx : BASE_FOCAL;
      const k = 180;
      const damp = 20;

      for (let i = 0; i < COUNT; i++) {
        if (time - changeAt < delays[i]) {
          moving = true;
          continue;
        }
        const diff = targets[i] - offsets[i];
        vels[i] += (diff * k - vels[i] * damp) * dt;
        offsets[i] += vels[i] * dt;
        if (Math.abs(diff) > 0.08 || Math.abs(vels[i]) > 0.08) {
          moving = true;
        } else {
          offsets[i] = targets[i];
          vels[i] = 0;
        }
        paintStep(i, i === focal);
      }

      if (moving) raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = svg.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 400;
      const py = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 320;
      let best = -1;
      let bestD = 38;
      for (let i = 0; i < COUNT; i++) {
        const d = Math.hypot(px - restCenters[i][0], py - restCenters[i][1]);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
      if (best !== activeIdx) setFocus(best);
    };

    const onLeave = () => setFocus(-1);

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

    setFocus(-1);
    for (let i = 0; i < COUNT; i++) {
      offsets[i] = targets[i];
      paintStep(i, i === BASE_FOCAL);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      svg.removeEventListener('pointermove', onMove);
      svg.removeEventListener('pointerleave', onLeave);
    };
  }, [accentColor, groundColor, strokeColor, creaseColor]);

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-4 ${className}`.trim()}
      style={{ backgroundColor: groundColor }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 400 320"
        className="h-auto max-h-[82%] w-full max-w-[560px] touch-none select-none"
        aria-label="Isometric ascending staircase"
      >
        {Array.from({ length: COUNT }, (_, i) => (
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
