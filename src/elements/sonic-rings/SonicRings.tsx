'use client';

import { useEffect, useRef } from 'react';

export interface SonicRingsProps {
  className?: string;
}

export function SonicRings({ className = '' }: SonicRingsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let w = 1, h = 1, dpr = 1, lobes = 6, pulse = 0, time = 0, last = performance.now(), raf = 0, visible = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#0b0b0d';
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.min(w, h) * 0.42;

      for (let ring = 1; ring <= 14; ring++) {
        const frac = ring / 14;
        const baseR = frac * maxR;
        const amp = (4 + frac * 16 + pulse * 14) * Math.sin(time * 1.4 - ring * 0.35);
        ctx.beginPath();
        for (let i = 0; i <= 140; i++) {
          const a = (i / 140) * Math.PI * 2;
          const r = baseR + Math.sin(a * lobes + time * 1.1) * amp;
          const x = cx + Math.cos(a) * r;
          const y = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = ring % 3 === 0 ? '#ff4d1a' : ring % 3 === 1 ? '#ffd60a' : 'rgba(248,248,246,0.55)';
        ctx.lineWidth = ring % 3 === 0 ? 2 : 1.1;
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      raf = 0; if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
      if (!reduce) { time += dt; pulse *= Math.pow(0.18, dt); }
      draw(); if (!reduce) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const nx = (e.clientX - r.left) / Math.max(r.width, 1);
      lobes = 3 + Math.round(nx * 9);
      if (reduce) draw();
    };
    const onDown = () => { pulse = 1.4; wake(); };

    const ro = new ResizeObserver(() => { resize(); draw(); }); ro.observe(canvas);
    const io = new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting ?? true; if (visible) wake(); }); io.observe(canvas);
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerdown', onDown, { passive: true });
    resize(); draw(); if (!reduce) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return <canvas ref={canvasRef} className={`block h-full w-full cursor-pointer touch-none ${className}`.trim()} aria-label="Harmonic sonic standing-wave rings" />;
}
