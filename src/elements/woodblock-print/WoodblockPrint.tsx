'use client';

import { useEffect, useRef, useState } from 'react';

export interface WoodblockPrintProps {
  src?: string;
  title?: string;
}

const W = 720;
const H = 900;
const INKS = [
  { name: 'wash', color: [190, 178, 154] as const, cut: 0.75 },
  { name: 'indigo grey', color: [100, 106, 112] as const, cut: 0.48 },
  { name: 'sumi black', color: [27, 24, 22] as const, cut: 0.24 },
  { name: 'dusty red', color: [157, 63, 55] as const },
];

const rand = (i: number) => {
  const v = Math.sin(i * 12.9898) * 43758.5453;
  return v - Math.floor(v);
};
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const blank = () => Object.assign(document.createElement('canvas'), { width: W, height: H });

function carve(img: HTMLImageElement): HTMLCanvasElement[] {
  const src = blank().getContext('2d', { willReadFrequently: true });
  if (!src) return [];
  const scale = Math.max((W - 80) / img.width, (H - 80) / img.height);
  src.beginPath();
  src.rect(40, 40, W - 80, H - 80);
  src.clip();
  src.drawImage(
    img,
    (W - img.width * scale) / 2,
    (H - img.height * scale) / 2,
    img.width * scale,
    img.height * scale
  );
  const data = src.getImageData(0, 0, W, H).data;

  const lum = new Float32Array(W * H).fill(-1);
  const sorted: number[] = [];
  for (let i = 0; i < W * H; i++) {
    if (data[i * 4 + 3] < 128) continue;
    lum[i] = 0.3 * data[i * 4] + 0.59 * data[i * 4 + 1] + 0.11 * data[i * 4 + 2];
    sorted.push(lum[i]);
  }
  sorted.sort((a, b) => a - b);

  return INKS.map((ink) => {
    const canvas = blank();
    const ctx = canvas.getContext('2d');
    if (!ctx) return canvas;
    const [r, g, b] = ink.color;
    if (!ink.cut) {
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.beginPath();
      ctx.arc(W * 0.73, H * 0.2, 95, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(W - 130, H - 140, 62, 62);
      return canvas;
    }
    const limit = sorted[Math.floor(sorted.length * ink.cut)] ?? 255;
    const out = ctx.createImageData(W, H);
    for (let i = 0; i < W * H; i++) {
      if (lum[i] < 0 || lum[i] > limit) continue;
      const y = Math.floor(i / W);
      const x = i % W;
      const grain = Math.sin(y * 0.55 + Math.sin(x * 0.02) * 4);
      const alpha = 255 - rand(i) * 60 - (grain > 0.8 ? 70 : 0);
      out.data.set([r, g, b, alpha], i * 4);
    }
    ctx.putImageData(out, 0, 0);
    return canvas;
  });
}

function getScrollParent(el: HTMLElement | null): HTMLElement | null {
  let node = el?.parentElement ?? null;
  while (node && node !== document.body && node !== document.documentElement) {
    const overflowY = window.getComputedStyle(node).overflowY;
    if (overflowY === 'auto' || overflowY === 'scroll') return node;
    node = node.parentElement;
  }
  return null;
}

export default function WoodblockPrint({
  src = '/assets/img.png',
  title = 'Woodblock',
}: WoodblockPrintProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState('Carving the blocks…');

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!section || !ctx) return undefined;
    const scroller = getScrollParent(section);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let blocks: HTMLCanvasElement[] | undefined;
    let frame = 0;
    let alive = true;

    const draw = () => {
      frame = 0;
      if (!blocks) return;
      const rect = section.getBoundingClientRect();
      const viewTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const viewHeight = scroller ? scroller.clientHeight : window.innerHeight;
      const scroll = reduced
        ? 1
        : clamp((viewTop - rect.top) / Math.max(1, rect.height - viewHeight));

      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#e8dfcd';
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'multiply';

      let printing = INKS[0].name;
      blocks.forEach((block, n) => {
        const p = clamp(scroll * 4.4 - n);
        if (p <= 0) return;
        printing = INKS[n].name;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0);
        for (let x = 0; x <= W; x += 18) {
          ctx.lineTo(x, p * (H + 60) - rand(x + n) * 55);
        }
        ctx.lineTo(W, 0);
        ctx.clip();
        ctx.drawImage(block, n === 3 ? 0 : (n - 1) * 2, 0);
        ctx.restore();
      });
      setStatus(scroll >= 0.95 ? 'Print complete' : `Inking: ${printing}`);
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const img = new Image();
    img.onload = () => {
      if (!alive) return;
      try {
        blocks = carve(img);
        wake();
      } catch {
        setStatus('Image must be same-origin or CORS-enabled.');
      }
    };
    img.onerror = () => alive && setStatus(`Could not load image at ${src}`);
    img.src = src;

    const target: EventTarget = scroller ?? window;
    target.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      target.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
    };
  }, [src]);

  return (
    <section ref={sectionRef} style={{ height: '300vh', background: '#0e0d0c' }}>
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '78vh',
          minHeight: '680px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          color: '#e8dfcd',
          fontFamily: '"Geist Mono", ui-monospace, monospace',
        }}
      >
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          role="img"
          aria-label={`Woodblock print of ${title}`}
          style={{
            width: 'min(420px, 56vh)',
            height: 'auto',
            boxShadow: '0 20px 50px rgba(0,0,0,.6)',
          }}
        />
        <h2 style={{ margin: 0, font: '600 1.25rem Geist, Inter, system-ui, sans-serif' }}>
          {title}
        </h2>
        <span style={{ fontSize: 12, color: '#b9b1a2' }}>{status}</span>
      </div>
    </section>
  );
}
