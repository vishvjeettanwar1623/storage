'use client';

import { useEffect, useRef } from 'react';

export interface FireflySwarmProps {
  className?: string;
}

interface Fly { x: number; y: number; vx: number; vy: number; phase: number; }

export function FireflySwarm({ className = '' }: FireflySwarmProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const flies: Fly[] = Array.from({ length: 85 }, () => ({
      x: Math.random() * 800,
      y: Math.random() * 600,
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 1.4,
      phase: Math.random() * Math.PI * 2,
    }));

    let w = 800, h = 600, dpr = 1, px = -1, py = -1, time = 0, last = performance.now(), raf = 0, visible = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = 'rgba(7, 9, 12, 0.24)';
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < flies.length; i++) {
        const f = flies[i];
        if (!reduce) {
          f.vx += (Math.random() - 0.5) * 0.14;
          f.vy += (Math.random() - 0.5) * 0.14;
          const tx = px >= 0 ? px : w * 0.5 + Math.cos(time * 0.4 + i) * w * 0.28;
          const ty = py >= 0 ? py : h * 0.5 + Math.sin(time * 0.35 + i) * h * 0.25;
          const dx = tx - f.x;
          const dy = ty - f.y;
          const dist = Math.max(40, Math.hypot(dx, dy));
          f.vx += (dx / dist) * 0.08;
          f.vy += (dy / dist) * 0.08;
          const sp = Math.hypot(f.vx, f.vy);
          if (sp > 2.6) { f.vx = (f.vx / sp) * 2.6; f.vy = (f.vy / sp) * 2.6; }
          f.x += f.vx; f.y += f.vy;
          if (f.x < 0) f.x = w; if (f.x > w) f.x = 0;
          if (f.y < 0) f.y = h; if (f.y > h) f.y = 0;
        }
        const glow = 0.4 + 0.6 * Math.pow(0.5 + 0.5 * Math.sin(time * 2.8 + f.phase), 2);
        const r = 10 + glow * 16;
        const grad = ctx.createRadialGradient(f.x, f.y, 0.5, f.x, f.y, r);
        const color = i % 5 === 0 ? '255,77,26' : '255,214,10';
        grad.addColorStop(0, `rgba(255,250,220,${glow})`);
        grad.addColorStop(0.28, `rgba(${color},${glow * 0.65})`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    };

    const tick = (now: number) => {
      raf = 0; if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
      if (!reduce) time += dt;
      draw(); if (!reduce) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top;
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

  return <canvas ref={canvasRef} className={`block h-full w-full touch-none ${className}`.trim()} aria-label="Interactive bioluminescent firefly swarm" />;
}
