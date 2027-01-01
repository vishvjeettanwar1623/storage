'use client';

import { useEffect, useRef } from 'react';

export interface ElectricArcProps {
  className?: string;
}

export function ElectricArc({ className = '' }: ElectricArcProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let w = 1, h = 1, dpr = 1, px = -1, py = -1, raf = 0, visible = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };

    const drawBolt = (x1: number, y1: number, x2: number, y2: number, color: string, width: number, jitter: number) => {
      const steps = 18;
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const bx = x1 + (x2 - x1) * t;
        const by = y1 + (y2 - y1) * t;
        const amp = Math.sin(t * Math.PI) * jitter;
        ctx.lineTo(bx + (Math.random() - 0.5) * amp, by + (Math.random() - 0.5) * amp);
      }
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#07080d';
      ctx.fillRect(0, 0, w, h);

      const ax = w * 0.24;
      const ay = h * 0.5;
      const bx = px >= 0 ? px : w * 0.76;
      const by = py >= 0 ? py : h * 0.5;

      // Ambient glow on electrodes
      for (const [ex, ey, c] of [[ax, ay, '#22d3ee'], [bx, by, '#ffd60a']] as const) {
        const g = ctx.createRadialGradient(ex, ey, 2, ex, ey, 90);
        g.addColorStop(0, `${c}66`);
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ex, ey, 90, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f8f8f6';
        ctx.beginPath();
        ctx.arc(ex, ey, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'lighter';
      drawBolt(ax, ay, bx, by, 'rgba(34,211,238,0.45)', 9, 46);
      drawBolt(ax, ay, bx, by, 'rgba(255,214,10,0.65)', 3.5, 36);
      drawBolt(ax, ay, bx, by, '#ffffff', 1.6, 26);
      if (Math.random() > 0.35 || reduce) {
        drawBolt(ax, ay, bx, by, 'rgba(255,77,26,0.45)', 2.2, 72);
      }
      ctx.globalCompositeOperation = 'source-over';
    };

    const tick = () => {
      raf = 0; if (!visible) return;
      draw(); if (!reduce) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf && visible && !reduce) raf = requestAnimationFrame(tick); };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      if (reduce) draw();
    };
    const onLeave = () => { px = -1; py = -1; };

    const ro = new ResizeObserver(() => { resize(); draw(); }); ro.observe(canvas);
    const io = new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting ?? true; if (visible) wake(); }); io.observe(canvas);
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave, { passive: true });
    resize(); draw(); if (!reduce) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={`block h-full w-full cursor-crosshair touch-none ${className}`.trim()} aria-label="Interactive electric plasma arc" />;
}
