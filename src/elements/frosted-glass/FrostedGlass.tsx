'use client';

import { useEffect, useRef } from 'react';

export interface FrostedGlassProps {
  title?: string;
  text?: string;
}

interface Drop {
  x: number;
  y: number;
  r: number;
  v: number;
}

export default function FrostedGlass({
  title = 'Frosted Glass',
  text = 'Move across the pane to wipe condensation away and form refracting water droplets.',
}: FrostedGlassProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return undefined;

    const make = () => document.createElement('canvas');
    const scene = make();
    const frost = make();
    const fog = make();
    const f = fog.getContext('2d');
    if (!f) return undefined;

    let W = 1;
    let H = 1;
    let raf = 0;
    let tick = 0;
    let last: { x: number; y: number } | null = null;
    let drops: Drop[] = [];
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    const build = () => {
      W = cv.width = scene.width = frost.width = fog.width = Math.max(1, cv.clientWidth);
      H = cv.height = scene.height = frost.height = fog.height = Math.max(1, cv.clientHeight);
      const s = scene.getContext('2d');
      if (!s) return;
      s.fillStyle = '#0e1114';
      s.fillRect(0, 0, W, H);
      [
        ['#a8402f', 0.18, 0.3],
        ['#c98a3d', 0.82, 0.22],
        ['#2f5d66', 0.7, 0.8],
        ['#7a2e28', 0.3, 0.85],
      ].forEach(([c, x, y]) => {
        const g = s.createRadialGradient(
          Number(x) * W,
          Number(y) * H,
          0,
          Number(x) * W,
          Number(y) * H,
          W * 0.28
        );
        g.addColorStop(0, String(c));
        g.addColorStop(1, 'transparent');
        s.fillStyle = g;
        s.fillRect(0, 0, W, H);
      });
      s.fillStyle = '#f1ece2';
      s.textAlign = 'center';
      const big = Math.min(72, W / 9);
      const small = Math.max(16, Math.min(22, W / 45));
      s.font = `600 ${big}px Georgia, serif`;
      s.fillText(title, W / 2, H * 0.38);
      s.font = `${small}px Georgia, serif`;
      let line = '';
      let y = H * 0.38 + big;
      for (const word of text.split(' ')) {
        if (line && s.measureText(line + word).width > Math.min(560, W * 0.85)) {
          s.fillText(line, W / 2, y);
          line = '';
          y += small * 1.7;
        }
        line += `${word} `;
      }
      s.fillText(line, W / 2, y);

      const tiny = make();
      tiny.width = Math.max(1, Math.ceil(W / 14));
      tiny.height = Math.max(1, Math.ceil(H / 14));
      tiny.getContext('2d')?.drawImage(scene, 0, 0, tiny.width, tiny.height);
      const b = frost.getContext('2d');
      if (!b) return;
      b.imageSmoothingQuality = 'high';
      b.drawImage(tiny, 0, 0, W, H);
      b.fillStyle = 'rgba(190,205,212,0.32)';
      b.fillRect(0, 0, W, H);
      for (let i = 0; i < (W * H) / 90; i++) {
        b.fillStyle = `rgba(255,255,255,${rnd(0.02, 0.2)})`;
        b.fillRect(rnd(0, W), rnd(0, H), rnd(0.5, 2), rnd(0.5, 2));
      }
      f.clearRect(0, 0, W, H);
      f.drawImage(frost, 0, 0);
      drops = [];
    };

    const wipe = (x: number, y: number, r: number) => {
      f.globalCompositeOperation = 'destination-out';
      const g = f.createRadialGradient(x, y, r * 0.4, x, y, r);
      g.addColorStop(0, '#000');
      g.addColorStop(1, 'transparent');
      f.fillStyle = g;
      f.beginPath();
      f.arc(x, y, r, 0, 7);
      f.fill();
      f.globalCompositeOperation = 'source-over';
    };

    const move = (e: PointerEvent) => {
      const box = cv.getBoundingClientRect();
      const p = { x: e.clientX - box.left, y: e.clientY - box.top };
      const from = last || p;
      const steps = Math.ceil(Math.hypot(p.x - from.x, p.y - from.y) / 8) || 1;
      for (let i = 1; i <= steps; i++) {
        wipe(
          from.x + ((p.x - from.x) * i) / steps,
          from.y + ((p.y - from.y) * i) / steps,
          38
        );
      }
      if (Math.random() < 0.25 && drops.length < 70) {
        drops.push({ x: p.x + rnd(-30, 30), y: p.y + rnd(10, 36), r: rnd(2.5, 6), v: 0 });
      }
      last = p;
    };
    const leave = () => {
      last = null;
    };

    const lens = ({ x, y, r }: Drop) => {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * 1.2, 0, 0, 7);
      ctx.clip();
      ctx.translate(x, y);
      ctx.scale(1, -1);
      ctx.drawImage(scene, x - r * 3, y - r * 3, r * 6, r * 6, -r, -r * 1.2, r * 2, r * 2.4);
      ctx.restore();
      ctx.strokeStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0.2, 2.9);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.beginPath();
      ctx.arc(x - r * 0.35, y - r * 0.45, r * 0.22, 0, 7);
      ctx.fill();
    };

    const frame = () => {
      if (++tick % 20 === 0) {
        f.globalAlpha = 0.03;
        f.drawImage(frost, 0, 0);
        f.globalAlpha = 1;
      }
      for (const d of drops) {
        if (d.r > 3.8 && Math.random() < 0.02) d.v += d.r * 0.25;
        d.v *= 0.94;
        if (d.v > 0.1) {
          d.y += d.v;
          d.x += rnd(-0.5, 0.5);
          d.r -= 0.008;
          wipe(d.x, d.y - d.r, d.r * 1.3);
        }
      }
      drops = drops.filter((d) => d.y < H && d.r > 2);
      ctx.drawImage(scene, 0, 0);
      ctx.drawImage(fog, 0, 0);
      drops.forEach(lens);
      raf = requestAnimationFrame(frame);
    };

    const size = new ResizeObserver(build);
    const seen = new IntersectionObserver(([en]) => {
      cancelAnimationFrame(raf);
      if (en.isIntersecting) raf = requestAnimationFrame(frame);
    });
    build();
    size.observe(cv);
    seen.observe(cv);
    cv.addEventListener('pointermove', move);
    cv.addEventListener('pointerleave', leave);
    cv.addEventListener('pointercancel', leave);

    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      seen.disconnect();
      cv.removeEventListener('pointermove', move);
      cv.removeEventListener('pointerleave', leave);
      cv.removeEventListener('pointercancel', leave);
    };
  }, [title, text]);

  return (
    <section style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          overflow: 'hidden',
          clipPath: 'inset(50%)',
        }}
      >
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <canvas
        ref={ref}
        aria-hidden="true"
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          touchAction: 'pan-y',
          cursor: 'crosshair',
        }}
      />
    </section>
  );
}
