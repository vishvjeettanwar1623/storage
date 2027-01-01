'use client';

import { useEffect, useRef, useState } from 'react';

export interface IsoLouversProps {
  className?: string;
  accentColor?: string;
  groundColor?: string;
  strokeColor?: string;
  creaseColor?: string;
}

const COUNT = 8;
const BASE_ANGLE = 0.42;

export function IsoLouvers({
  className = '',
  accentColor = '#ffd60a',
  groundColor = '#0c0c0c',
  strokeColor = '#f8f8f6',
  creaseColor = 'rgba(248, 248, 246, 0.24)',
}: IsoLouversProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const hullRefs = useRef<(SVGPathElement | null)[]>([]);
  const creaseRefs = useRef<(SVGPathElement | null)[]>([]);
  const [readout, setReadout] = useState('REST · 24° OPEN');

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const angles = new Float32Array(COUNT).fill(BASE_ANGLE);
    const vels = new Float32Array(COUNT);
    const targets = new Float32Array(COUNT).fill(BASE_ANGLE);
    const delays = new Float32Array(COUNT);

    let focalIdx = 3;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let time = 0;
    let changeAt = 0;

    const paintBlade = (i: number, active: boolean) => {
      const a = angles[i];
      const cx = 92 + i * 31;
      const cy = 158 + (i - 3.5) * 3;
      const w = 16;
      const h = 76;
      const dx = Math.cos(a) * w;
      const dy = Math.sin(a) * (w * 0.55);

      const p1 = [cx - dx, cy - h - dy];
      const p2 = [cx + dx, cy - h + dy];
      const p3 = [cx + dx, cy + h + dy];
      const p4 = [cx - dx, cy + h - dy];

      const hull = hullRefs.current[i];
      if (hull) {
        hull.setAttribute(
          'd',
          `M${p1[0].toFixed(1)},${p1[1].toFixed(1)} L${p2[0].toFixed(1)},${p2[1].toFixed(1)} L${p3[0].toFixed(1)},${p3[1].toFixed(1)} L${p4[0].toFixed(1)},${p4[1].toFixed(1)} Z`,
        );
        hull.setAttribute('stroke', active ? accentColor : strokeColor);
        hull.setAttribute('stroke-width', active ? '2' : '1.15');
      }
      const crease = creaseRefs.current[i];
      if (crease) {
        const mx1 = (p1[0] + p2[0]) * 0.5;
        const my1 = (p1[1] + p2[1]) * 0.5;
        const mx2 = (p3[0] + p4[0]) * 0.5;
        const my2 = (p3[1] + p4[1]) * 0.5;
        crease.setAttribute('d', `M${mx1.toFixed(1)},${my1.toFixed(1)} L${mx2.toFixed(1)},${my2.toFixed(1)}`);
        crease.setAttribute('stroke', active ? accentColor : creaseColor);
      }
    };

    const applyTarget = (nx: number | null) => {
      changeAt = time;
      if (nx === null) {
        focalIdx = 3;
        for (let i = 0; i < COUNT; i++) {
          targets[i] = BASE_ANGLE;
          delays[i] = Math.abs(i - 3) * 0.035;
        }
        setReadout('REST · 24° OPEN');
      } else {
        const clamped = Math.max(0, Math.min(1, nx));
        focalIdx = Math.min(COUNT - 1, Math.floor(clamped * COUNT));
        const openAngle = 0.08 + clamped * 1.18;
        for (let i = 0; i < COUNT; i++) {
          const dist = Math.abs(i - focalIdx);
          targets[i] = openAngle - dist * 0.04;
          delays[i] = dist * 0.028;
        }
        const deg = Math.round((openAngle * 180) / Math.PI);
        setReadout(`VANE 0${focalIdx + 1} · ${deg}° OPEN`);
      }

      if (reduce) {
        for (let i = 0; i < COUNT; i++) {
          angles[i] = targets[i];
          paintBlade(i, i === focalIdx);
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
      const k = 140;
      const damp = 18;

      for (let i = 0; i < COUNT; i++) {
        if (time - changeAt < delays[i]) {
          moving = true;
          continue;
        }
        const diff = targets[i] - angles[i];
        vels[i] += (diff * k - vels[i] * damp) * dt;
        angles[i] += vels[i] * dt;
        if (Math.abs(diff) > 0.002 || Math.abs(vels[i]) > 0.002) {
          moving = true;
        } else {
          angles[i] = targets[i];
          vels[i] = 0;
        }
        paintBlade(i, i === focalIdx);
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
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      applyTarget(nx);
    };

    const onLeave = () => applyTarget(null);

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

    for (let i = 0; i < COUNT; i++) paintBlade(i, i === focalIdx);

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
        aria-label="Isometric sun-louver facade"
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
