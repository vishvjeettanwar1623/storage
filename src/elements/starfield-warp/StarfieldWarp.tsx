'use client';

import { useEffect, useRef } from 'react';

export interface StarfieldWarpProps {
  className?: string;
}

interface Star { x: number; y: number; z: number; pz: number; }

export function StarfieldWarp({ className = '' }: StarfieldWarpProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const COUNT = 260;
    const stars: Star[] = Array.from({ length: COUNT }, () => {
      const z = Math.random();
      return { x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z, pz: z };
    });

    let w = 1, h = 1, dpr = 1, boost = false, speed = 0.012, offsetX = 0, offsetY = 0, raf = 0, visible = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = boost ? 'rgba(6, 6, 10, 0.35)' : 'rgba(6, 6, 10, 0.55)';
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2 + offsetX;
      const cy = h / 2 + offsetY;
      const scale = Math.max(w, h) * 0.65;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.pz = s.z;
        if (!reduce) {
          s.z -= speed;
          if (s.z <= 0.02) {
            s.x = (Math.random() - 0.5) * 2;
            s.y = (Math.random() - 0.5) * 2;
            s.z = 1;
            s.pz = 1;
          }
        }
        const sx = cx + (s.x / s.z) * scale;
        const sy = cy + (s.y / s.z) * scale;
        const px = cx + (s.x / s.pz) * scale;
        const py = cy + (s.y / s.pz) * scale;
        const alpha = Math.min(1, (1 - s.z) * 1.4);

        ctx.strokeStyle = i % 9 === 0 ? `rgba(255,214,10,${alpha})` : i % 13 === 0 ? `rgba(255,77,26,${alpha})` : `rgba(248,248,246,${alpha})`;
        ctx.lineWidth = Math.max(0.8, (1 - s.z) * (boost ? 3.2 : 2.1));
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }
    };

    const tick = () => {
      raf = 0;
      if (!visible) return;
      const targetSpeed = boost ? 0.055 : 0.011;
      speed += (targetSpeed - speed) * 0.08;
      draw();
      if (!reduce) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf && visible && !reduce) raf = requestAnimationFrame(tick); };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      offsetX = ((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * -90;
      offsetY = ((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * -90;
    };
    const onDown = () => { boost = true; };
    const onUp = () => { boost = false; };

    const ro = new ResizeObserver(() => { resize(); draw(); });
    ro.observe(canvas);
    const io = new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting ?? true; if (visible) wake(); });
    io.observe(canvas);
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    resize(); draw(); if (!reduce) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return <canvas ref={canvasRef} className={`block h-full w-full cursor-pointer touch-none ${className}`.trim()} aria-label="Interactive hyperspace starfield warp" />;
}
