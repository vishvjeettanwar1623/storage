'use client';

import { useEffect, useRef, useState } from 'react';

export interface IsoEqualizerProps {
  className?: string;
  accentColor?: string;
  groundColor?: string;
  strokeColor?: string;
  creaseColor?: string;
}

const COUNT = 9;
const REST_CHORD = [42, 68, 92, 56, 128, 76, 108, 60, 38];
const BASE_FOCAL = 4;

export function IsoEqualizer({
  className = '',
  accentColor = '#ff4d1a',
  groundColor = '#0c0c0c',
  strokeColor = '#f8f8f6',
  creaseColor = 'rgba(248, 248, 246, 0.24)',
}: IsoEqualizerProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const hullRefs = useRef<(SVGPathElement | null)[]>([]);
  const creaseRefs = useRef<(SVGPathElement | null)[]>([]);
  const [readout, setReadout] = useState('CHORD · BAND 05');

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const heights = new Float32Array(REST_CHORD);
    const vels = new Float32Array(COUNT);
    const targets = new Float32Array(REST_CHORD);
    const delays = new Float32Array(COUNT);

    let activeIdx = BASE_FOCAL;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let time = 0;
    let changeAt = 0;

    const paintBar = (i: number, active: boolean) => {
      const h = Math.max(18, Math.min(168, heights[i]));
      const cx = 76 + i * 31;
      const by = 248;
      const rx = 11.5;
      const ry = 6.5;

      const tN = [cx, by - h - ry];
      const tE = [cx + rx, by - h];
      const tS = [cx, by - h + ry];
      const tW = [cx - rx, by - h];
      const bE = [cx + rx, by];
      const bS = [cx, by + ry];
      const bW = [cx - rx, by];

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
        if (nextIdx < 0) {
          targets[i] = REST_CHORD[i];
        } else {
          targets[i] = Math.min(162, 34 + Math.exp(-dist * dist * 0.42) * 124 + (i % 2) * 12);
        }
        delays[i] = dist * 0.036;
      }

      setReadout(nextIdx < 0 ? 'CHORD · BAND 05' : `TUNED · BAND 0${nextIdx + 1}`);

      if (reduce) {
        for (let i = 0; i < COUNT; i++) {
          heights[i] = targets[i];
          paintBar(i, i === focal);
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
      const k = 190;
      const damp = 19;

      for (let i = 0; i < COUNT; i++) {
        if (time - changeAt < delays[i]) {
          moving = true;
          continue;
        }
        const diff = targets[i] - heights[i];
        vels[i] += (diff * k - vels[i] * damp) * dt;
        heights[i] += vels[i] * dt;
        if (Math.abs(diff) > 0.08 || Math.abs(vels[i]) > 0.08) {
          moving = true;
        } else {
          heights[i] = targets[i];
          vels[i] = 0;
        }
        paintBar(i, i === focal);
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
      const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 400;
      if (x < 56 || x > 344) {
        setFocus(-1);
        return;
      }
      const idx = Math.min(COUNT - 1, Math.max(0, Math.floor(((x - 56) / 288) * COUNT)));
      if (idx !== activeIdx) setFocus(idx);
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

    for (let i = 0; i < COUNT; i++) paintBar(i, i === BASE_FOCAL);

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
        aria-label="Isometric acoustic equalizer"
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
