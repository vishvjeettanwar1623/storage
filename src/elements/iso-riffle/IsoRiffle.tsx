'use client';

import { useEffect, useRef, useState } from 'react';

export interface IsoRiffleProps {
  className?: string;
  accentColor?: string;
  groundColor?: string;
  strokeColor?: string;
  creaseColor?: string;
}

const COUNT = 10;
const BASE_FOCAL = 4;

export function IsoRiffle({
  className = '',
  accentColor = '#ffd60a',
  groundColor = '#0c0c0c',
  strokeColor = '#f8f8f6',
  creaseColor = 'rgba(248, 248, 246, 0.24)',
}: IsoRiffleProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const hullRefs = useRef<(SVGPathElement | null)[]>([]);
  const creaseRefs = useRef<(SVGPathElement | null)[]>([]);
  const [readout, setReadout] = useState('REST · PLATE 05 / 10');

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const lifts = new Float32Array(COUNT);
    const vels = new Float32Array(COUNT);
    const targets = new Float32Array(COUNT);
    const shifts = new Float32Array(COUNT);
    const shiftVels = new Float32Array(COUNT);
    const shiftTargets = new Float32Array(COUNT);
    const delays = new Float32Array(COUNT);

    let activeIdx = BASE_FOCAL;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let time = 0;
    let changeAt = 0;

    const cardRect = (i: number, lift: number, shift: number) => {
      const baseX = 110 + i * 16 + shift;
      const baseY = 178 + (i - 4.5) * 4.5 - lift;
      const w = 122;
      const h = 112;
      const slant = 18;
      // Front face leaned 12deg in isometric silhouette
      const p1 = [baseX - w / 2, baseY - h / 2 + slant * 0.45];
      const p2 = [baseX + w / 2, baseY - h / 2 - slant * 0.45];
      const p3 = [baseX + w / 2 + 12, baseY + h / 2 - slant * 0.45];
      const p4 = [baseX - w / 2 + 12, baseY + h / 2 + slant * 0.45];
      return { p1, p2, p3, p4 };
    };

    const paintCard = (i: number, active: boolean) => {
      const { p1, p2, p3, p4 } = cardRect(i, lifts[i], shifts[i]);
      const t = 4.5;
      const d = `M${p1[0].toFixed(1)},${p1[1].toFixed(1)} L${p2[0].toFixed(1)},${p2[1].toFixed(1)} L${(p2[0] + t).toFixed(1)},${(p2[1] - 2.5).toFixed(1)} L${(p3[0] + t).toFixed(1)},${(p3[1] - 2.5).toFixed(1)} L${p3[0].toFixed(1)},${p3[1].toFixed(1)} L${p4[0].toFixed(1)},${p4[1].toFixed(1)} Z`;

      const hull = hullRefs.current[i];
      if (hull) {
        hull.setAttribute('d', d);
        hull.setAttribute('stroke', active ? accentColor : strokeColor);
        hull.setAttribute('stroke-width', active ? '2' : '1.15');
      }
      const crease = creaseRefs.current[i];
      if (crease) {
        crease.setAttribute(
          'd',
          `M${p2[0].toFixed(1)},${p2[1].toFixed(1)} L${p3[0].toFixed(1)},${p3[1].toFixed(1)}`,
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
        targets[i] = i === focal ? 36 : Math.max(0, 14 - dist * 5);
        shiftTargets[i] = i < focal ? -10 : i > focal ? 12 : 0;
        delays[i] = dist * 0.03;
      }

      setReadout(
        nextIdx < 0
          ? `REST · PLATE ${String(BASE_FOCAL + 1).padStart(2, '0')} / ${COUNT}`
          : `INDEX · PLATE ${String(nextIdx + 1).padStart(2, '0')} / ${COUNT}`,
      );

      if (reduce) {
        for (let i = 0; i < COUNT; i++) {
          lifts[i] = targets[i];
          shifts[i] = shiftTargets[i];
          paintCard(i, i === focal);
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
      const k = 175;
      const damp = 20;

      for (let i = 0; i < COUNT; i++) {
        if (time - changeAt < delays[i]) {
          moving = true;
          continue;
        }
        const dl = targets[i] - lifts[i];
        vels[i] += (dl * k - vels[i] * damp) * dt;
        lifts[i] += vels[i] * dt;

        const ds = shiftTargets[i] - shifts[i];
        shiftVels[i] += (ds * k - shiftVels[i] * damp) * dt;
        shifts[i] += shiftVels[i] * dt;

        if (Math.abs(dl) > 0.08 || Math.abs(vels[i]) > 0.08 || Math.abs(ds) > 0.08) {
          moving = true;
        } else {
          lifts[i] = targets[i];
          vels[i] = 0;
          shifts[i] = shiftTargets[i];
          shiftVels[i] = 0;
        }
        paintCard(i, i === focal);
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
      // Hit test against rest-pose horizontal bands
      if (x < 60 || x > 340) {
        setFocus(-1);
        return;
      }
      const idx = Math.min(COUNT - 1, Math.max(0, Math.floor(((x - 60) / 280) * COUNT)));
      if (idx !== activeIdx) setFocus(idx);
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

    setFocus(-1);
    for (let i = 0; i < COUNT; i++) {
      lifts[i] = targets[i];
      shifts[i] = shiftTargets[i];
      paintCard(i, i === BASE_FOCAL);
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
        aria-label="Isometric archive card riffle"
      >
        {Array.from({ length: COUNT }, (_, i) => (
          <g key={i}>
            <path ref={(el) => { hullRefs.current[i] = el; }} fill={groundColor} strokeLinejoin="round" />
            <path ref={(el) => { creaseRefs.current[i] = el; }} fill="none" strokeWidth="0.9" strokeLinecap="round" />
          </g>
        ))}
      </svg>
      <span className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color: strokeColor }}>
        {readout}
      </span>
    </div>
  );
}
