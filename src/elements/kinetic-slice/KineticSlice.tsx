'use client';

import { useEffect, useRef } from 'react';

export interface KineticSliceProps {
  text?: string;
  slices?: number;
}

export default function KineticSlice({
  text = 'MOTION',
  slices = 22,
}: KineticSliceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mx = 0;
    let my = 0.5;
    let cur = new Float32Array(slices);
    let vel = new Float32Array(slices);
    let raf = 0;

    const tick = () => {
      for (let i = 0; i < slices; i++) {
        const norm = (i + 0.5) / slices;
        const dist = Math.abs(norm - my);
        const target = calm ? 0 : mx * Math.exp(-(dist * dist) / 0.045) * 140;
        vel[i] = (vel[i] + (target - cur[i]) * 0.14) * 0.74;
        cur[i] += vel[i];
        const node = itemsRef.current[i];
        if (node) node.style.transform = `translate3d(${cur[i].toFixed(2)}px, 0, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
      my = (e.clientY - r.top) / Math.max(1, r.height);
    };
    const onLeave = () => {
      mx = 0;
    };

    const seen = new IntersectionObserver(([en]) => {
      cancelAnimationFrame(raf);
      if (en.isIntersecting) raf = requestAnimationFrame(tick);
    });
    seen.observe(el);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [slices]);

  return (
    <div
      ref={ref}
      className="relative flex h-full w-full cursor-ew-resize items-center justify-center overflow-hidden bg-[#ffd60a] select-none"
      aria-label={text}
    >
      <div className="relative h-[220px] w-full max-w-[920px]">
        {Array.from({ length: slices }, (_, i) => {
          const top = (i / slices) * 100;
          const bottom = 100 - ((i + 1) / slices) * 100;
          return (
            <div
              key={i}
              ref={(node) => {
                itemsRef.current[i] = node;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
              style={{
                clipPath: `inset(${top}% 0 ${bottom}% 0)`,
              }}
            >
              <span className="font-display text-[clamp(5rem,16vw,13rem)] leading-none text-[#0c0c0c] uppercase">
                {text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
