'use client';

import { useEffect, useRef } from 'react';

export default function MagneticField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return undefined;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 1;
    let H = 1;
    let px = 0.68;
    let py = 0.48;
    let tx = 0.68;
    let ty = 0.48;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, cv.clientWidth);
      H = Math.max(1, cv.clientHeight);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = () => {
      px += (tx - px) * 0.1;
      py += (ty - py) * 0.1;

      ctx.fillStyle = '#0c0c0c';
      ctx.fillRect(0, 0, W, H);

      const p1x = W * 0.3;
      const p1y = H * 0.5;
      const p2x = W * px;
      const p2y = H * py;
      const step = 30;

      for (let y = step / 2; y < H; y += step) {
        for (let x = step / 2; x < W; x += step) {
          const d1x = x - p1x;
          const d1y = y - p1y;
          const r1 = Math.max(900, d1x * d1x + d1y * d1y);
          const d2x = x - p2x;
          const d2y = y - p2y;
          const r2 = Math.max(900, d2x * d2x + d2y * d2y);

          const fx = d1x / (r1 * Math.sqrt(r1)) - d2x / (r2 * Math.sqrt(r2));
          const fy = d1y / (r1 * Math.sqrt(r1)) - d2y / (r2 * Math.sqrt(r2));
          const angle = Math.atan2(fy, fx);
          const mag = Math.min(1, Math.hypot(fx, fy) * 90000);
          const len = 7 + mag * 14;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(angle);
          ctx.strokeStyle =
            mag > 0.65
              ? `rgba(255, 214, 10, ${0.45 + mag * 0.55})`
              : `rgba(248, 248, 246, ${0.22 + mag * 0.55})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(-len / 2, 0);
          ctx.lineTo(len / 2, 0);
          ctx.stroke();
          ctx.restore();
        }
      }

      ctx.fillStyle = '#f8f8f6';
      ctx.beginPath();
      ctx.arc(p1x, p1y, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ff4d1a';
      ctx.beginPath();
      ctx.arc(p2x, p2y, 8, 0, Math.PI * 2);
      ctx.fill();

      if (!calm) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      tx = (e.clientX - r.left) / Math.max(1, r.width);
      ty = (e.clientY - r.top) / Math.max(1, r.height);
      if (calm) draw();
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (calm) draw();
    });
    ro.observe(cv);
    const seen = new IntersectionObserver(([en]) => {
      cancelAnimationFrame(raf);
      if (en.isIntersecting) raf = requestAnimationFrame(draw);
    });
    seen.observe(cv);
    cv.addEventListener('pointermove', onMove);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      seen.disconnect();
      cv.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="block h-full w-full cursor-none" />;
}
