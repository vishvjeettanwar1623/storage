'use client';

import { useEffect, useRef, useState } from 'react';

export interface FoldingFanProject {
  name: string;
  detail: string;
  url: string;
}

export interface FoldingFanProps {
  projects?: FoldingFanProject[];
}

const DEFAULT_PROJECTS: FoldingFanProject[] = [
  { name: 'Atlas', detail: 'Searchable design token directory', url: '#' },
  { name: 'Draft', detail: 'Minimal browser note editor', url: '#' },
  { name: 'Harbor', detail: 'Static release checklist app', url: '#' },
  { name: 'Signal', detail: 'Real-time status board template', url: '#' },
  { name: 'Beacon', detail: 'Lightweight changelog generator', url: '#' },
];

const point = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(r * Math.sin(a)).toFixed(2)} ${(-r * Math.cos(a)).toFixed(2)}`;
};

function getScrollParent(el: HTMLElement | null): HTMLElement | null {
  let node = el?.parentElement ?? null;
  while (node && node !== document.body && node !== document.documentElement) {
    const overflowY = window.getComputedStyle(node).overflowY;
    if (overflowY === 'auto' || overflowY === 'scroll') return node;
    node = node.parentElement;
  }
  return null;
}

export default function FoldingFan({ projects = DEFAULT_PROJECTS }: FoldingFanProps) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const scroller = getScrollParent(el);

    const update = () => {
      const rect = el.getBoundingClientRect();
      const viewTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const viewHeight = scroller ? scroller.clientHeight : window.innerHeight;
      const p = (viewTop - rect.top) / Math.max(1, rect.height - viewHeight);
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setOpen(still ? 1 : Math.min(1, Math.max(0, p * 1.25)));
    };

    update();
    const target: EventTarget = scroller ?? window;
    target.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      target.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const span = 160 / projects.length;
  const half = span / 2;
  const wedge = `M${point(170, -half)} L${point(480, -half)} A480 480 0 0 1 ${point(480, half)} L${point(170, half)} A170 170 0 0 0 ${point(170, -half)}Z`;
  const current = projects[active] ?? projects[0];

  return (
    <section
      ref={ref}
      style={{ height: '240vh', background: '#0e0d0c', color: '#e9e2d3' }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100%',
          maxHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 16,
          boxSizing: 'border-box',
        }}
      >
        <svg
          viewBox="-500 -510 1000 560"
          style={{ width: '100%', maxWidth: 1080, maxHeight: '72vh' }}
        >
          {projects.map((p, i) => (
            <g
              key={p.name}
              role="button"
              tabIndex={0}
              aria-label={p.name}
              transform={`rotate(${-80 + span * (i + 0.5) * open})`}
              style={{ cursor: 'pointer' }}
              onClick={() => setActive(i)}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <line y2="-480" stroke="#6b4329" strokeWidth="9" />
              <path
                d={wedge}
                fill={i === active ? '#9d3f37' : i % 2 ? '#d6ccb8' : '#e8dfcd'}
                stroke="#8d806a"
              />
              <text
                transform="translate(0 -325) rotate(-90)"
                textAnchor="middle"
                dominantBaseline="middle"
                fill={i === active ? '#f6efe0' : '#171412'}
                style={{ font: '700 30px "Geist Mono", ui-monospace, monospace' }}
              >
                {p.name}
              </text>
            </g>
          ))}
          <circle r="16" fill="#9d3f37" />
        </svg>
        <div
          style={{
            textAlign: 'center',
            minHeight: 110,
            fontFamily: 'Geist, Inter, system-ui, sans-serif',
          }}
        >
          <h3 style={{ margin: '12px 0 6px', fontSize: 24, fontWeight: 500 }}>
            {current.name}
          </h3>
          <p style={{ margin: '0 0 10px', fontSize: 14, color: '#b9b1a2' }}>
            {current.detail}
          </p>
          <a
            href={current.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#d9796f', fontSize: 13 }}
          >
            Open project
          </a>
        </div>
      </div>
    </section>
  );
}
