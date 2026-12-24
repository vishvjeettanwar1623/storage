'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

export interface PeelCornerProps {
  title?: string;
  children?: ReactNode;
  cover?: ReactNode;
  className?: string;
}

type Point = [number, number];

function cut(points: Point[], side: (p: Point) => number): Point[] {
  const out: Point[] = [];
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    const da = side(a);
    const db = side(b);
    if (da >= 0) out.push(a);
    if ((da >= 0) !== (db >= 0)) {
      const t = da / (da - db);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  });
  return out;
}

interface PeelApi {
  toggle: () => void;
  click: (e: React.MouseEvent<HTMLButtonElement>) => void;
  down: (e: React.PointerEvent<HTMLButtonElement>) => void;
  move: (e: React.PointerEvent<HTMLButtonElement>) => void;
  up: () => void;
}

export default function PeelCorner({
  title = 'Selected work',
  children,
  cover,
  className = '',
}: PeelCornerProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<SVGPolygonElement>(null);
  const shadeRef = useRef<SVGLinearGradientElement>(null);
  const api = useRef<Partial<PeelApi>>({});
  const underRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const gradientId = `peel-shade-${useId().replace(/:/g, '')}`;

  useEffect(() => {
    underRef.current?.toggleAttribute('inert', !open);
  }, [open]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    let w = 1;
    let h = 1;
    let frame = 0;
    let dragging = false;
    let moved = 0;
    let isOpen = false;
    const rest = (): Point => [w - 70, h - 60];
    const gone = (): Point => [-w * 1.6, -h * 1.6];
    let p: Point = [w, h];

    const draw = () => {
      const c: Point = [w, h];
      const dx = c[0] - p[0];
      const dy = c[1] - p[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = dx / len;
      const ny = dy / len;
      const mx = (c[0] + p[0]) / 2;
      const my = (c[1] + p[1]) / 2;
      const side = ([x, y]: Point) => (x - mx) * nx + (y - my) * ny;
      const rect: Point[] = [
        [0, 0],
        [w, 0],
        [w, h],
        [0, h],
      ];
      const keep = cut(rect, (q) => -side(q));
      const lifted = cut(rect, side);
      const mirrored = lifted.map((q): Point => {
        const d = side(q);
        return [q[0] - 2 * d * nx, q[1] - 2 * d * ny];
      });
      if (pageRef.current) {
        pageRef.current.style.clipPath = keep.length
          ? `polygon(${keep.map(([x, y]) => `${x}px ${y}px`).join(',')})`
          : 'polygon(0 0, 0 0, 0 0)';
      }
      if (flapRef.current) {
        flapRef.current.setAttribute('points', mirrored.map(([x, y]) => `${x},${y}`).join(' '));
      }
      if (shadeRef.current) {
        shadeRef.current.setAttribute('x1', String(mx));
        shadeRef.current.setAttribute('y1', String(my));
        shadeRef.current.setAttribute('x2', String(p[0]));
        shadeRef.current.setAttribute('y2', String(p[1]));
      }
    };

    const animate = (goal: Point) => {
      cancelAnimationFrame(frame);
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const step = () => {
        const k = still ? 1 : 0.13;
        p = [p[0] + (goal[0] - p[0]) * k, p[1] + (goal[1] - p[1]) * k];
        draw();
        if (Math.hypot(goal[0] - p[0], goal[1] - p[1]) > 0.5) frame = requestAnimationFrame(step);
      };
      step();
    };

    const settle = (value: boolean) => {
      isOpen = value;
      setOpen(value);
      animate(value ? gone() : rest());
    };

    api.current = {
      toggle: () => settle(!isOpen),
      click: (e) => {
        if (e.detail === 0 || moved < 6) settle(true);
      },
      down: (e) => {
        cancelAnimationFrame(frame);
        dragging = true;
        moved = 0;
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      move: (e) => {
        if (!dragging) return;
        const r = box.getBoundingClientRect();
        const next: Point = [Math.min(w - 2, e.clientX - r.left), Math.min(h - 2, e.clientY - r.top)];
        moved += Math.hypot(next[0] - p[0], next[1] - p[1]);
        p = next;
        draw();
      },
      up: () => {
        if (!dragging) return;
        dragging = false;
        if (moved >= 6) settle(Math.hypot(w - p[0], h - p[1]) > Math.hypot(w, h) * 0.35);
      },
    };

    const observer = new ResizeObserver(() => {
      w = box.clientWidth;
      h = box.clientHeight;
      p = isOpen ? gone() : rest();
      draw();
    });
    observer.observe(box);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const button: CSSProperties = {
    position: 'absolute',
    border: 'none',
    cursor: 'grab',
    touchAction: 'none',
    font: '13px "DM Mono", ui-monospace, monospace',
    letterSpacing: '.15em',
  };

  return (
    <div
      ref={boxRef}
      className={`relative h-full min-h-[420px] w-full overflow-hidden bg-[#0e0d0c] text-[#e9e2d3] ${className}`.trim()}
    >
      <div ref={underRef} className="absolute inset-0 overflow-auto p-8">
        {children}
      </div>
      <div
        ref={pageRef}
        className="absolute inset-0 grid place-items-center bg-[#e4dccb] text-[#171412]"
        style={{ pointerEvents: open ? 'none' : 'auto' }}
      >
        {cover ?? (
          <h2
            style={{
              font: '800 clamp(2.4rem, 7vw, 5.5rem)/1 Inter, system-ui, sans-serif',
              textAlign: 'center',
              margin: 24,
            }}
          >
            {title}
          </h2>
        )}
      </div>
      <svg
        width="100%"
        height="100%"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          filter: 'drop-shadow(-10px -6px 16px rgba(0,0,0,.45))',
        }}
      >
        <defs>
          <linearGradient ref={shadeRef} id={gradientId} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#8f8676" />
            <stop offset=".14" stopColor="#fffaf0" />
            <stop offset=".45" stopColor="#d8cfbd" />
            <stop offset="1" stopColor="#f1eadb" />
          </linearGradient>
        </defs>
        <polygon ref={flapRef} fill={`url(#${gradientId})`} />
      </svg>
      {open ? (
        <button
          type="button"
          onClick={() => api.current.toggle?.()}
          style={{
            ...button,
            top: 16,
            right: 16,
            padding: '10px 14px',
            background: '#9d3f37',
            color: '#fff',
          }}
        >
          Close
        </button>
      ) : (
        <button
          type="button"
          aria-label={`Peel to open ${title}`}
          onPointerDown={(e) => api.current.down?.(e)}
          onPointerMove={(e) => api.current.move?.(e)}
          onPointerUp={() => api.current.up?.()}
          onPointerCancel={() => api.current.up?.()}
          onClick={(e) => api.current.click?.(e)}
          style={{
            ...button,
            right: 0,
            bottom: 0,
            width: 110,
            height: 100,
            background: 'transparent',
          }}
        />
      )}
    </div>
  );
}
