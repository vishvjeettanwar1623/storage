'use client';

import { useEffect, useRef } from 'react';

export interface PixelDissolveTypeProps {
  text?: string;
  color?: string;
  accentColor?: string;
  backgroundColor?: string;
  className?: string;
}

interface Voxel {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  accent: boolean;
}

export function PixelDissolveType({
  text = 'SHATTER',
  color = '#f8f8f6',
  accentColor = '#ffd60a',
  backgroundColor = '#0c0c0c',
  className = '',
}: PixelDissolveTypeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let voxels: Voxel[] = [];
    let step = 6;
    let ptrX = -9999;
    let ptrY = -9999;
    let raf = 0;
    let visible = true;

    const sample = () => {
      const off = document.createElement('canvas');
      off.width = Math.max(1, Math.floor(width));
      off.height = Math.max(1, Math.floor(height));
      const octx = off.getContext('2d');
      if (!octx) return;

      const fontSize = Math.min(width * 0.21, height * 0.38);
      octx.font = `900 ${fontSize}px Anton, Impact, sans-serif`;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillStyle = '#fff';
      octx.fillText(text, off.width / 2, off.height / 2);

      const data = octx.getImageData(0, 0, off.width, off.height).data;
      step = Math.max(5, Math.floor(Math.min(width, height) / 72));
      const next: Voxel[] = [];
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const alpha = data[(y * off.width + x) * 4 + 3];
          if (alpha > 128) {
            next.push({
              hx: x,
              hy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              accent: Math.random() < 0.14,
            });
          }
        }
      }
      voxels = next;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      sample();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);

      const size = Math.max(2, step - 1.4);
      ctx.fillStyle = color;
      for (let i = 0; i < voxels.length; i++) {
        const v = voxels[i];
        if (!v.accent) ctx.fillRect(v.x, v.y, size, size);
      }
      ctx.fillStyle = accentColor;
      for (let i = 0; i < voxels.length; i++) {
        const v = voxels[i];
        if (v.accent) ctx.fillRect(v.x, v.y, size, size);
      }
    };

    const tick = () => {
      raf = 0;
      if (!visible) return;
      if (!reduce) {
        const radius = 92;
        for (let i = 0; i < voxels.length; i++) {
          const v = voxels[i];
          const dx = v.x - ptrX;
          const dy = v.y - ptrY;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.01) {
            const force = (1 - dist / radius) * 14;
            v.vx += (dx / dist) * force;
            v.vy += (dy / dist) * force;
          }
          // Magnetic spring back to home pixel
          v.vx += (v.hx - v.x) * 0.085;
          v.vy += (v.hy - v.y) * 0.085;
          v.vx *= 0.84;
          v.vy *= 0.84;
          v.x += v.vx;
          v.y += v.vy;
        }
      }
      draw();
      if (!reduce) raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf && visible && !reduce) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ptrX = e.clientX - r.left;
      ptrY = e.clientY - r.top;
    };
    const onLeave = () => {
      ptrX = -9999;
      ptrY = -9999;
    };
    const onDown = (e: PointerEvent) => {
      if (reduce) return;
      const r = canvas.getBoundingClientRect();
      const bx = e.clientX - r.left;
      const by = e.clientY - r.top;
      for (let i = 0; i < voxels.length; i++) {
        const v = voxels[i];
        const dx = v.x - bx;
        const dy = v.y - by;
        const dist = Math.max(12, Math.hypot(dx, dy));
        const blast = Math.min(34, 2400 / dist);
        v.vx += (dx / dist) * blast + (Math.random() - 0.5) * 6;
        v.vy += (dy / dist) * blast + (Math.random() - 0.5) * 6;
      }
      wake();
    };

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible) wake();
    });
    io.observe(canvas);

    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave, { passive: true });
    canvas.addEventListener('pointerdown', onDown, { passive: true });

    resize();
    draw();
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, [text, color, accentColor, backgroundColor]);

  return <canvas ref={canvasRef} className={`block h-full w-full cursor-crosshair touch-none ${className}`.trim()} aria-label={`${text} pixel dissolve typography`} />;
}
