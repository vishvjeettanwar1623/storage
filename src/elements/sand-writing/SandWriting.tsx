'use client';

import { useEffect, useRef, useState } from 'react';

export interface SandWritingItem {
  year: string;
  text: string;
}

export interface SandWritingProps {
  items?: SandWritingItem[];
}

const SAMPLE: SandWritingItem[] = [
  { year: '2024', text: 'First prototype shipped' },
  { year: '2025', text: 'Component system expanded' },
  { year: '2026', text: 'Twenty-plus interactive studies' },
];

const W = 720;
const H = 400;
const N = 30000;

function getScrollParent(el: HTMLElement | null): HTMLElement | null {
  let node = el?.parentElement ?? null;
  while (node && node !== document.body && node !== document.documentElement) {
    const overflowY = window.getComputedStyle(node).overflowY;
    if (overflowY === 'auto' || overflowY === 'scroll') return node;
    node = node.parentElement;
  }
  return null;
}

export default function SandWriting({ items = SAMPLE }: SandWritingProps) {
  const section = useRef<HTMLElement>(null);
  const ref = useRef<HTMLCanvasElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = section.current;
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!el || !cv || !ctx) return undefined;

    const scroller = getScrollParent(el);
    const image = ctx.createImageData(W, H);
    const height = new Float32Array(W * H);
    const bed = new Float32Array(W * H);
    const grain = new Float32Array(W * H);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const k = y * W + x;
        bed[k] = Math.sin(y * 0.16 + Math.sin(x * 0.014) * 3 + x * 0.025) * 0.55;
        grain[k] = Math.random() - 0.5;
      }
    }

    const pen = document.createElement('canvas');
    pen.width = W;
    pen.height = H;
    const p = pen.getContext('2d', { willReadFrequently: true });
    if (!p) return undefined;

    const shapes = items.map(({ year }) => {
      p.clearRect(0, 0, W, H);
      p.textAlign = 'center';
      p.textBaseline = 'middle';
      p.font = 'bold 210px Georgia, serif';
      p.fillText(year, W / 2, H / 2, W * 0.88);
      const a = p.getImageData(0, 0, W, H).data;
      const inside: number[] = [];
      for (let k = 0; k < W * H; k++) {
        if (a[k * 4 + 3] > 128) inside.push(k);
      }
      const out = new Float32Array(N * 2);
      for (let n = 0; n < N; n++) {
        const k = inside[(Math.random() * inside.length) | 0] || 0;
        out[n * 2] = (k % W) + (Math.random() - 0.5) * 3;
        out[n * 2 + 1] = ((k / W) | 0) + (Math.random() - 0.5) * 3;
      }
      return out;
    });
    const seed = Float32Array.from({ length: N }, Math.random);

    const render = (s: number) => {
      const i = Math.min(items.length - 1, Math.floor(s));
      const j = Math.min(items.length - 1, i + 1);
      const frac = Math.min(1, Math.max(0, (s - i - 0.25) / 0.65));
      const A = shapes[i];
      const B = shapes[j];
      height.fill(0);
      for (let n = 0; n < N; n++) {
        const r = seed[n];
        let t = Math.min(1, Math.max(0, frac * 1.8 - (A[n * 2] / W) * 0.55 - r * 0.25));
        t = t * t * (3 - 2 * t);
        const air = Math.sin(Math.PI * t);
        const x = A[n * 2] + (B[n * 2] - A[n * 2]) * t + air * (50 + r * 190);
        const y =
          A[n * 2 + 1] +
          (B[n * 2 + 1] - A[n * 2 + 1]) * t +
          air * Math.sin(r * 40 + t * 7) * 45 -
          air * r * 40;
        const xi = x | 0;
        const yi = y | 0;
        if (xi < 1 || yi < 1 || xi >= W - 1 || yi >= H - 1) continue;
        const k = yi * W + xi;
        const m = 1 - air * 0.6;
        height[k] += m;
        height[k - 1] += m * 0.6;
        height[k + 1] += m * 0.6;
        height[k - W] += m * 0.6;
        height[k + W] += m * 0.6;
      }
      for (let k = 0; k < W * H; k++) {
        height[k] = Math.sqrt(height[k]) * 2.2 + bed[k];
      }

      const d = image.data;
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const k = y * W + x;
          const h = height[k];
          const up = x > 2 && y > 2 ? height[k - 2 * W - 2] : h;
          let light = 0.62 + (h - up) * 0.13 + grain[k] * 0.22;
          if (x > 12 && y > 12) {
            const block = Math.max(
              height[k - 5 * W - 5] - h - 1.5,
              height[k - 11 * W - 11] - h - 3
            );
            if (block > 0) light *= Math.max(0.45, 1 - block * 0.16);
          }
          light *= 1 - ((x / W - 0.45) ** 2 + (y / H - 0.4) ** 2) * 0.7;
          const spark = grain[k] > 0.493 ? 60 : 0;
          d[k * 4] = 190 * light + spark;
          d[k * 4 + 1] = 154 * light + spark;
          d[k * 4 + 2] = 112 * light + spark;
          d[k * 4 + 3] = 255;
        }
      }
      ctx.putImageData(image, 0, 0);
      setCurrent(frac > 0.5 ? j : i);
    };

    let raf = 0;
    let shown = -1;
    let pos = 0;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frame = () => {
      const r = el.getBoundingClientRect();
      const viewTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const viewHeight = scroller ? scroller.clientHeight : window.innerHeight;
      const goal =
        Math.min(1, Math.max(0, (viewTop - r.top) / Math.max(1, r.height - viewHeight))) *
        (items.length - 1);
      pos = calm ? Math.round(goal) : pos + (goal - pos) * 0.12;
      if (Math.abs(pos - shown) > 0.002) render((shown = pos));
      raf = requestAnimationFrame(frame);
    };
    const seen = new IntersectionObserver(([en]) => {
      cancelAnimationFrame(raf);
      if (en.isIntersecting) frame();
    });
    seen.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
    };
  }, [items]);

  return (
    <section
      ref={section}
      style={{
        height: `${items.length * 110}vh`,
        background: '#17110c',
        color: '#e8dcc8',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '78vh',
          minHeight: '680px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 20,
          padding: '0 1rem',
        }}
      >
        <canvas
          ref={ref}
          width={W}
          height={H}
          aria-hidden="true"
          style={{ width: '100%', maxWidth: 960, borderRadius: 2 }}
        />
        <p style={{ margin: 0, font: '1.2rem Georgia, serif', textAlign: 'center' }}>
          <strong>{items[current]?.year}</strong>
          <br />
          {items[current]?.text}
        </p>
      </div>
    </section>
  );
}
