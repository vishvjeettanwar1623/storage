'use client';

import { useEffect, useRef } from 'react';

export interface ElasticBaselineProps {
  text?: string;
  color?: string;
  stringColor?: string;
  backgroundColor?: string;
  className?: string;
}

export function ElasticBaseline({
  text = 'PLUCK ME',
  color = '#f8f8f6',
  stringColor = '#ff4d1a',
  backgroundColor = '#0c0c0c',
  className = '',
}: ElasticBaselineProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const chars = text.split('');
    const ys = new Float32Array(chars.length);
    const vels = new Float32Array(chars.length);

    let width = 1;
    let height = 1;
    let dpr = 1;
    let lastPtrY = 0;
    let ptrDown = false;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);

      const baseY = height * 0.56;
      const fontSize = Math.min(width * 0.14, height * 0.28);
      ctx.font = `900 ${fontSize}px Anton, Impact, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';

      const padX = Math.max(48, width * 0.14);
      const span = width - padX * 2;
      const step = chars.length > 1 ? span / (chars.length - 1) : 0;

      // Elastic string baseline
      ctx.strokeStyle = stringColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(padX - 40, baseY);
      for (let i = 0; i < chars.length; i++) {
        const x = padX + i * step;
        const y = baseY + ys[i];
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width - padX + 40, baseY);
      ctx.stroke();

      // Anchor pins
      ctx.fillStyle = '#ffd60a';
      ctx.beginPath();
      ctx.arc(padX - 40, baseY, 5, 0, Math.PI * 2);
      ctx.arc(width - padX + 40, baseY, 5, 0, Math.PI * 2);
      ctx.fill();

      // Glyphs riding the string
      ctx.fillStyle = color;
      for (let i = 0; i < chars.length; i++) {
        const x = padX + i * step;
        const y = baseY + ys[i] - 10;
        const tilt = i > 0 && i < chars.length - 1 ? (ys[i + 1] - ys[i - 1]) * 0.004 : 0;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(tilt);
        ctx.fillText(chars[i], 0, 0);
        ctx.restore();
      }
    };

    const tick = () => {
      raf = 0;
      if (!visible) return;
      if (!reduce) {
        const k = 0.14;
        const couple = 0.24;
        const damp = 0.88;
        for (let i = 0; i < chars.length; i++) {
          let force = -ys[i] * k;
          if (i > 0) force += (ys[i - 1] - ys[i]) * couple;
          if (i < chars.length - 1) force += (ys[i + 1] - ys[i]) * couple;
          vels[i] = (vels[i] + force) * damp;
        }
        for (let i = 0; i < chars.length; i++) {
          ys[i] += vels[i];
        }
      }
      draw();
      if (!reduce) raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf && visible && !reduce) raf = requestAnimationFrame(tick);
    };

    const pluckAt = (x: number, y: number, dy: number) => {
      const padX = Math.max(48, width * 0.14);
      const span = width - padX * 2;
      const baseY = height * 0.56;
      if (Math.abs(y - baseY) > 130 && !ptrDown) return;
      const norm = Math.max(0, Math.min(1, (x - padX) / Math.max(span, 1)));
      const idx = Math.round(norm * (chars.length - 1));
      const impulse = Math.max(-38, Math.min(38, dy * 1.4));
      if (idx >= 0 && idx < chars.length) {
        vels[idx] += impulse;
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const dy = y - lastPtrY;
      if (Math.abs(dy) > 1.5 && lastPtrY !== 0) {
        pluckAt(x, y, dy);
      }
      lastPtrY = y;
    };
    const onDown = (e: PointerEvent) => {
      ptrDown = true;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      pluckAt(x, y, 28);
      lastPtrY = y;
      wake();
    };
    const onUp = () => { ptrDown = false; };
    const onLeave = () => { ptrDown = false; lastPtrY = 0; };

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
    canvas.addEventListener('pointerdown', onDown, { passive: true });
    canvas.addEventListener('pointerup', onUp, { passive: true });
    canvas.addEventListener('pointerleave', onLeave, { passive: true });

    resize();
    draw();
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, [text, color, stringColor, backgroundColor]);

  return <canvas ref={canvasRef} className={`block h-full w-full cursor-grab touch-none ${className}`.trim()} aria-label={`${text} elastic baseline typography`} />;
}
