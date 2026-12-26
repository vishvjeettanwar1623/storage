'use client';

import { useEffect, useRef, useState } from 'react';

export interface ShatterGlassItem {
  title: string;
  detail: string;
}

export interface ShatterGlassProps {
  items?: ShatterGlassItem[];
}

const SAMPLE: ShatterGlassItem[] = [
  { title: 'First milestone', detail: 'Click anywhere on the pane to shatter it' },
  { title: 'Second milestone', detail: 'Shards reassemble into the next card' },
  { title: 'Third milestone', detail: 'Press Enter or Space for keyboard access' },
];

const SPOKES = 18;
const RINGS = [0, 0.05, 0.12, 0.23, 0.4, 0.65, 1.6];
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

interface Shard {
  pts: [number, number][];
  mx: number;
  my: number;
  delay: number;
  rx: number;
  ry: number;
}

export default function ShatterGlass({ items = SAMPLE }: ShatterGlassProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return undefined;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 1;
    let H = 1;
    let cards: HTMLCanvasElement[] = [];
    let shards: Shard[] = [];
    let i = 0;
    let start = 0;
    let raf = 0;
    let hit: [number, number] = [0, 0];

    const card = ({ title, detail }: ShatterGlassItem) => {
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const x = c.getContext('2d')!;
      const g = x.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#2b3437');
      g.addColorStop(0.5, '#12171a');
      g.addColorStop(1, '#1d2427');
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
      x.fillStyle = 'rgba(255,255,255,0.045)';
      x.beginPath();
      x.moveTo(W * 0.12, 0);
      x.lineTo(W * 0.34, 0);
      x.lineTo(W * 0.1, H);
      x.lineTo(0, H);
      x.lineTo(0, H * 0.45);
      x.fill();
      x.strokeStyle = 'rgba(210,235,230,0.35)';
      x.strokeRect(0.5, 0.5, W - 1, H - 1);
      x.textAlign = 'center';
      x.fillStyle = '#f2eee6';
      x.font = `${Math.min(54, W / 12)}px Georgia, serif`;
      x.fillText(title, W / 2, H * 0.47, W * 0.9);
      x.fillStyle = '#a9b5b4';
      x.font = `${Math.min(20, W / 24)}px Georgia, serif`;
      x.fillText(detail, W / 2, H * 0.62, W * 0.9);
      return c;
    };

    const build = () => {
      W = cv.width = Math.max(1, cv.clientWidth);
      H = cv.height = Math.max(1, cv.clientHeight);
      cards = items.map(card);
      start = 0;
      if (cards[i]) ctx.drawImage(cards[i], 0, 0);
    };

    const fracture = (cx: number, cy: number) => {
      const R = Math.hypot(W, H);
      const web: [number, number][][] = RINGS.map((r) =>
        Array.from({ length: SPOKES }, (_, s) => {
          const a = ((s + (Math.random() - 0.5) * 0.6) / SPOKES) * Math.PI * 2;
          const d = r * R * (0.8 + Math.random() * 0.4);
          return [cx + Math.cos(a) * d, cy + Math.sin(a) * d];
        })
      );
      shards = [];
      for (let r = 0; r < RINGS.length - 1; r++) {
        for (let s = 0; s < SPOKES; s++) {
          const t = (s + 1) % SPOKES;
          for (const pts of [
            [web[r][s], web[r + 1][s], web[r + 1][t]],
            [web[r][s], web[r + 1][t], web[r][t]],
          ]) {
            const mx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3;
            const my = (pts[0][1] + pts[1][1] + pts[2][1]) / 3;
            shards.push({
              pts,
              mx,
              my,
              delay: (r / RINGS.length) * 0.3,
              rx: Math.random() * 6 - 3,
              ry: Math.random() * 6 - 3,
            });
          }
        }
      }
      hit = [cx, cy];
    };

    const draw = (img: HTMLCanvasElement, k: number) => {
      ctx.fillStyle = '#07090a';
      ctx.fillRect(0, 0, W, H);
      for (const s of shards) {
        const q = ease(clamp((k - s.delay) / (1 - s.delay)));
        const rx = s.rx * q;
        const ry = s.ry * q;
        const to: [number, number][] = s.pts.map(([px, py]) => {
          const x = px - s.mx;
          const y = py - s.my;
          const y1 = y * Math.cos(rx);
          const z1 = y * Math.sin(rx);
          const x2 = x * Math.cos(ry) + z1 * Math.sin(ry);
          const z2 = z1 * Math.cos(ry) - x * Math.sin(ry);
          const f = 900 / (900 - Math.max(-500, Math.min(500, z2 + q * 180)));
          return [
            s.mx + (s.mx - hit[0]) * q * 0.7 + x2 * f,
            s.my + q * q * (H * 1.8) + y1 * f,
          ];
        });
        const [[x0, y0], [x1, y1], [x2, y2]] = s.pts;
        const [[u0, v0], [u1, v1], [u2, v2]] = to;
        const den = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
        if (Math.abs(den) < 1) continue;
        const a = ((u1 - u0) * (y2 - y0) - (u2 - u0) * (y1 - y0)) / den;
        const c = ((u2 - u0) * (x1 - x0) - (u1 - u0) * (x2 - x0)) / den;
        const b = ((v1 - v0) * (y2 - y0) - (v2 - v0) * (y1 - y0)) / den;
        const d = ((v2 - v0) * (x1 - x0) - (v1 - v0) * (x2 - x0)) / den;
        ctx.save();
        ctx.beginPath();
        to.forEach(([u, v]) => ctx.lineTo(u, v));
        ctx.closePath();
        ctx.clip();
        ctx.transform(a, b, c, d, u0 - a * x0 - c * y0, v0 - b * x0 - d * y0);
        ctx.drawImage(img, 0, 0);
        ctx.restore();
        if (q > 0.001) {
          const glint = Math.pow(Math.max(0, Math.sin(rx + ry * 1.3)), 10);
          ctx.beginPath();
          to.forEach(([u, v]) => ctx.lineTo(u, v));
          ctx.closePath();
          ctx.fillStyle = `rgba(220,245,240,${glint * 0.55})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(190,230,220,${0.25 + glint * 0.6})`;
          ctx.stroke();
        }
      }
    };

    const frame = (now: number) => {
      const t = (now - start) / 1000;
      const next = (i + 1) % items.length;
      if (t < 2.9) {
        const out = clamp((t - 0.4) / 1.1);
        const back = clamp((t - 1.6) / 1.2);
        draw(t < 1.55 ? cards[i] : cards[next], t < 1.55 ? out : 1 - back);
        if (t < 0.4) {
          ctx.strokeStyle = 'rgba(235,250,248,0.75)';
          ctx.lineWidth = 0.8;
          for (const s of shards) {
            if (s.delay > t) continue;
            ctx.beginPath();
            ctx.moveTo(s.pts[0][0], s.pts[0][1]);
            ctx.lineTo(s.pts[1][0], s.pts[1][1]);
            ctx.stroke();
          }
        }
        raf = requestAnimationFrame(frame);
      } else {
        i = next;
        start = 0;
        ctx.drawImage(cards[i], 0, 0);
        setCurrent(i);
      }
    };

    const strike = (x: number, y: number) => {
      if (start || items.length < 2) return;
      if (calm) {
        i = (i + 1) % items.length;
        ctx.drawImage(cards[i], 0, 0);
        setCurrent(i);
        return;
      }
      fracture(x, y);
      start = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onClick = (e: MouseEvent) => {
      const b = cv.getBoundingClientRect();
      strike(e.clientX - b.left, e.clientY - b.top);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        strike(W / 2, H / 2);
      }
    };

    cv.addEventListener('click', onClick);
    cv.addEventListener('keydown', onKeyDown);
    const size = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      build();
    });
    size.observe(cv);

    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      cv.removeEventListener('click', onClick);
      cv.removeEventListener('keydown', onKeyDown);
    };
  }, [items]);

  return (
    <section
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#07090a',
        padding: '2rem',
      }}
    >
      <canvas
        ref={ref}
        role="button"
        tabIndex={0}
        aria-label="Break the glass to see the next milestone"
        style={{
          display: 'block',
          width: '100%',
          maxWidth: 920,
          height: 'min(520px, 72%)',
          cursor: 'pointer',
        }}
      />
      <p
        aria-live="polite"
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          overflow: 'hidden',
          clipPath: 'inset(50%)',
        }}
      >
        {items[current]?.title}. {items[current]?.detail}
      </p>
    </section>
  );
}
