'use client';

import { useEffect, useRef } from 'react';

export interface NeonFlickerTypeProps {
  text?: string;
  glowColor?: string;
  coreColor?: string;
  className?: string;
}

export function NeonFlickerType({
  text = 'VOLTAGE',
  glowColor = '#ff4d1a',
  coreColor = '#fff7ed',
  className = '',
}: NeonFlickerTypeProps) {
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
    let raf = 0;
    let visible = true;
    let surge = 0;
    let time = 0;
    let last = performance.now();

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
      ctx.fillStyle = '#09080a';
      ctx.fillRect(0, 0, width, height);

      // Subtle brick-grid backdrop lines
      ctx.strokeStyle = 'rgba(255,255,255,0.035)';
      ctx.lineWidth = 1;
      for (let y = 0; y < height; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Ambient radial spill
      const grad = ctx.createRadialGradient(width / 2, height / 2, 10, width / 2, height / 2, Math.max(width, height) * 0.48);
      grad.addColorStop(0, `${glowColor}33`);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const fontSize = Math.min(width * 0.21, height * 0.36);
      ctx.font = `900 ${fontSize}px Anton, Impact, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const chars = text.split('');
      const totalWidth = ctx.measureText(text).width;
      let cursorX = width / 2 - totalWidth / 2;

      chars.forEach((ch, idx) => {
        const w = ctx.measureText(ch).width;
        const cx = cursorX + w / 2;
        cursorX += w;

        // Per-letter gas-discharge flicker
        const wave = Math.sin(time * (4.2 + idx * 1.1) + idx * 3.7);
        const glitch = !reduce && ((Math.sin(time * 23 + idx * 17) > 0.965) || (surge > 0.1 && Math.sin(time * 40 + idx) > 0.2));
        const power = glitch ? 0.18 : 0.88 + 0.12 * wave + surge * 0.25;

        ctx.save();
        ctx.globalAlpha = Math.min(1, power);
        // Outer tube bloom
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 42 + surge * 30;
        ctx.strokeStyle = glowColor;
        ctx.lineWidth = Math.max(4, fontSize * 0.045);
        ctx.strokeText(ch, cx, height / 2);

        // Inner bright glass filament
        ctx.shadowBlur = 14;
        ctx.strokeStyle = coreColor;
        ctx.lineWidth = Math.max(1.5, fontSize * 0.016);
        ctx.strokeText(ch, cx, height / 2);
        ctx.restore();
      });
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!reduce) {
        time += dt;
        surge *= Math.pow(0.18, dt);
      }
      draw();
      if (!reduce) raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onDown = () => {
      surge = 1;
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

    canvas.addEventListener('pointerdown', onDown, { passive: true });
    resize();
    draw();
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, [text, glowColor, coreColor]);

  return <canvas ref={canvasRef} className={`block h-full w-full cursor-pointer touch-none ${className}`.trim()} aria-label={`${text} neon sign`} />;
}
