'use client';

import { useEffect, useRef } from 'react';

export interface HalftoneHeadlineProps {
  text?: string;
  cell?: number;
}

export default function HalftoneHeadline({
  text = 'PRESS',
  cell = 12,
}: HalftoneHeadlineProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return undefined;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 1;
    let H = 1;
    let mask = new Float32Array(0);
    let cols = 0;
    let rows = 0;
    let mx = -9999;
    let my = -9999;
    let tx = -9999;
    let ty = -9999;
    let raf = 0;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, cv.clientWidth);
      H = Math.max(1, cv.clientHeight);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement('canvas');
      off.width = W;
      off.height = H;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      o.fillStyle = '#000';
      o.textAlign = 'center';
      o.textBaseline = 'middle';
      const fontSize = Math.min(W * 0.28, H * 0.52);
      o.font = `700 ${fontSize}px Anton, Impact, sans-serif`;
      o.fillText(text, W / 2, H / 2);

      const img = o.getImageData(0, 0, W, H).data;
      cols = Math.ceil(W / cell);
      rows = Math.ceil(H / cell);
      mask = new Float32Array(cols * rows);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = Math.min(W - 1, Math.floor(c * cell + cell / 2));
          const y = Math.min(H - 1, Math.floor(r * cell + cell / 2));
          mask[r * cols + c] = img[(y * W + x) * 4 + 3] / 255;
        }
      }
    };

    const draw = () => {
      mx += (tx - mx) * 0.16;
      my += (ty - my) * 0.16;

      ctx.fillStyle = '#f8f8f6';
      ctx.fillRect(0, 0, W, H);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const v = mask[r * cols + c];
          const cx = c * cell + cell / 2;
          const cy = r * cell + cell / 2;
          const d = Math.hypot(cx - mx, cy - my);
          const lens = calm ? 0 : Math.exp(-(d * d) / (150 * 150));
          const base = v > 0.2 ? cell * 0.44 * v : cell * 0.12;
          const rad = Math.max(0.8, base + lens * (v > 0.2 ? -cell * 0.22 : cell * 0.26));
          ctx.fillStyle = lens > 0.35 && v > 0.2 ? '#ff4d1a' : '#0c0c0c';
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
    };
    const onLeave = () => {
      tx = -9999;
      ty = -9999;
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(cv);
    const seen = new IntersectionObserver(([en]) => {
      cancelAnimationFrame(raf);
      if (en.isIntersecting) raf = requestAnimationFrame(draw);
    });
    seen.observe(cv);
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      seen.disconnect();
      cv.removeEventListener('pointermove', onMove);
      cv.removeEventListener('pointerleave', onLeave);
    };
  }, [text, cell]);

  return (
    <canvas
      ref={ref}
      aria-label={text}
      className="block h-full w-full cursor-crosshair bg-[#f8f8f6]"
    />
  );
}
